import { AppError } from "./app-error";

/** Converts any thrown value into an `AppError`, never re-throwing or leaking internals. */
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    return new AppError("INTERNAL_ERROR", "An unexpected error occurred.", { cause: error });
  }

  return new AppError("INTERNAL_ERROR", "An unexpected error occurred.", {
    context: { originalValue: typeof error },
  });
}
