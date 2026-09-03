import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// `test.globals` is off (explicit imports throughout this project), so React
// Testing Library's automatic `afterEach(cleanup)` registration — which
// looks for a global `afterEach` — never fires. Without this, each `render`
// call leaves its DOM mounted, and later tests see duplicate elements.
afterEach(cleanup);

/**
 * `server-only` throws unconditionally unless resolved under Next.js's
 * "react-server" export condition, which Vitest doesn't set up — it isn't a
 * jsdom-vs-node thing. Mock it to a no-op here so server-only modules stay
 * unit-testable; the real guard still applies wherever Next.js actually
 * bundles the app.
 */
vi.mock("server-only", () => ({}));
