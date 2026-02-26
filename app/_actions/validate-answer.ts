"use server";

export async function validateAnswer(
  a: number,
  b: number,
  userAnswer: number
): Promise<{ correct: boolean; expected: number }> {
  const expected = a * b;
  return { correct: userAnswer === expected, expected };
}
