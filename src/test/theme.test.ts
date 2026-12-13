import { describe, expect, it } from "vitest";
import { nextTheme } from "../lib/theme";

describe("Portfolio theme switch", () => {
  it("switches light mode to dark mode", () => {
    expect(nextTheme("light")).toBe("dark");
  });
  it("switches dark mode back to light mode", () => {
    expect(nextTheme("dark")).toBe("light");
  });
});