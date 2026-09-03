import "server-only";

/** Generates a correlation id for a single request, suitable for logs and response headers. */
export function createRequestId(): string {
  return crypto.randomUUID();
}
