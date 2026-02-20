export const GRID_SIZE = 20;
export const CELL_SIZE = 20;
export const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;

export const INITIAL_LIVES = 3;
export const INITIAL_SPEED = 150;
export const MIN_SPEED = 80;
export const SPEED_DECREMENT = 5;
export const SCORE_PER_APPLE = 10;

export const COLORS = {
  background: '#1a1a2e',
  grid: '#16213e',
  snake: '#00ff00',
  snakeBorder: '#00cc00',
  apple: '#ff006e',
  appleBorder: '#cc0058',
} as const;
