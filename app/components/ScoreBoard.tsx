'use client';

interface ScoreBoardProps {
  score: number;
  lives: number;
  speed: number;
}

export default function ScoreBoard({ score, lives, speed }: ScoreBoardProps) {
  const level = Math.floor((150 - speed) / 5) + 1;

  return (
    <div className="flex justify-between items-center p-4 bg-gray-800 rounded-lg mb-4">
      <div className="text-white">
        <span className="text-gray-400">Score:</span>{' '}
        <span className="font-bold text-yellow-400">{score}</span>
      </div>
      <div className="text-white">
        <span className="text-gray-400">Lives:</span>{' '}
        <span className="font-bold text-red-400">
          {'♥'.repeat(lives)}
        </span>
      </div>
      <div className="text-white">
        <span className="text-gray-400">Level:</span>{' '}
        <span className="font-bold text-green-400">{level}</span>
      </div>
    </div>
  );
}