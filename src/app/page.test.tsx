import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "./page";

describe("HomePage", () => {
  it("states the product name and one-sentence purpose", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "AI Support Investigator" }),
    ).toBeInTheDocument();
  });

  it("labels itself as an early open-source experiment", () => {
    render(<HomePage />);

    expect(screen.getByText(/early open-source experiment/i)).toBeInTheDocument();
  });

  it("lists all three investigation outcomes", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 3, name: /evidence-backed answer/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: /targeted clarifying questions/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: /escalation summary/i }),
    ).toBeInTheDocument();
  });

  it("shows a clearly disabled, non-functional investigation input", () => {
    render(<HomePage />);

    expect(screen.getByLabelText(/describe the customer's question/i)).toBeDisabled();
    expect(screen.getByRole("button", { name: /start investigation/i })).toBeDisabled();
  });
});
