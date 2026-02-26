'use client'

interface ScoreDisplayProps {
  score: number
  highScore: number
}

export default function ScoreDisplay({ score, highScore }: ScoreDisplayProps) {
  return (
    <div className="flex w-full justify-between px-4 py-2 bg-zinc-800 rounded-lg mb-4">
      <div className="text-white">
        <span className="text-zinc-400 text-sm">Score </span>
        <span className="text-xl font-bold text-green-400">{score}</span>
      </div>
      <div className="text-white">
        <span className="text-zinc-400 text-sm">Best </span>
        <span className="text-xl font-bold text-yellow-400">{highScore}</span>
      </div>
    </div>
  )
}
