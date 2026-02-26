import type { GameState, GameAction, Position, Direction } from "./types";
import {
  GRID_SIZE,
  DIRECTION_DELTAS,
  OPPOSITE_DIRECTION,
  INITIAL_LIVES,
  POINTS_PER_LEVEL,
} from "./constants";
import { generateQuestion } from "./math-questions";

const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

export function spawnApple(snake: Position[]): Position {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  let pos: Position;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (occupied.has(`${pos.x},${pos.y}`));
  return pos;
}

export function isOutOfBounds(pos: Position): boolean {
  return pos.x < 0 || pos.x >= GRID_SIZE || pos.y < 0 || pos.y >= GRID_SIZE;
}

export function isCollision(head: Position, body: Position[]): boolean {
  return body.some((seg) => seg.x === head.x && seg.y === head.y);
}

function resolveDirection(current: Direction, next: Direction): Direction {
  return OPPOSITE_DIRECTION[current] === next ? current : next;
}

export function createInitialState(): GameState {
  return {
    phase: "IDLE",
    snake: [...INITIAL_SNAKE],
    direction: "RIGHT",
    nextDirection: "RIGHT",
    apple: spawnApple(INITIAL_SNAKE),
    score: 0,
    level: 1,
    lives: INITIAL_LIVES,
    question: null,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START": {
      if (state.phase !== "IDLE") return state;
      const snake = [...INITIAL_SNAKE];
      return {
        ...state,
        phase: "PLAYING",
        snake,
        direction: "RIGHT",
        nextDirection: "RIGHT",
        apple: spawnApple(snake),
        score: 0,
        level: 1,
        lives: INITIAL_LIVES,
        question: null,
      };
    }

    case "RESTART":
      return createInitialState();

    case "SET_DIRECTION": {
      if (state.phase !== "PLAYING") return state;
      return { ...state, nextDirection: action.direction };
    }

    case "TICK": {
      if (state.phase !== "PLAYING") return state;

      const direction = resolveDirection(state.direction, state.nextDirection);
      const delta = DIRECTION_DELTAS[direction];
      const head = state.snake[0];
      const newHead: Position = { x: head.x + delta.x, y: head.y + delta.y };

      // Wall collision or self collision = game over
      if (isOutOfBounds(newHead) || isCollision(newHead, state.snake)) {
        return { ...state, phase: "GAME_OVER" };
      }

      const ateApple =
        newHead.x === state.apple.x && newHead.y === state.apple.y;

      if (ateApple) {
        // Keep full snake (don't remove tail) and show question
        const newSnake = [newHead, ...state.snake];
        return {
          ...state,
          snake: newSnake,
          direction,
          nextDirection: direction,
          phase: "ANSWERING",
          question: generateQuestion(),
        };
      }

      // Normal move: add head, remove tail
      const newSnake = [newHead, ...state.snake.slice(0, -1)];
      return {
        ...state,
        snake: newSnake,
        direction,
        nextDirection: direction,
      };
    }

    case "ANSWER_CORRECT": {
      if (state.phase !== "ANSWERING") return state;
      const newScore = state.score + 1;
      const newLevel = Math.floor(newScore / POINTS_PER_LEVEL) + 1;
      return {
        ...state,
        phase: "PLAYING",
        score: newScore,
        level: newLevel,
        apple: spawnApple(state.snake),
        question: null,
      };
    }

    case "ANSWER_WRONG": {
      if (state.phase !== "ANSWERING") return state;
      const newLives = state.lives - 1;
      if (newLives <= 0) {
        return { ...state, phase: "GAME_OVER", lives: 0, question: null };
      }
      // Wrong answer: lose the growth (remove head that was added when eating)
      const shrunkSnake = state.snake.slice(1);
      return {
        ...state,
        phase: "PLAYING",
        lives: newLives,
        snake: shrunkSnake.length > 0 ? shrunkSnake : [state.snake[0]],
        apple: spawnApple(state.snake),
        question: null,
      };
    }

    default:
      return state;
  }
}
