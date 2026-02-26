'use client'

import { useSnakeGame } from '@/hooks/useSnakeGame'
import GameBoard from './GameBoard'
import ScoreDisplay from './ScoreDisplay'
import MathChallenge from './MathChallenge'
import GameOver from './GameOver'

interface SnakeGameProps {
  initialHighScore: number
}

export default function SnakeGame({ initialHighScore }: SnakeGameProps) {
  const { state, onCorrectAnswer, onGameOver, restart } = useSnakeGame(initialHighScore)
  const { snake, apple, status, score, highScore, challenge } = state

  return (
    <div className="flex flex-col items-center">
      <ScoreDisplay score={score} highScore={highScore} />
      <div className="relative">
        <GameBoard snake={snake} apple={apple} status={status} />

        {status === 'IDLE' && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="bg-zinc-800 rounded-xl p-8 shadow-2xl border border-zinc-700 text-center">
              <h1 className="text-white text-3xl font-bold mb-2">Math Snake</h1>
              <p className="text-zinc-400 mb-6">Eat apples, solve math!</p>
              <p className="text-green-400 text-lg font-medium">Press Enter to start</p>
              <p className="text-zinc-500 text-sm mt-4">Arrow keys or WASD to move</p>
            </div>
          </div>
        )}

        {status === 'CHALLENGE' && challenge && (
          <MathChallenge
            challenge={challenge}
            onCorrect={onCorrectAnswer}
            onGameOver={onGameOver}
          />
        )}

        {status === 'GAME_OVER' && (
          <GameOver score={score} highScore={highScore} onRestart={restart} />
        )}
      </div>
    </div>
  )
}
