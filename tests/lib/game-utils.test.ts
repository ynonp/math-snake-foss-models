import { describe, it, expect } from 'vitest'
import {
  moveSnake,
  checkSelfCollision,
  checkWallCollision,
  placeApple,
  GRID_SIZE,
} from '@/lib/game-utils'
import type { Position } from '@/types/game'

describe('moveSnake', () => {
  const snake: Position[] = [
    { x: 5, y: 5 },
    { x: 4, y: 5 },
    { x: 3, y: 5 },
  ]

  it('moves head UP', () => {
    const result = moveSnake(snake, 'UP')
    expect(result[0]).toEqual({ x: 5, y: 4 })
  })

  it('moves head DOWN', () => {
    const result = moveSnake(snake, 'DOWN')
    expect(result[0]).toEqual({ x: 5, y: 6 })
  })

  it('moves head LEFT', () => {
    const result = moveSnake(snake, 'LEFT')
    expect(result[0]).toEqual({ x: 4, y: 5 })
  })

  it('moves head RIGHT', () => {
    const result = moveSnake(snake, 'RIGHT')
    expect(result[0]).toEqual({ x: 6, y: 5 })
  })

  it('drops the tail (no growth)', () => {
    const result = moveSnake(snake, 'RIGHT')
    expect(result).toHaveLength(snake.length)
    expect(result[result.length - 1]).toEqual({ x: 4, y: 5 })
  })

  it('keeps old body positions (except tail)', () => {
    const result = moveSnake(snake, 'UP')
    expect(result[1]).toEqual(snake[0])
    expect(result[2]).toEqual(snake[1])
  })
})

describe('checkSelfCollision', () => {
  it('returns false when no collision', () => {
    const snake: Position[] = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ]
    expect(checkSelfCollision(snake)).toBe(false)
  })

  it('returns true when head overlaps body', () => {
    const snake: Position[] = [
      { x: 4, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ]
    expect(checkSelfCollision(snake)).toBe(true)
  })
})

describe('checkWallCollision', () => {
  it('returns false for valid positions', () => {
    expect(checkWallCollision({ x: 0, y: 0 })).toBe(false)
    expect(checkWallCollision({ x: 10, y: 10 })).toBe(false)
    expect(checkWallCollision({ x: GRID_SIZE - 1, y: GRID_SIZE - 1 })).toBe(false)
  })

  it('returns true for out-of-bounds positions', () => {
    expect(checkWallCollision({ x: -1, y: 5 })).toBe(true)
    expect(checkWallCollision({ x: GRID_SIZE, y: 5 })).toBe(true)
    expect(checkWallCollision({ x: 5, y: -1 })).toBe(true)
    expect(checkWallCollision({ x: 5, y: GRID_SIZE })).toBe(true)
  })
})

describe('placeApple', () => {
  it('never places on a snake cell', () => {
    const snake: Position[] = Array.from({ length: 15 }, (_, i) => ({ x: i, y: 0 }))
    for (let i = 0; i < 50; i++) {
      const apple = placeApple(snake)
      const onSnake = snake.some(p => p.x === apple.x && p.y === apple.y)
      expect(onSnake).toBe(false)
    }
  })

  it('places apple within grid bounds', () => {
    const snake: Position[] = [{ x: 5, y: 5 }]
    for (let i = 0; i < 50; i++) {
      const apple = placeApple(snake)
      expect(apple.x).toBeGreaterThanOrEqual(0)
      expect(apple.x).toBeLessThan(GRID_SIZE)
      expect(apple.y).toBeGreaterThanOrEqual(0)
      expect(apple.y).toBeLessThan(GRID_SIZE)
    }
  })
})
