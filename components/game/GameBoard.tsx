'use client'

import type { Position, GameStatus } from '@/types/game'
import { GRID_SIZE, CELL_SIZE } from '@/lib/game-utils'

interface GameBoardProps {
  snake: Position[]
  apple: Position
  status: GameStatus
}

export default function GameBoard({ snake, apple, status }: GameBoardProps) {
  const snakeSet = new Set(snake.slice(1).map(p => `${p.x},${p.y}`))
  const head = snake[0]
  const isOverlay = status === 'CHALLENGE' || status === 'IDLE' || status === 'GAME_OVER'

  return (
    <div
      className={`relative border border-zinc-700 rounded-sm ${isOverlay ? 'opacity-40 blur-sm' : ''}`}
      style={{
        width: GRID_SIZE * CELL_SIZE,
        height: GRID_SIZE * CELL_SIZE,
        display: 'grid',
        gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
        gridTemplateRows: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
        backgroundColor: '#18181b',
      }}
      data-testid="game-board"
    >
      {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
        const x = i % GRID_SIZE
        const y = Math.floor(i / GRID_SIZE)
        const isHead = head.x === x && head.y === y
        const isBody = snakeSet.has(`${x},${y}`)
        const isApple = apple.x === x && apple.y === y

        return (
          <div
            key={i}
            className={`border border-zinc-800/30 ${
              isHead
                ? 'bg-green-300 rounded-sm'
                : isBody
                ? 'bg-green-500 rounded-sm'
                : isApple
                ? 'bg-red-500 rounded-full animate-pulse'
                : ''
            }`}
            data-snake={isHead || isBody ? 'true' : undefined}
            data-apple={isApple ? 'true' : undefined}
          />
        )
      })}
    </div>
  )
}
