"use client";

export function StartScreen() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/70 backdrop-blur-sm rounded">
      <h2 className="text-3xl font-bold text-green-400">Math Snake</h2>
      <p className="text-zinc-400 text-sm">Eat apples, solve multiplications!</p>
      <p className="text-zinc-300 animate-pulse">Press SPACE to Start</p>
    </div>
  );
}
