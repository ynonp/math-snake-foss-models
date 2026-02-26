'use client'

interface GameOverProps {
  score: number
  highScore: number
  onRestart: () => void
}

export default function GameOver({ score, highScore, onRestart }: GameOverProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-10">
      <div className="bg-zinc-800 rounded-xl p-8 shadow-2xl border border-zinc-700 text-center min-w-64">
        <h2 className="text-red-400 text-2xl font-bold mb-4">Game Over</h2>
        <div className="mb-2">
          <span className="text-zinc-400 text-sm">Score </span>
          <span className="text-white text-2xl font-bold">{score}</span>
        </div>
        {score >= highScore && score > 0 && (
          <p className="text-yellow-400 text-sm mb-2">New High Score!</p>
        )}
        <div className="mb-6">
          <span className="text-zinc-400 text-sm">Best </span>
          <span className="text-yellow-400 text-2xl font-bold">{highScore}</span>
        </div>
        <button
          onClick={onRestart}
          className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-colors"
        >
          Play Again
        </button>
      </div>
    </div>
  )
}
