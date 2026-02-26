import type { GameState } from "./types";
import { GRID_SIZE, CELL_SIZE, CANVAS_SIZE, COLORS } from "./constants";

function drawGrid(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= GRID_SIZE; i++) {
    const pos = i * CELL_SIZE;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, CANVAS_SIZE);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(CANVAS_SIZE, pos);
    ctx.stroke();
  }
}

function drawSnake(ctx: CanvasRenderingContext2D, snake: GameState["snake"]) {
  snake.forEach((seg, i) => {
    ctx.fillStyle = i === 0 ? COLORS.snakeHead : COLORS.snake;
    const padding = 1;
    ctx.fillRect(
      seg.x * CELL_SIZE + padding,
      seg.y * CELL_SIZE + padding,
      CELL_SIZE - padding * 2,
      CELL_SIZE - padding * 2
    );
  });
}

function drawApple(ctx: CanvasRenderingContext2D, apple: GameState["apple"]) {
  const cx = apple.x * CELL_SIZE + CELL_SIZE / 2;
  const cy = apple.y * CELL_SIZE + CELL_SIZE / 2;
  const radius = CELL_SIZE / 2 - 2;

  ctx.fillStyle = COLORS.apple;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function renderGame(
  ctx: CanvasRenderingContext2D,
  state: GameState
) {
  drawGrid(ctx);
  drawApple(ctx, state.apple);
  drawSnake(ctx, state.snake);
}
