import { describe, it, expect } from "vitest";
import { generateQuestion } from "@/lib/math-questions";

describe("generateQuestion", () => {
  it("returns numbers between 1 and 12", () => {
    for (let i = 0; i < 100; i++) {
      const q = generateQuestion();
      expect(q.a).toBeGreaterThanOrEqual(1);
      expect(q.a).toBeLessThanOrEqual(12);
      expect(q.b).toBeGreaterThanOrEqual(1);
      expect(q.b).toBeLessThanOrEqual(12);
    }
  });

  it("returns an object with a and b properties", () => {
    const q = generateQuestion();
    expect(q).toHaveProperty("a");
    expect(q).toHaveProperty("b");
  });
});
