import { Direction, Position, GRID_SIZE } from '@/types/game';

export function moveSnake(
  snake: Position[],
  direction: Direction
): Position {
  const head = snake[0];
  const newHead: Position = { ...head };

  switch (direction) {
    case 'UP':
      newHead.y -= 1;
      break;
    case 'DOWN':
      newHead.y += 1;
      break;
    case 'LEFT':
      newHead.x -= 1;
      break;
    case 'RIGHT':
      newHead.x += 1;
      break;
  }

  return newHead;
}

export function checkWallCollision(head: Position): boolean {
  return (
    head.x < 0 ||
    head.x >= GRID_SIZE ||
    head.y < 0 ||
    head.y >= GRID_SIZE
  );
}

export function checkSelfCollision(head: Position, snake: Position[]): boolean {
  return snake.some((segment, index) => 
    index !== 0 && segment.x === head.x && segment.y === head.y
  );
}

export function checkAppleCollision(head: Position, apple: Position): boolean {
  return head.x === apple.x && head.y === apple.y;
}

export function generateApplePosition(
  snake: Position[],
  size: number = GRID_SIZE
): Position {
  const occupiedPositions = new Set(
    snake.map((s) => `${s.x},${s.y}`)
  );

  let position: Position;
  do {
    position = {
      x: Math.floor(Math.random() * size),
      y: Math.floor(Math.random() * size),
    };
  } while (occupiedPositions.has(`${position.x},${position.y}`));

  return position;
}

export function getOppositeDirection(direction: Direction): Direction {
  const opposites: Record<Direction, Direction> = {
    UP: 'DOWN',
    DOWN: 'UP',
    LEFT: 'RIGHT',
    RIGHT: 'LEFT',
  };
  return opposites[direction];
}

export function isValidDirectionChange(
  current: Direction,
  next: Direction
): boolean {
  return getOppositeDirection(current) !== next;
}

export function getInitialSnake(): Position[] {
  const centerX = Math.floor(GRID_SIZE / 2);
  const centerY = Math.floor(GRID_SIZE / 2);
  return [
    { x: centerX, y: centerY },
    { x: centerX - 1, y: centerY },
    { x: centerX - 2, y: centerY },
  ];
}