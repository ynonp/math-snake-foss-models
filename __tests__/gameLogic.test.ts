import {
  moveSnake,
  checkWallCollision,
  checkSelfCollision,
  checkAppleCollision,
  generateApplePosition,
  getOppositeDirection,
  isValidDirectionChange,
  getInitialSnake,
} from '@/lib/gameLogic';
import { Position, GRID_SIZE } from '@/types/game';

describe('moveSnake', () => {
  const snake: Position[] = [{ x: 5, y: 5 }];

  it('should move UP', () => {
    const newHead = moveSnake(snake, 'UP');
    expect(newHead).toEqual({ x: 5, y: 4 });
  });

  it('should move DOWN', () => {
    const newHead = moveSnake(snake, 'DOWN');
    expect(newHead).toEqual({ x: 5, y: 6 });
  });

  it('should move LEFT', () => {
    const newHead = moveSnake(snake, 'LEFT');
    expect(newHead).toEqual({ x: 4, y: 5 });
  });

  it('should move RIGHT', () => {
    const newHead = moveSnake(snake, 'RIGHT');
    expect(newHead).toEqual({ x: 6, y: 5 });
  });
});

describe('checkWallCollision', () => {
  it('should detect collision with left wall', () => {
    expect(checkWallCollision({ x: -1, y: 5 })).toBe(true);
  });

  it('should detect collision with right wall', () => {
    expect(checkWallCollision({ x: GRID_SIZE, y: 5 })).toBe(true);
  });

  it('should detect collision with top wall', () => {
    expect(checkWallCollision({ x: 5, y: -1 })).toBe(true);
  });

  it('should detect collision with bottom wall', () => {
    expect(checkWallCollision({ x: 5, y: GRID_SIZE })).toBe(true);
  });

  it('should not detect collision inside grid', () => {
    expect(checkWallCollision({ x: 5, y: 5 })).toBe(false);
    expect(checkWallCollision({ x: 0, y: 0 })).toBe(false);
    expect(checkWallCollision({ x: GRID_SIZE - 1, y: GRID_SIZE - 1 })).toBe(false);
  });
});

describe('checkSelfCollision', () => {
  it('should detect self collision', () => {
    const snake: Position[] = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 5, y: 5 },
    ];
    expect(checkSelfCollision({ x: 5, y: 5 }, snake)).toBe(true);
  });

  it('should not detect collision with head itself', () => {
    const snake: Position[] = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ];
    expect(checkSelfCollision({ x: 5, y: 5 }, snake)).toBe(false);
  });

  it('should not detect collision when no collision', () => {
    const snake: Position[] = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ];
    expect(checkSelfCollision({ x: 6, y: 5 }, snake)).toBe(false);
  });
});

describe('checkAppleCollision', () => {
  it('should detect apple collision', () => {
    expect(checkAppleCollision({ x: 5, y: 5 }, { x: 5, y: 5 })).toBe(true);
  });

  it('should not detect apple collision', () => {
    expect(checkAppleCollision({ x: 5, y: 5 }, { x: 6, y: 5 })).toBe(false);
  });
});

describe('generateApplePosition', () => {
  it('should generate position within grid bounds', () => {
    const snake: Position[] = [{ x: 0, y: 0 }];
    const apple = generateApplePosition(snake);
    expect(apple.x).toBeGreaterThanOrEqual(0);
    expect(apple.x).toBeLessThan(GRID_SIZE);
    expect(apple.y).toBeGreaterThanOrEqual(0);
    expect(apple.y).toBeLessThan(GRID_SIZE);
  });

  it('should not generate position on snake', () => {
    const snake: Position[] = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
    ];
    for (let i = 0; i < 10; i++) {
      const apple = generateApplePosition(snake);
      const isOnSnake = snake.some((s) => s.x === apple.x && s.y === apple.y);
      expect(isOnSnake).toBe(false);
    }
  });
});

describe('getOppositeDirection', () => {
  it('should return opposite directions', () => {
    expect(getOppositeDirection('UP')).toBe('DOWN');
    expect(getOppositeDirection('DOWN')).toBe('UP');
    expect(getOppositeDirection('LEFT')).toBe('RIGHT');
    expect(getOppositeDirection('RIGHT')).toBe('LEFT');
  });
});

describe('isValidDirectionChange', () => {
  it('should allow perpendicular direction changes', () => {
    expect(isValidDirectionChange('UP', 'LEFT')).toBe(true);
    expect(isValidDirectionChange('UP', 'RIGHT')).toBe(true);
    expect(isValidDirectionChange('DOWN', 'LEFT')).toBe(true);
    expect(isValidDirectionChange('DOWN', 'RIGHT')).toBe(true);
    expect(isValidDirectionChange('LEFT', 'UP')).toBe(true);
    expect(isValidDirectionChange('LEFT', 'DOWN')).toBe(true);
    expect(isValidDirectionChange('RIGHT', 'UP')).toBe(true);
    expect(isValidDirectionChange('RIGHT', 'DOWN')).toBe(true);
  });

  it('should not allow opposite direction changes', () => {
    expect(isValidDirectionChange('UP', 'DOWN')).toBe(false);
    expect(isValidDirectionChange('DOWN', 'UP')).toBe(false);
    expect(isValidDirectionChange('LEFT', 'RIGHT')).toBe(false);
    expect(isValidDirectionChange('RIGHT', 'LEFT')).toBe(false);
  });
});

describe('getInitialSnake', () => {
  it('should return snake with 3 segments', () => {
    const snake = getInitialSnake();
    expect(snake).toHaveLength(3);
  });

  it('should return snake centered on grid', () => {
    const snake = getInitialSnake();
    const centerX = Math.floor(GRID_SIZE / 2);
    const centerY = Math.floor(GRID_SIZE / 2);
    expect(snake[0]).toEqual({ x: centerX, y: centerY });
  });
});