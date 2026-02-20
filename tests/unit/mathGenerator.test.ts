import { describe, it, expect } from 'vitest';
import { generateMathProblem, validateAnswer } from '../../app/_lib/mathGenerator';
import { MathProblem } from '../../app/_lib/gameTypes';

describe('mathGenerator', () => {
  describe('generateMathProblem', () => {
    it('generates numbers between 1 and 10', () => {
      for (let i = 0; i < 100; i++) {
        const problem = generateMathProblem();
        expect(problem.num1).toBeGreaterThanOrEqual(1);
        expect(problem.num1).toBeLessThanOrEqual(10);
        expect(problem.num2).toBeGreaterThanOrEqual(1);
        expect(problem.num2).toBeLessThanOrEqual(10);
      }
    });

    it('calculates correct answer', () => {
      for (let i = 0; i < 100; i++) {
        const problem = generateMathProblem();
        expect(problem.answer).toBe(problem.num1 * problem.num2);
      }
    });

    it('generates variety of problems', () => {
      const problems = new Set<string>();
      
      for (let i = 0; i < 200; i++) {
        const problem = generateMathProblem();
        problems.add(`${problem.num1}x${problem.num2}`);
      }
      
      expect(problems.size).toBeGreaterThan(50);
    });
  });

  describe('validateAnswer', () => {
    it('returns true for correct answer', () => {
      const problem: MathProblem = { num1: 3, num2: 4, answer: 12 };
      expect(validateAnswer(problem, 12)).toBe(true);
    });

    it('returns false for incorrect answer', () => {
      const problem: MathProblem = { num1: 3, num2: 4, answer: 12 };
      expect(validateAnswer(problem, 11)).toBe(false);
      expect(validateAnswer(problem, 13)).toBe(false);
      expect(validateAnswer(problem, 0)).toBe(false);
    });

    it('handles edge cases', () => {
      const problem1: MathProblem = { num1: 1, num2: 1, answer: 1 };
      expect(validateAnswer(problem1, 1)).toBe(true);

      const problem2: MathProblem = { num1: 10, num2: 10, answer: 100 };
      expect(validateAnswer(problem2, 100)).toBe(true);
    });
  });
});
