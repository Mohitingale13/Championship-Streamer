import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn (tailwind merge) utility", () => {
  it("merges standard classes correctly", () => {
    const result = cn("text-black px-2", "py-2");
    expect(result).toContain("text-black");
    expect(result).toContain("px-2");
    expect(result).toContain("py-2");
  });

  it("resolves tailwind conflicts", () => {
    // tailwind-merge should resolve 'bg-red-500' and 'bg-blue-500' to only 'bg-blue-500'
    const result = cn("bg-red-500", "bg-blue-500");
    expect(result).toBe("bg-blue-500");
  });

  it("handles conditional classes", () => {
    const isTrue = true;
    const isFalse = false;
    
    const result = cn(
      "base-class",
      isTrue && "true-class",
      isFalse && "false-class"
    );
    
    expect(result).toContain("base-class");
    expect(result).toContain("true-class");
    expect(result).not.toContain("false-class");
  });
});
