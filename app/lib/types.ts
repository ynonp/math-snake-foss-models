export interface Position {
  x: number;
  y: number;
}

export interface MathProblem {
  num1: number;
  num2: number;
  answer: number;
}

export interface GameState {
  snake: Position[];
  direction: Position;
  nextDirection: Position;
  apple: Position;
  score: number;
  lives: number;
  speed: number;
  isPaused: boolean;
  isGameOver: boolean;
  mathProblem: MathProblem | null;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 50;
export const SPEED_DECREASE = 5;
export const POINTS_PER_APPLE = 10;
export const POINTS_PER_ANSWER = 20;
export const INITIAL_LIVES = 3;
