import "server-only";

export type LogLevel = "debug" | "info" | "warn" | "error";

/**
 * Structured log field values are restricted to primitives on purpose: it
 * makes it awkward to accidentally log a raw request body, retrieved
 * document, model prompt, or other object that might carry user content or
 * secrets. Log an explicit, named primitive instead (e.g. `requestId`,
 * `durationMs`, `sourceCount`) — never the content itself.
 */
export type LogFields = Readonly<Record<string, string | number | boolean | null>>;

export interface Logger {
  debug(message: string, fields?: LogFields): void;
  info(message: string, fields?: LogFields): void;
  warn(message: string, fields?: LogFields): void;
  error(message: string, fields?: LogFields): void;
}

function write(level: LogLevel, message: string, fields?: LogFields): void {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...fields,
  };
  // Look up `console[level]` at call time (not captured at module load) so
  // it stays mockable in tests and so a later console patch still applies.
  console[level](JSON.stringify(entry));
}

/**
 * Default logger: structured JSON lines to stdout/stderr. This is the
 * seam for swapping in a hosted observability provider later (e.g. wrap
 * `write` to also forward to a log-drain SDK) without touching call sites.
 */
export const logger: Logger = {
  debug: (message, fields) => write("debug", message, fields),
  info: (message, fields) => write("info", message, fields),
  warn: (message, fields) => write("warn", message, fields),
  error: (message, fields) => write("error", message, fields),
};
