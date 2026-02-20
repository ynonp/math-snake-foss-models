import { MathProblem } from './gameTypes';

export function generateMathProblem(): MathProblem {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  
  return {
    num1,
    num2,
    answer: num1 * num2,
  };
}

export function validateAnswer(problem: MathProblem, userAnswer: number): boolean {
  return problem.answer === userAnswer;
}
