export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

export interface Position {
  x: number;
  y: number;
}

export interface MathQuestion {
  a: number;
  b: number;
}

export type GamePhase = "IDLE" | "PLAYING" | "ANSWERING" | "GAME_OVER";

export interface GameState {
  phase: GamePhase;
  snake: Position[];
  direction: Direction;
  nextDirection: Direction;
  apple: Position;
  score: number;
  level: number;
  lives: number;
  question: MathQuestion | null;
}

export type GameAction =
  | { type: "START" }
  | { type: "RESTART" }
  | { type: "SET_DIRECTION"; direction: Direction }
  | { type: "TICK" }
  | { type: "ANSWER_CORRECT" }
  | { type: "ANSWER_WRONG" };
