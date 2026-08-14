import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button component", () => {
  it("renders correctly with default props", () => {
    render(<Button>Click me</Button>);
    const buttonElement = screen.getByRole("button", { name: /click me/i });
    expect(buttonElement).toBeInTheDocument();
  });

  it("applies the variant classes correctly", () => {
    render(<Button variant="destructive">Delete</Button>);
    const buttonElement = screen.getByRole("button", { name: /delete/i });
    // Assuming standard shadcn/ui destructive variant contains bg-destructive
    expect(buttonElement.className).toMatch(/bg-destructive/);
  });

  it("handles click events", async () => {
    let clicked = false;
    render(<Button onClick={() => (clicked = true)}>Clickable</Button>);
    
    const buttonElement = screen.getByRole("button", { name: /clickable/i });
    await userEvent.click(buttonElement);
    
    expect(clicked).toBe(true);
  });
});
