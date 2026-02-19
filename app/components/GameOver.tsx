'use client';

interface GameOverProps {
  score: number;
  onRestart: () => void;
}

export default function GameOver({ score, onRestart }: GameOverProps) {
  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-10">
      <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border-2 border-red-500 text-center">
        <h2 className="text-4xl font-bold text-red-500 mb-4">Game Over</h2>
        <div className="text-2xl text-white mb-6">
          Final Score: <span className="text-yellow-400 font-bold">{score}</span>
        </div>
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-green-500 hover:bg-green-400 text-white font-bold rounded-lg transition-colors text-xl"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}