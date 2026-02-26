import { GameShell } from "./_components/GameShell";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950">
      <h1 className="mb-4 text-4xl font-bold text-green-400 font-mono">
        Math Snake
      </h1>
      <GameShell />
    </div>
  );
}
