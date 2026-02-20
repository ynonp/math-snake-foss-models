export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type GameStatus = 'START' | 'PLAYING' | 'PAUSED' | 'MATH_CHALLENGE' | 'GAME_OVER';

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
  direction: Direction;
  apple: Position;
  score: number;
  lives: number;
  status: GameStatus;
  speed: number;
  currentMathProblem: MathProblem | null;
}
