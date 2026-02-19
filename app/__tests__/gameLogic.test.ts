import { describe, it, expect } from 'vitest';
import {
  createInitialState,
  generateMathProblem,
  isPositionOnSnake,
  isValidDirection,
  directionToVector,
  moveSnake,
  submitAnswer,
  updateDirection,
  tick,
  restartGame,
  generateApple,
} from '../lib/gameLogic';
import { GRID_SIZE, POINTS_PER_APPLE, POINTS_PER_ANSWER, INITIAL_LIVES } from '../lib/types';

describe('createInitialState', () => {
  it('creates snake with 3 segments', () => {
    const state = createInitialState();
    expect(state.snake).toHaveLength(3);
  });

  it('starts moving right', () => {
    const state = createInitialState();
    expect(state.direction).toEqual({ x: 1, y: 0 });
  });

  it('has 3 lives', () => {
    const state = createInitialState();
    expect(state.lives).toBe(INITIAL_LIVES);
  });

  it('starts with score 0', () => {
    const state = createInitialState();
    expect(state.score).toBe(0);
  });
});

describe('generateMathProblem', () => {
  it('generates numbers between 1-10', () => {
    for (let i = 0; i < 100; i++) {
      const problem = generateMathProblem();
      expect(problem.num1).toBeGreaterThanOrEqual(1);
      expect(problem.num1).toBeLessThanOrEqual(10);
      expect(problem.num2).toBeGreaterThanOrEqual(1);
      expect(problem.num2).toBeLessThanOrEqual(10);
    }
  });

  it('calculates correct answer', () => {
    const problem = generateMathProblem();
    expect(problem.answer).toBe(problem.num1 * problem.num2);
  });
});

describe('isPositionOnSnake', () => {
  it('returns true when position is on snake', () => {
    const snake = [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }];
    expect(isPositionOnSnake({ x: 5, y: 5 }, snake)).toBe(true);
  });

  it('returns false when position is not on snake', () => {
    const snake = [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }];
    expect(isPositionOnSnake({ x: 1, y: 1 }, snake)).toBe(false);
  });
});

describe('isValidDirection', () => {
  it('allows perpendicular directions', () => {
    expect(isValidDirection({ x: 1, y: 0 }, { x: 0, y: 1 })).toBe(true);
    expect(isValidDirection({ x: 1, y: 0 }, { x: 0, y: -1 })).toBe(true);
  });

  it('rejects opposite direction', () => {
    expect(isValidDirection({ x: 1, y: 0 }, { x: -1, y: 0 })).toBe(false);
    expect(isValidDirection({ x: 0, y: 1 }, { x: 0, y: -1 })).toBe(false);
  });
});

describe('directionToVector', () => {
  it('converts UP to vector', () => {
    expect(directionToVector('UP')).toEqual({ x: 0, y: -1 });
  });

  it('converts DOWN to vector', () => {
    expect(directionToVector('DOWN')).toEqual({ x: 0, y: 1 });
  });

  it('converts LEFT to vector', () => {
    expect(directionToVector('LEFT')).toEqual({ x: -1, y: 0 });
  });

  it('converts RIGHT to vector', () => {
    expect(directionToVector('RIGHT')).toEqual({ x: 1, y: 0 });
  });
});

