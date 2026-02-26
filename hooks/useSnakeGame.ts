'use client'

import { useReducer, useEffect, useCallback, useRef } from 'react'
import type { Direction, GameState } from '@/types/game'
import {
  initGameState,
  moveSnake,
  growSnake,
  checkSelfCollision,
  checkWallCollision,
  placeApple,
  isOppositeDirection,
} from '@/lib/game-utils'
import { generateChallenge, validateAnswer } from '@/lib/math-utils'
import { saveHighScore } from '@/app/actions/scores'

type Action =
  | { type: 'START' }
  | { type: 'TICK' }
  | { type: 'CHANGE_DIRECTION'; direction: Direction }
  | { type: 'CORRECT_ANSWER' }
  | { type: 'GAME_OVER' }
  | { type: 'RESTART' }

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START':
      if (state.status !== 'IDLE') return state
      return { ...state, status: 'PLAYING' }

    case 'TICK': {
      if (state.status !== 'PLAYING') return state

      const dir = state.pendingDirection
      const newSnake = moveSnake(state.snake, dir)
      const head = newSnake[0]

      if (checkWallCollision(head) || checkSelfCollision(newSnake)) {
        return {
          ...state,
          status: 'GAME_OVER',
          highScore: Math.max(state.score, state.highScore),
        }
      }

      if (head.x === state.apple.x && head.y === state.apple.y) {
        return {
          ...state,
          snake: newSnake,
          direction: dir,
          status: 'CHALLENGE',
          challenge: generateChallenge(),
        }
      }

      return {
        ...state,
        snake: newSnake,
        direction: dir,
      }
    }

    case 'CHANGE_DIRECTION': {
      if (state.status !== 'PLAYING') return state
      if (isOppositeDirection(state.direction, action.direction)) return state
      return { ...state, pendingDirection: action.direction }
    }

    case 'CORRECT_ANSWER': {
      if (state.status !== 'CHALLENGE' || !state.challenge) return state
      const grownSnake = growSnake(state.snake, state.direction)
      const newApple = placeApple(grownSnake)
      const newScore = state.score + 1
      const newHighScore = Math.max(newScore, state.highScore)
      return {
        ...state,
        snake: grownSnake,
        apple: newApple,
        score: newScore,
        highScore: newHighScore,
        status: 'PLAYING',
        challenge: null,
      }
    }

    case 'GAME_OVER': {
      return {
        ...state,
        status: 'GAME_OVER',
        challenge: null,
        highScore: Math.max(state.score, state.highScore),
      }
    }

    case 'RESTART': {
      return initGameState(state.highScore)
    }

    default:
      return state
  }
}

export function useSnakeGame(initialHighScore: number) {
  const [state, dispatch] = useReducer(reducer, undefined, () =>
    initGameState(initialHighScore)
  )

  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'TICK' })
    }, 150)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (state.status === 'GAME_OVER' && state.score > 0) {
      saveHighScore(state.score)
    }
  }, [state.status, state.score])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const current = stateRef.current

    if (e.key === 'Enter' && current.status === 'IDLE') {
      dispatch({ type: 'START' })
      return
    }

    const dirMap: Record<string, Direction> = {
      ArrowUp: 'UP',
      ArrowDown: 'DOWN',
      ArrowLeft: 'LEFT',
      ArrowRight: 'RIGHT',
      w: 'UP',
      s: 'DOWN',
      a: 'LEFT',
      d: 'RIGHT',
      W: 'UP',
      S: 'DOWN',
      A: 'LEFT',
      D: 'RIGHT',
    }

    if (dirMap[e.key]) {
      e.preventDefault()
      dispatch({ type: 'CHANGE_DIRECTION', direction: dirMap[e.key] })
    }
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const onCorrectAnswer = useCallback(() => {
    dispatch({ type: 'CORRECT_ANSWER' })
  }, [])

  const onGameOver = useCallback(() => {
    dispatch({ type: 'GAME_OVER' })
  }, [])

  const restart = useCallback(() => {
    dispatch({ type: 'RESTART' })
  }, [])

  return { state, onCorrectAnswer, onGameOver, restart }
}
