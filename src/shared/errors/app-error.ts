/** Stable machine-readable error codes used across API responses and logs. */
export type AppErrorCode = "VALIDATION_ERROR" | "NOT_FOUND" | "UNAUTHORIZED" | "INTERNAL_ERROR";

const HTTP_STATUS_BY_CODE: Record<AppErrorCode, number> = {
  VALIDATION_ERROR: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
};

type AppErrorOptions = {
  cause?: unknown;
  /** Extra structured context, safe to log — must never contain secrets or raw user content. */
  context?: Readonly<Record<string, unknown>>;
};

/**
 * Normalized application error. Route handlers and server actions should
 * catch unknown errors, convert them with `toAppError`, and respond using
 * `.httpStatus` / `.code` / `.message` — never leak stack traces or raw
 * `Error` internals to clients.
 */
export class AppError extends Error {
  readonly code: AppErrorCode;
  readonly httpStatus: number;
  readonly context: Readonly<Record<string, unknown>> | undefined;

  constructor(code: AppErrorCode, message: string, options: AppErrorOptions = {}) {
    super(message, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = "AppError";
    this.code = code;
    this.httpStatus = HTTP_STATUS_BY_CODE[code];
    this.context = options.context;
  }
}
