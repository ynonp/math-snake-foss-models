import { describe, it, expect } from "vitest";
import {
  gameReducer,
  createInitialState,
  isOutOfBounds,
  isCollision,
  spawnApple,
} from "@/lib/game-engine";
import { GRID_SIZE } from "@/lib/constants";
import type { GameState } from "@/lib/types";

describe("isOutOfBounds", () => {
  it("returns true for negative x", () => {
    expect(isOutOfBounds({ x: -1, y: 5 })).toBe(true);
  });
  it("returns true for x >= GRID_SIZE", () => {
    expect(isOutOfBounds({ x: GRID_SIZE, y: 5 })).toBe(true);
  });
  it("returns false for valid position", () => {
    expect(isOutOfBounds({ x: 5, y: 5 })).toBe(false);
  });
});

describe("isCollision", () => {
  it("detects collision with body", () => {
    expect(isCollision({ x: 3, y: 3 }, [{ x: 3, y: 3 }])).toBe(true);
  });
  it("returns false with no collision", () => {
    expect(isCollision({ x: 0, y: 0 }, [{ x: 1, y: 1 }])).toBe(false);
  });
});

describe("spawnApple", () => {
  it("returns a position not occupied by snake", () => {
    const snake = [{ x: 0, y: 0 }, { x: 1, y: 0 }];
    const apple = spawnApple(snake);
    const onSnake = snake.some((s) => s.x === apple.x && s.y === apple.y);
    expect(onSnake).toBe(false);
  });
});

describe("gameReducer", () => {
  it("transitions from IDLE to PLAYING on START", () => {
    const state = createInitialState();
    const next = gameReducer(state, { type: "START" });
    expect(next.phase).toBe("PLAYING");
  });

  it("ignores START when not IDLE", () => {
    const state: GameState = { ...createInitialState(), phase: "PLAYING" };
    const next = gameReducer(state, { type: "START" });
    expect(next).toBe(state);
  });

  it("moves snake on TICK", () => {
    const state: GameState = {
      ...createInitialState(),
      phase: "PLAYING",
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
      direction: "RIGHT",
      nextDirection: "RIGHT",
      apple: { x: 19, y: 19 },
    };
    const next = gameReducer(state, { type: "TICK" });
    expect(next.snake[0]).toEqual({ x: 6, y: 5 });
    expect(next.snake.length).toBe(3);
  });

  it("enters ANSWERING when eating apple", () => {
    const state: GameState = {
      ...createInitialState(),
      phase: "PLAYING",
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }],
      direction: "RIGHT",
      nextDirection: "RIGHT",
      apple: { x: 6, y: 5 },
    };
    const next = gameReducer(state, { type: "TICK" });
    expect(next.phase).toBe("ANSWERING");
    expect(next.question).not.toBeNull();
    expect(next.snake.length).toBe(3); // grew
  });

  it("correct answer increases score and returns to PLAYING", () => {
    const state: GameState = {
      ...createInitialState(),
      phase: "ANSWERING",
      question: { a: 3, b: 4 },
      score: 0,
    };
    const next = gameReducer(state, { type: "ANSWER_CORRECT" });
    expect(next.phase).toBe("PLAYING");
    expect(next.score).toBe(1);
  });

  it("wrong answer with lives > 1 loses a life", () => {
    const state: GameState = {
      ...createInitialState(),
      phase: "ANSWERING",
      question: { a: 3, b: 4 },
      lives: 2,
    };
    const next = gameReducer(state, { type: "ANSWER_WRONG" });
    expect(next.phase).toBe("PLAYING");
    expect(next.lives).toBe(1);
  });

  it("wrong answer with 1 life = GAME_OVER", () => {
    const state: GameState = {
      ...createInitialState(),
      phase: "ANSWERING",
      question: { a: 3, b: 4 },
      lives: 1,
    };
    const next = gameReducer(state, { type: "ANSWER_WRONG" });
    expect(next.phase).toBe("GAME_OVER");
    expect(next.lives).toBe(0);
  });

  it("prevents 180-degree reversal", () => {
    const state: GameState = {
      ...createInitialState(),
      phase: "PLAYING",
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
      direction: "RIGHT",
      nextDirection: "LEFT", // opposite
      apple: { x: 19, y: 19 },
    };
    const next = gameReducer(state, { type: "TICK" });
    // Should continue RIGHT, not LEFT
    expect(next.snake[0]).toEqual({ x: 6, y: 5 });
  });

  it("wall collision causes GAME_OVER", () => {
    const state: GameState = {
      ...createInitialState(),
      phase: "PLAYING",
      snake: [{ x: 19, y: 5 }, { x: 18, y: 5 }],
      direction: "RIGHT",
      nextDirection: "RIGHT",
      apple: { x: 0, y: 0 },
    };
    const next = gameReducer(state, { type: "TICK" });
    expect(next.phase).toBe("GAME_OVER");
  });
});
