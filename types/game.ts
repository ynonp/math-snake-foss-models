export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type Position = {
  x: number;
  y: number;
};

export type GameState = 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type GameStatus = {
  score: number;
  lives: number;
  state: GameState;
};

export type MathProblem = {
  num1: number;
  num2: number;
  answer: number;
};

export const GRID_SIZE = 20;
export const CELL_SIZE = 20;
export const INITIAL_LIVES = 3;
export const GAME_SPEED = 100;