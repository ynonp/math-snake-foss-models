"use client";

interface ScoreBoardProps {
  score: number;
  level: number;
  lives: number;
}

export function ScoreBoard({ score, level, lives }: ScoreBoardProps) {
  return (
    <div className="flex w-full items-center justify-between px-1 py-2 text-zinc-50 font-mono text-sm">
      <div className="flex gap-4">
        <span>Score: {score}</span>
        <span>Level: {level}</span>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: lives }).map((_, i) => (
          <span key={i} className="text-red-500">
            &#9829;
          </span>
        ))}
      </div>
    </div>
  );
}
