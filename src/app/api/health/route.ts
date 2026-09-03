import { NextResponse } from "next/server";

import { serverEnv } from "@/server/env/env";
import { createRequestId } from "@/server/observability/request-id";
import { toAppError } from "@/shared/errors/normalize";

export const dynamic = "force-dynamic";

/**
 * Liveness/readiness check. Deliberately does not open a database
 * connection or call an AI provider — it only reports process uptime and
 * whether those integrations are *configured*, so this endpoint (and the
 * production build) never depends on a live external service.
 */
export function GET(): NextResponse {
  const requestId = createRequestId();

  try {
    const body = {
      status: "ok" as const,
      requestId,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
      checks: {
        databaseConfigured: Boolean(serverEnv.DATABASE_URL),
        aiProvider: serverEnv.AI_PROVIDER,
      },
    };

    return NextResponse.json(body, {
      status: 200,
      headers: { "x-request-id": requestId },
    });
  } catch (error) {
    const appError = toAppError(error);
    return NextResponse.json(
      { status: "error" as const, requestId, code: appError.code, message: appError.message },
      { status: appError.httpStatus, headers: { "x-request-id": requestId } },
    );
  }
}
