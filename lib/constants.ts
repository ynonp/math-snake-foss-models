import type { Direction, Position } from "./types";

export const GRID_SIZE = 20;
export const CELL_SIZE = 24;
export const CANVAS_SIZE = GRID_SIZE * CELL_SIZE; // 480

export const INITIAL_SPEED = 150; // ms per tick
export const SPEED_INCREMENT = 10; // ms faster per level
export const MIN_SPEED = 60;
export const POINTS_PER_LEVEL = 5;
export const INITIAL_LIVES = 3;

export const DIRECTION_DELTAS: Record<Direction, Position> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};

export const COLORS = {
  background: "#18181b",   // zinc-900
  grid: "#27272a",         // zinc-800
  snake: "#22c55e",        // green-500
  snakeHead: "#16a34a",    // green-600
  apple: "#ef4444",        // red-500
  text: "#fafafa",         // zinc-50
};
