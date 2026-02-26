import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MathChallenge from '@/components/game/MathChallenge'

const challenge = { num1: 3, num2: 4, answer: 12 }

describe('MathChallenge', () => {
  it('renders the math question', () => {
    render(
      <MathChallenge challenge={challenge} onCorrect={vi.fn()} onGameOver={vi.fn()} />
    )
    expect(screen.getByText('3 × 4 = ?')).toBeInTheDocument()
  })

  it('calls onCorrect when correct answer is submitted', async () => {
    const onCorrect = vi.fn()
    const user = userEvent.setup()
    render(
      <MathChallenge challenge={challenge} onCorrect={onCorrect} onGameOver={vi.fn()} />
    )
    await user.type(screen.getByTestId('math-input'), '12')
    await user.keyboard('{Enter}')
    expect(onCorrect).toHaveBeenCalledTimes(1)
  })

  it('shows error message on wrong answer', async () => {
    const user = userEvent.setup()
    render(
      <MathChallenge challenge={challenge} onCorrect={vi.fn()} onGameOver={vi.fn()} />
    )
    await user.type(screen.getByTestId('math-input'), '99')
    await user.keyboard('{Enter}')
    expect(screen.getByTestId('error-message')).toBeInTheDocument()
  })

  it('does not call onCorrect on wrong answer', async () => {
    const onCorrect = vi.fn()
    const user = userEvent.setup()
    render(
      <MathChallenge challenge={challenge} onCorrect={onCorrect} onGameOver={vi.fn()} />
    )
    await user.type(screen.getByTestId('math-input'), '99')
    await user.keyboard('{Enter}')
    expect(onCorrect).not.toHaveBeenCalled()
  })

  it('calls onGameOver after 3 wrong answers', async () => {
    const onGameOver = vi.fn()
    const user = userEvent.setup()
    render(
      <MathChallenge challenge={challenge} onCorrect={vi.fn()} onGameOver={onGameOver} />
    )

    for (let i = 0; i < 3; i++) {
      await user.clear(screen.getByTestId('math-input'))
      await user.type(screen.getByTestId('math-input'), '99')
      await user.keyboard('{Enter}')
    }

    expect(onGameOver).toHaveBeenCalledTimes(1)
  })

  it('calls onCorrect when submit button is clicked with correct answer', async () => {
    const onCorrect = vi.fn()
    const user = userEvent.setup()
    render(
      <MathChallenge challenge={challenge} onCorrect={onCorrect} onGameOver={vi.fn()} />
    )
    await user.type(screen.getByTestId('math-input'), '12')
    await user.click(screen.getByText('Submit'))
    expect(onCorrect).toHaveBeenCalledTimes(1)
  })
})
