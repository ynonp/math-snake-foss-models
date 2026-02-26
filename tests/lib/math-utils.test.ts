import { describe, it, expect } from 'vitest'
import { generateChallenge, validateAnswer } from '@/lib/math-utils'

describe('generateChallenge', () => {
  it('returns numbers between 1 and 12', () => {
    for (let i = 0; i < 100; i++) {
      const { num1, num2 } = generateChallenge()
      expect(num1).toBeGreaterThanOrEqual(1)
      expect(num1).toBeLessThanOrEqual(12)
      expect(num2).toBeGreaterThanOrEqual(1)
      expect(num2).toBeLessThanOrEqual(12)
    }
  })

  it('returns the correct answer (num1 * num2)', () => {
    for (let i = 0; i < 50; i++) {
      const challenge = generateChallenge()
      expect(challenge.answer).toBe(challenge.num1 * challenge.num2)
    }
  })
})

describe('validateAnswer', () => {
  it('returns true for correct answer', () => {
    expect(validateAnswer({ num1: 3, num2: 4, answer: 12 }, '12')).toBe(true)
  })

  it('returns false for incorrect answer', () => {
    expect(validateAnswer({ num1: 3, num2: 4, answer: 12 }, '11')).toBe(false)
  })

  it('returns false for non-numeric input', () => {
    expect(validateAnswer({ num1: 3, num2: 4, answer: 12 }, 'abc')).toBe(false)
    expect(validateAnswer({ num1: 3, num2: 4, answer: 12 }, '')).toBe(false)
  })

  it('handles string representation of correct number', () => {
    expect(validateAnswer({ num1: 6, num2: 7, answer: 42 }, '42')).toBe(true)
  })

  it('returns false for answer with extra whitespace if not parsed correctly', () => {
    expect(validateAnswer({ num1: 3, num2: 4, answer: 12 }, '  12  ')).toBe(true)
  })
})
