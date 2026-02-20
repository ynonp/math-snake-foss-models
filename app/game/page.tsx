'use client';

import { GameCanvas } from './_components/GameCanvas';

export default function GamePage() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <GameCanvas />
    </div>
  );
}
