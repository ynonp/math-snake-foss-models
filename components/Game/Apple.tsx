'use client';

import { Position, CELL_SIZE } from '@/types/game';

type AppleProps = {
  position: Position;
};

export function Apple({ position }: AppleProps) {
  return (
    <div
      className="absolute flex items-center justify-center"
      style={{
        left: position.x * CELL_SIZE,
        top: position.y * CELL_SIZE,
        width: CELL_SIZE,
        height: CELL_SIZE,
      }}
    >
      <div className="h-4 w-4 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
    </div>
  );
}