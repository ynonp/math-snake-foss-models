import type { MathChallenge } from '@/types/game'

export function generateChallenge(): MathChallenge {
  const num1 = Math.floor(Math.random() * 12) + 1
  const num2 = Math.floor(Math.random() * 12) + 1
  return { num1, num2, answer: num1 * num2 }
}

export function validateAnswer(challenge: MathChallenge, input: string): boolean {
  const parsed = parseInt(input, 10)
  if (isNaN(parsed)) return false
  return parsed === challenge.answer
}
