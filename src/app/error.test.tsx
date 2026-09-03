import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import ErrorBoundary from "./error";

describe("ErrorBoundary", () => {
  it("shows a safe message and calls reset without leaking the error message", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);

    render(<ErrorBoundary error={new Error("raw internal detail")} reset={reset} />);

    expect(screen.getByRole("heading", { name: /something went wrong/i })).toBeInTheDocument();
    expect(screen.queryByText("raw internal detail")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /try again/i }));
    expect(reset).toHaveBeenCalledOnce();

    consoleError.mockRestore();
  });
});
