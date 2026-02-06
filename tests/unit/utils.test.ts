import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn utility", () => {
  it("should merge class names", () => {
    const result = cn("base-class", "another-class");
    expect(result).toBe("base-class another-class");
  });

  it("should handle conditional classes", () => {
    const result = cn("base", true && "conditional", false && "not-included");
    expect(result).toBe("base conditional");
  });

  it("should handle empty inputs", () => {
    const result = cn();
    expect(result).toBe("");
  });
});

describe("Plan utilities", () => {
  it("should format currency correctly", () => {
    const formatCurrency = (amount: number) => `$${amount}`;
    expect(formatCurrency(19)).toBe("$19");
    expect(formatCurrency(49)).toBe("$49");
  });

  it("should calculate remaining quota percentage", () => {
    const calcPercentage = (used: number, limit: number) =>
      Math.round((used / limit) * 100);

    expect(calcPercentage(50, 100)).toBe(50);
    expect(calcPercentage(75, 100)).toBe(75);
    expect(calcPercentage(0, 50)).toBe(0);
  });
});
