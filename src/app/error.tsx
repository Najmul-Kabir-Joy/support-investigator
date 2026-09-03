"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Client-side error boundary: log only a safe, non-sensitive summary.
    console.error("Unhandled application error", { digest: error.digest });
  }, [error]);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground">
        An unexpected error occurred. You can try again, and the issue has been logged.
      </p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
