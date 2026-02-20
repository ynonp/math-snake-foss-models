import { describe, it, expect } from 'vitest';
import {
  getInitialSnake,
  getInitialDirection,
  moveSnake,
  checkWallCollision,
  checkSelfCollision,
  checkAppleCollision,
  growSnake,
  shrinkSnake,
  generateApple,
  isOppositeDirection,
} from '../../app/_lib/snakeEngine';
import { Position, Direction } from '../../app/_lib/gameTypes';
import { GRID_SIZE } from '../../app/_lib/gameConstants';

describe('snakeEngine', () => {
  describe('getInitialSnake', () => {
    it('returns snake centered on grid facing right', () => {
      const snake = getInitialSnake();
      const centerX = Math.floor(GRID_SIZE / 2);
      const centerY = Math.floor(GRID_SIZE / 2);
      
      expect(snake).toHaveLength(3);
      expect(snake[0]).toEqual({ x: centerX, y: centerY });
      expect(snake[1]).toEqual({ x: centerX - 1, y: centerY });
      expect(snake[2]).toEqual({ x: centerX - 2, y: centerY });
    });
  });

  describe('getInitialDirection', () => {
    it('returns RIGHT', () => {
      expect(getInitialDirection()).toBe('RIGHT');
    });
  });

  describe('moveSnake', () => {
    it('moves snake UP correctly', () => {
      const snake: Position[] = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
      const moved = moveSnake(snake, 'UP');
      
      expect(moved[0]).toEqual({ x: 10, y: 9 });
      expect(moved).toHaveLength(3);
    });

    it('moves snake DOWN correctly', () => {
      const snake: Position[] = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
      const moved = moveSnake(snake, 'DOWN');
      
      expect(moved[0]).toEqual({ x: 10, y: 11 });
    });

    it('moves snake LEFT correctly', () => {
      const snake: Position[] = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
      const moved = moveSnake(snake, 'LEFT');
      
      expect(moved[0]).toEqual({ x: 9, y: 10 });
    });

    it('moves snake RIGHT correctly', () => {
      const snake: Position[] = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
      const moved = moveSnake(snake, 'RIGHT');
      
      expect(moved[0]).toEqual({ x: 11, y: 10 });
    });
  });

  describe('checkWallCollision', () => {
    it('returns true when hitting left wall', () => {
      expect(checkWallCollision({ x: -1, y: 10 })).toBe(true);
    });

    it('returns true when hitting right wall', () => {
      expect(checkWallCollision({ x: GRID_SIZE, y: 10 })).toBe(true);
    });

    it('returns true when hitting top wall', () => {
      expect(checkWallCollision({ x: 10, y: -1 })).toBe(true);
    });

    it('returns true when hitting bottom wall', () => {
      expect(checkWallCollision({ x: 10, y: GRID_SIZE })).toBe(true);
    });

    it('returns false when inside grid', () => {
      expect(checkWallCollision({ x: 0, y: 0 })).toBe(false);
      expect(checkWallCollision({ x: GRID_SIZE - 1, y: GRID_SIZE - 1 })).toBe(false);
      expect(checkWallCollision({ x: 10, y: 10 })).toBe(false);
    });
  });

  describe('checkSelfCollision', () => {
    it('returns true when head collides with body', () => {
      const snake: Position[] = [
        { x: 5, y: 5 },
        { x: 6, y: 5 },
        { x: 5, y: 5 },
      ];
      expect(checkSelfCollision(snake)).toBe(true);
    });

    it('returns false when no collision', () => {
      const snake: Position[] = [
        { x: 5, y: 5 },
        { x: 4, y: 5 },
        { x: 3, y: 5 },
      ];
      expect(checkSelfCollision(snake)).toBe(false);
    });
  });

  describe('checkAppleCollision', () => {
    it('returns true when head is on apple', () => {
      const snake: Position[] = [{ x: 5, y: 5 }, { x: 4, y: 5 }];
      const apple: Position = { x: 5, y: 5 };
      expect(checkAppleCollision(snake, apple)).toBe(true);
    });

    it('returns false when head is not on apple', () => {
      const snake: Position[] = [{ x: 5, y: 5 }, { x: 4, y: 5 }];
      const apple: Position = { x: 10, y: 10 };
      expect(checkAppleCollision(snake, apple)).toBe(false);
    });
  });

  describe('growSnake', () => {
    it('returns same snake (growth happens by not shrinking)', () => {
      const snake: Position[] = [{ x: 5, y: 5 }, { x: 4, y: 5 }];
      const grown = growSnake(snake);
      expect(grown).toEqual(snake);
    });
  });

  describe('shrinkSnake', () => {
    it('removes last segment', () => {
      const snake: Position[] = [
        { x: 5, y: 5 },
        { x: 4, y: 5 },
        { x: 3, y: 5 },
      ];
      const shrunk = shrinkSnake(snake);
      expect(shrunk).toHaveLength(2);
      expect(shrunk).toEqual([
        { x: 5, y: 5 },
        { x: 4, y: 5 },
      ]);
    });
  });

  describe('generateApple', () => {
    it('generates apple within grid bounds', () => {
      const snake: Position[] = [{ x: 10, y: 10 }];
      const apple = generateApple(snake);
      
      expect(apple.x).toBeGreaterThanOrEqual(0);
      expect(apple.x).toBeLessThan(GRID_SIZE);
      expect(apple.y).toBeGreaterThanOrEqual(0);
      expect(apple.y).toBeLessThan(GRID_SIZE);
    });

    it('generates apple not on snake', () => {
      const snake: Position[] = [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 0 },
      ];
      
      for (let i = 0; i < 50; i++) {
        const apple = generateApple(snake);
        const onSnake = snake.some(s => s.x === apple.x && s.y === apple.y);
        expect(onSnake).toBe(false);
      }
    });
  });

  describe('isOppositeDirection', () => {
    it('returns true for opposite directions', () => {
      expect(isOppositeDirection('UP', 'DOWN')).toBe(true);
      expect(isOppositeDirection('DOWN', 'UP')).toBe(true);
      expect(isOppositeDirection('LEFT', 'RIGHT')).toBe(true);
      expect(isOppositeDirection('RIGHT', 'LEFT')).toBe(true);
    });

    it('returns false for same or perpendicular directions', () => {
      expect(isOppositeDirection('UP', 'UP')).toBe(false);
      expect(isOppositeDirection('UP', 'LEFT')).toBe(false);
      expect(isOppositeDirection('UP', 'RIGHT')).toBe(false);
    });
  });
});
