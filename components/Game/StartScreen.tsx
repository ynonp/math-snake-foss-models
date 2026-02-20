'use client';

type StartScreenProps = {
  onStart: () => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="rounded-xl bg-white p-8 text-center shadow-2xl">
        <h1 className="mb-4 text-5xl font-bold text-green-600">🐍 Math Snake</h1>
        <div className="mb-6 text-left text-gray-600">
          <p className="mb-2 font-semibold">How to play:</p>
          <ul className="ml-4 list-disc space-y-1">
            <li>Use Arrow keys or WASD to move</li>
            <li>Eat apples to grow and score</li>
            <li>Solve multiplication problems when eating apples</li>
            <li>Wrong answer = lose 1 life</li>
            <li>Game over when no lives left or hit wall/self</li>
          </ul>
        </div>
        <button
          onClick={onStart}
          className="rounded-lg bg-green-500 px-8 py-4 text-xl font-bold text-white transition-colors hover:bg-green-600"
        >
          Start Game
        </button>
        <p className="mt-4 text-sm text-gray-400">Press any arrow key to start</p>
      </div>
    </div>
  );
}