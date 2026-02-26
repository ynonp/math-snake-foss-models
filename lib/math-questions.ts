import type { MathQuestion } from "./types";

export function generateQuestion(): MathQuestion {
  const a = Math.floor(Math.random() * 12) + 1;
  const b = Math.floor(Math.random() * 12) + 1;
  return { a, b };
}
