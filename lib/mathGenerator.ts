import { MathProblem } from '@/types/game';

export function generateProblem(min: number = 1, max: number = 10): MathProblem {
  const num1 = Math.floor(Math.random() * (max - min + 1)) + min;
  const num2 = Math.floor(Math.random() * (max - min + 1)) + min;
  
  return {
    num1,
    num2,
    answer: num1 * num2,
  };
}

export function checkAnswer(problem: MathProblem, userAnswer: number): boolean {
  return problem.answer === userAnswer;
}