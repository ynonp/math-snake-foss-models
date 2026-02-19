import {
  Position,
  GameState,
  MathProblem,
  Direction,
  GRID_SIZE,
  INITIAL_SPEED,
  MIN_SPEED,
  SPEED_DECREASE,
  POINTS_PER_APPLE,
  POINTS_PER_ANSWER,
  INITIAL_LIVES,
} from './types';

export function createInitialState(): GameState {
  return {
    snake: [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ],
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 },
    apple: { x: 5, y: 5 },
    score: 0,
    lives: INITIAL_LIVES,
    speed: INITIAL_SPEED,
    isPaused: false,
    isGameOver: false,
    mathProblem: null,
  };
}

export function generateMathProblem(): MathProblem {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  return {
    num1,
    num2,
    answer: num1 * num2,
  };
}

export function generateApple(snake: Position[]): Position {
  let apple: Position;
  do {
    apple = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (isPositionOnSnake(apple, snake));
  return apple;
}

export function isPositionOnSnake(pos: Position, snake: Position[]): boolean {
  return snake.some(segment => segment.x === pos.x && segment.y === pos.y);
}

export function isValidDirection(
  currentDir: Position,
  newDir: Position
): boolean {
  return !(currentDir.x === -newDir.x && currentDir.y === -newDir.y);
}

export function directionToVector(dir: Direction): Position {
  switch (dir) {
    case 'UP':
      return { x: 0, y: -1 };
    case 'DOWN':
      return { x: 0, y: 1 };
    case 'LEFT':
      return { x: -1, y: 0 };
    case 'RIGHT':
      return { x: 1, y: 0 };
  }
}

export function moveSnake(state: GameState): GameState {
  const newHead = {
    x: state.snake[0].x + state.direction.x,
    y: state.snake[0].y + state.direction.y,
  };

  const newSnake = [newHead, ...state.snake];

  const hitWall =
    newHead.x < 0 ||
    newHead.x >= GRID_SIZE ||
    newHead.y < 0 ||
    newHead.y >= GRID_SIZE;

  const hitSelf = newSnake
    .slice(1)
    .some(seg => seg.x === newHead.x && seg.y === newHead.y);

  if (hitWall || hitSelf) {
    return handleCollision(state);
  }

  const ateApple = newHead.x === state.apple.x && newHead.y === state.apple.y;

  if (ateApple) {
    return {
      ...state,
      snake: newSnake,
      score: state.score + POINTS_PER_APPLE,
      isPaused: true,
      mathProblem: generateMathProblem(),
    };
  }

  newSnake.pop();
  return { ...state, snake: newSnake };
}

function handleCollision(state: GameState): GameState {
  const newLives = state.lives - 1;

  if (newLives <= 0) {
    return {
      ...state,
      lives: 0,
      isGameOver: true,
      isPaused: true,
    };
  }

  return {
    ...state,
    lives: newLives,
    snake: [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ],
    direction: { x: 1, y: 0 },
    nextDirection: { x: 1, y: 0 },
  };
}

export function submitAnswer(state: GameState, userAnswer: number): GameState {
  if (!state.mathProblem) return state;

  const isCorrect = userAnswer === state.mathProblem.answer;

  if (isCorrect) {
    const newSpeed = Math.max(MIN_SPEED, state.speed - SPEED_DECREASE);
    return {
      ...state,
      score: state.score + POINTS_PER_ANSWER,
      speed: newSpeed,
      isPaused: false,
      mathProblem: null,
      apple: generateApple(state.snake),
    };
  }

  const newLives = state.lives - 1;

  if (newLives <= 0) {
    return {
      ...state,
      lives: 0,
      isGameOver: true,
      isPaused: true,
      mathProblem: null,
    };
  }

  return {
    ...state,
    lives: newLives,
    isPaused: false,
    mathProblem: null,
    apple: generateApple(state.snake),
  };
}

export function updateDirection(state: GameState, direction: Direction): GameState {
  const newDir = directionToVector(direction);

  if (!isValidDirection(state.direction, newDir)) {
    return state;
  }

  return {
    ...state,
    nextDirection: newDir,
  };
}

export function tick(state: GameState): GameState {
  if (state.isPaused || state.isGameOver) {
    return state;
  }

  return {
    ...moveSnake({ ...state, direction: state.nextDirection }),
    direction: state.nextDirection,
  };
}

export function restartGame(): GameState {
  return createInitialState();
}