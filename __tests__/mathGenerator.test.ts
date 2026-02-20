import { generateProblem, checkAnswer } from '@/lib/mathGenerator';

describe('generateProblem', () => {
  it('should generate problem with correct answer', () => {
    const problem = generateProblem();
    expect(problem.answer).toBe(problem.num1 * problem.num2);
  });

  it('should generate numbers within default range (1-10)', () => {
    for (let i = 0; i < 100; i++) {
      const problem = generateProblem();
      expect(problem.num1).toBeGreaterThanOrEqual(1);
      expect(problem.num1).toBeLessThanOrEqual(10);
      expect(problem.num2).toBeGreaterThanOrEqual(1);
      expect(problem.num2).toBeLessThanOrEqual(10);
    }
  });

  it('should generate numbers within custom range', () => {
    for (let i = 0; i < 100; i++) {
      const problem = generateProblem(5, 15);
      expect(problem.num1).toBeGreaterThanOrEqual(5);
      expect(problem.num1).toBeLessThanOrEqual(15);
      expect(problem.num2).toBeGreaterThanOrEqual(5);
      expect(problem.num2).toBeLessThanOrEqual(15);
    }
  });

  it('should generate varied problems', () => {
    const problems = new Set<string>();
    for (let i = 0; i < 50; i++) {
      const problem = generateProblem();
      problems.add(`${problem.num1}x${problem.num2}`);
    }
    expect(problems.size).toBeGreaterThan(10);
  });
});

describe('checkAnswer', () => {
  it('should return true for correct answer', () => {
    const problem = generateProblem();
    expect(checkAnswer(problem, problem.answer)).toBe(true);
  });

  it('should return false for incorrect answer', () => {
    const problem = { num1: 5, num2: 6, answer: 30 };
    expect(checkAnswer(problem, 25)).toBe(false);
    expect(checkAnswer(problem, 31)).toBe(false);
    expect(checkAnswer(problem, 0)).toBe(false);
  });

  it('should work with specific problems', () => {
    expect(checkAnswer({ num1: 2, num2: 3, answer: 6 }, 6)).toBe(true);
    expect(checkAnswer({ num1: 10, num2: 10, answer: 100 }, 100)).toBe(true);
    expect(checkAnswer({ num1: 7, num2: 8, answer: 56 }, 56)).toBe(true);
  });
});