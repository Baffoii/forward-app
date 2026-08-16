import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { UniverseApp } from "@/components/universe-app";

Object.defineProperty(window, "scrollTo", { value: vi.fn(), writable: true });

describe("UniverseApp", () => {
  it("renders the revised FurNiverse home experience", () => {
    render(<UniverseApp />);
    expect(screen.getByRole("heading", { name: /welcome to the furniverse/i })).toBeInTheDocument();
    expect(screen.getByText(/every character belongs here/i)).toBeInTheDocument();
  });

  it("opens the character creator from the primary action", async () => {
    render(<UniverseApp />);
    fireEvent.click(screen.getByRole("button", { name: /new fursona/i }));
    expect(await screen.findByRole("heading", { name: /create your fursona/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/character name/i)).toHaveValue("Nova");
  });
});
