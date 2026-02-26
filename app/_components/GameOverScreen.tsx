"use client";

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

export function GameOverScreen({ score, onRestart }: GameOverScreenProps) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/70 backdrop-blur-sm rounded">
      <h2 className="text-3xl font-bold text-red-400">Game Over</h2>
      <p className="text-zinc-300 text-lg">
        Final Score: <span className="font-bold text-zinc-50">{score}</span>
      </p>
      <button
        onClick={onRestart}
        className="rounded bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-500 transition-colors"
      >
        Play Again
      </button>
    </div>
  );
}
