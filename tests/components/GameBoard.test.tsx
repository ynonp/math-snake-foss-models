import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import GameBoard from '@/components/game/GameBoard'

const snake = [
  { x: 5, y: 5 },
  { x: 4, y: 5 },
  { x: 3, y: 5 },
]
const apple = { x: 10, y: 10 }

describe('GameBoard', () => {
  it('renders the correct number of snake cells', () => {
    render(<GameBoard snake={snake} apple={apple} status="PLAYING" />)
    const snakeCells = screen.getAllByRole('generic').filter(el =>
      el.dataset.snake === 'true'
    )
    expect(snakeCells).toHaveLength(snake.length)
  })

  it('renders the apple cell', () => {
    render(<GameBoard snake={snake} apple={apple} status="PLAYING" />)
    const appleCells = screen.getAllByRole('generic').filter(el =>
      el.dataset.apple === 'true'
    )
    expect(appleCells).toHaveLength(1)
  })

  it('applies blur class when status is CHALLENGE', () => {
    render(<GameBoard snake={snake} apple={apple} status="CHALLENGE" />)
    const board = screen.getByTestId('game-board')
    expect(board.className).toContain('blur-sm')
  })

  it('does not apply blur class when status is PLAYING', () => {
    render(<GameBoard snake={snake} apple={apple} status="PLAYING" />)
    const board = screen.getByTestId('game-board')
    expect(board.className).not.toContain('blur-sm')
  })
})
