'use client';

type GameOverProps = {
  score: number;
  onRestart: () => void;
};

export function GameOver({ score, onRestart }: GameOverProps) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="rounded-xl bg-white p-8 text-center shadow-2xl">
        <h2 className="mb-2 text-4xl font-bold text-red-600">Game Over</h2>
        <p className="mb-6 text-xl text-gray-600">
          Final Score: <span className="font-bold text-gray-900">{score}</span>
        </p>
        <button
          onClick={onRestart}
          className="rounded-lg bg-green-500 px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-green-600"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}