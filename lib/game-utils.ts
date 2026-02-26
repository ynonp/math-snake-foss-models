import type { Direction, GameState, Position } from '@/types/game'
import { generateChallenge } from './math-utils'

export const GRID_SIZE = 20
export const CELL_SIZE = 24

export function initGameState(highScore: number): GameState {
  const snake: Position[] = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ]
  return {
    snake,
    apple: placeApple(snake),
    direction: 'RIGHT',
    pendingDirection: 'RIGHT',
    score: 0,
    highScore,
    status: 'IDLE',
    challenge: null,
  }
}

export function moveSnake(snake: Position[], dir: Direction): Position[] {
  const head = snake[0]
  let newHead: Position

  switch (dir) {
    case 'UP':
      newHead = { x: head.x, y: head.y - 1 }
      break
    case 'DOWN':
      newHead = { x: head.x, y: head.y + 1 }
      break
    case 'LEFT':
      newHead = { x: head.x - 1, y: head.y }
      break
    case 'RIGHT':
      newHead = { x: head.x + 1, y: head.y }
      break
  }

  return [newHead, ...snake.slice(0, -1)]
}

export function growSnake(snake: Position[], dir: Direction): Position[] {
  const head = snake[0]
  let newHead: Position

  switch (dir) {
    case 'UP':
      newHead = { x: head.x, y: head.y - 1 }
      break
    case 'DOWN':
      newHead = { x: head.x, y: head.y + 1 }
      break
    case 'LEFT':
      newHead = { x: head.x - 1, y: head.y }
      break
    case 'RIGHT':
      newHead = { x: head.x + 1, y: head.y }
      break
  }

  return [newHead, ...snake]
}

export function checkSelfCollision(snake: Position[]): boolean {
  const head = snake[0]
  return snake.slice(1).some(seg => seg.x === head.x && seg.y === head.y)
}

export function checkWallCollision(pos: Position): boolean {
  return pos.x < 0 || pos.x >= GRID_SIZE || pos.y < 0 || pos.y >= GRID_SIZE
}

export function placeApple(snake: Position[]): Position {
  const snakeSet = new Set(snake.map(p => `${p.x},${p.y}`))
  let pos: Position
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (snakeSet.has(`${pos.x},${pos.y}`))
  return pos
}

export function isOppositeDirection(a: Direction, b: Direction): boolean {
  return (
    (a === 'UP' && b === 'DOWN') ||
    (a === 'DOWN' && b === 'UP') ||
    (a === 'LEFT' && b === 'RIGHT') ||
    (a === 'RIGHT' && b === 'LEFT')
  )
}