describe('moveSnake', () => {
  it('moves snake in current direction', () => {
    const state = createInitialState();
    const newState = moveSnake(state);
    expect(newState.snake[0]).toEqual({ x: 11, y: 10 });
  });

  it('removes tail when not eating', () => {
    const state = createInitialState();
    const newState = moveSnake(state);
    expect(newState.snake).toHaveLength(3);
  });

  it('adds points when eating apple', () => {
    const state = { ...createInitialState(), apple: { x: 11, y: 10 } };
    const newState = moveSnake(state);
    expect(newState.score).toBe(POINTS_PER_APPLE);
  });

  it('pauses game and shows math problem when eating apple', () => {
    const state = { ...createInitialState(), apple: { x: 11, y: 10 } };
    const newState = moveSnake(state);
    expect(newState.isPaused).toBe(true);
    expect(newState.mathProblem).not.toBeNull();
  });

  it('decrements lives on wall collision', () => {
    const state = {
      ...createInitialState(),
      snake: [{ x: 0, y: 10 }, { x: 1, y: 10 }, { x: 2, y: 10 }],
      direction: { x: -1, y: 0 },
      nextDirection: { x: -1, y: 0 },
    };
    const newState = moveSnake(state);
    expect(newState.lives).toBe(INITIAL_LIVES - 1);
  });

  it('sets game over when lives reach 0', () => {
    const state = {
      ...createInitialState(),
      lives: 1,
      snake: [{ x: 0, y: 10 }, { x: 1, y: 10 }, { x: 2, y: 10 }],
      direction: { x: -1, y: 0 },
      nextDirection: { x: -1, y: 0 },
    };
    const newState = moveSnake(state);
    expect(newState.isGameOver).toBe(true);
  });
});

describe('submitAnswer', () => {
  it('adds points for correct answer', () => {
    const state = {
      ...createInitialState(),
      mathProblem: { num1: 3, num2: 5, answer: 15 },
      score: 10,
    };
    const newState = submitAnswer(state, 15);
    expect(newState.score).toBe(10 + POINTS_PER_ANSWER);
  });

  it('resumes game after correct answer', () => {
    const state = {
      ...createInitialState(),
      mathProblem: { num1: 3, num2: 5, answer: 15 },
      isPaused: true,
    };
    const newState = submitAnswer(state, 15);
    expect(newState.isPaused).toBe(false);
    expect(newState.mathProblem).toBeNull();
  });

  it('decrements lives for wrong answer', () => {
    const state = {
      ...createInitialState(),
      mathProblem: { num1: 3, num2: 5, answer: 15 },
      lives: 3,
    };
    const newState = submitAnswer(state, 10);
    expect(newState.lives).toBe(2);
  });

  it('ends game for wrong answer with 1 life left', () => {
    const state = {
      ...createInitialState(),
      mathProblem: { num1: 3, num2: 5, answer: 15 },
      lives: 1,
    };
    const newState = submitAnswer(state, 10);
    expect(newState.isGameOver).toBe(true);
  });
});

describe('updateDirection', () => {
  it('updates direction if valid', () => {
    const state = createInitialState();
    const newState = updateDirection(state, 'DOWN');
    expect(newState.nextDirection).toEqual({ x: 0, y: 1 });
  });

  it('does not update direction if opposite', () => {
    const state = createInitialState();
    const newState = updateDirection(state, 'LEFT');
    expect(newState.nextDirection).toEqual({ x: 1, y: 0 });
  });
});

describe('tick', () => {
  it('does not update when paused', () => {
    const state = { ...createInitialState(), isPaused: true };
    const newState = tick(state);
    expect(newState.snake).toEqual(state.snake);
  });

  it('does not update when game over', () => {
    const state = { ...createInitialState(), isGameOver: true };
    const newState = tick(state);
    expect(newState.snake).toEqual(state.snake);
  });
});

describe('restartGame', () => {
  it('resets to initial state', () => {
    const newState = restartGame();
    expect(newState.score).toBe(0);
    expect(newState.lives).toBe(INITIAL_LIVES);
    expect(newState.isGameOver).toBe(false);
    expect(newState.snake).toHaveLength(3);
  });
});

describe('generateApple', () => {
  it('generates apple not on snake', () => {
    const snake = [{ x: 5, y: 5 }, { x: 4, y: 5 }];
    const apple = generateApple(snake);
    expect(isPositionOnSnake(apple, snake)).toBe(false);
  });

  it('generates apple within grid', () => {
    const snake = [{ x: 5, y: 5 }];
    for (let i = 0; i < 100; i++) {
      const apple = generateApple(snake);
      expect(apple.x).toBeGreaterThanOrEqual(0);
      expect(apple.x).toBeLessThan(GRID_SIZE);
      expect(apple.y).toBeGreaterThanOrEqual(0);
      expect(apple.y).toBeLessThan(GRID_SIZE);
    }
  });
});
