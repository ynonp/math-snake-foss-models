import { Direction, Position } from './gameTypes';
import { GRID_SIZE } from './gameConstants';

export function getInitialSnake(): Position[] {
  const centerX = Math.floor(GRID_SIZE / 2);
  const centerY = Math.floor(GRID_SIZE / 2);
  return [
    { x: centerX, y: centerY },
    { x: centerX - 1, y: centerY },
    { x: centerX - 2, y: centerY },
  ];
}

export function getInitialDirection(): Direction {
  return 'RIGHT';
}

export function moveSnake(snake: Position[], direction: Direction): Position[] {
  const head = snake[0];
  let newHead: Position;

  switch (direction) {
    case 'UP':
      newHead = { x: head.x, y: head.y - 1 };
      break;
    case 'DOWN':
      newHead = { x: head.x, y: head.y + 1 };
      break;
    case 'LEFT':
      newHead = { x: head.x - 1, y: head.y };
      break;
    case 'RIGHT':
      newHead = { x: head.x + 1, y: head.y };
      break;
  }

  return [newHead, ...snake];
}

export function checkWallCollision(position: Position): boolean {
  return (
    position.x < 0 ||
    position.x >= GRID_SIZE ||
    position.y < 0 ||
    position.y >= GRID_SIZE
  );
}

export function checkSelfCollision(snake: Position[]): boolean {
  const head = snake[0];
  const body = snake.slice(1);
  return body.some((segment) => segment.x === head.x && segment.y === head.y);
}

export function checkAppleCollision(snake: Position[], apple: Position): boolean {
  const head = snake[0];
  return head.x === apple.x && head.y === apple.y;
}

export function growSnake(snake: Position[]): Position[] {
  return snake;
}

export function shrinkSnake(snake: Position[]): Position[] {
  return snake.slice(0, -1);
}

export function generateApple(snake: Position[]): Position {
  let apple: Position;
  let valid = false;

  while (!valid) {
    apple = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };

    valid = !snake.some((segment) => segment.x === apple.x && segment.y === apple.y);
  }

  return apple!;
}

export function isOppositeDirection(current: Direction, next: Direction): boolean {
  return (
    (current === 'UP' && next === 'DOWN') ||
    (current === 'DOWN' && next === 'UP') ||
    (current === 'LEFT' && next === 'RIGHT') ||
    (current === 'RIGHT' && next === 'LEFT')
  );
}
