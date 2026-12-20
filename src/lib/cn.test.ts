import { describe, it, expect } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("merges multiple class strings cleanly", () => {
    expect(cn("px-4", "py-2", "text-white")).toBe("px-4 py-2 text-white");
  });

  it("handles conditional falsy values", () => {
    const isActive = false;
    expect(cn("base", isActive && "active", undefined, null, "end")).toBe(
      "base end"
    );
  });

  it("resolves conflicting Tailwind utility classes using the last value", () => {
    expect(cn("px-2 py-1 text-sm", "px-6 text-lg")).toBe("py-1 px-6 text-lg");
  });
});
