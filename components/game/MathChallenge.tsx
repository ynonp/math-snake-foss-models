'use client'

import { useState, useEffect, useRef } from 'react'
import type { MathChallenge as MathChallengeType } from '@/types/game'
import { validateAnswer } from '@/lib/math-utils'

interface MathChallengeProps {
  challenge: MathChallengeType
  onCorrect: () => void
  onGameOver: () => void
}

export default function MathChallenge({ challenge, onCorrect, onGameOver }: MathChallengeProps) {
  const [input, setInput] = useState('')
  const [wrongCount, setWrongCount] = useState(0)
  const [showError, setShowError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setInput('')
    setWrongCount(0)
    setShowError(false)
    inputRef.current?.focus()
  }, [challenge])

  const handleSubmit = () => {
    if (validateAnswer(challenge, input)) {
      onCorrect()
    } else {
      const newWrongCount = wrongCount + 1
      setWrongCount(newWrongCount)
      setShowError(true)
      setInput('')
      if (newWrongCount >= 3) {
        onGameOver()
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center z-10">
      <div className="bg-zinc-800 rounded-xl p-8 shadow-2xl border border-zinc-700 min-w-64 text-center">
        <h2 className="text-zinc-400 text-sm font-medium mb-2 uppercase tracking-wide">
          Math Challenge
        </h2>
        <p className="text-white text-3xl font-bold mb-6">
          {challenge.num1} × {challenge.num2} = ?
        </p>
        <input
          ref={inputRef}
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-zinc-700 text-white text-center text-xl font-bold rounded-lg px-4 py-3 mb-4 border border-zinc-600 focus:outline-none focus:border-green-500"
          placeholder="Answer"
          data-testid="math-input"
        />
        {showError && (
          <p className="text-red-400 text-sm mb-3" data-testid="error-message">
            Wrong! Try again ({3 - wrongCount} attempts left)
          </p>
        )}
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-colors"
        >
          Submit
        </button>
      </div>
    </div>
  )
}
