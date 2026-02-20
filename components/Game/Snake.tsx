'use client';

import { Position, CELL_SIZE } from '@/types/game';

type SnakeProps = {
  segments: Position[];
};

export function Snake({ segments }: SnakeProps) {
  return (
    <>
      {segments.map((segment, index) => (
        <div
          key={`${segment.x}-${segment.y}-${index}`}
          className={`absolute rounded-sm ${
            index === 0 ? 'bg-green-600' : 'bg-green-500'
          }`}
          style={{
            left: segment.x * CELL_SIZE,
            top: segment.y * CELL_SIZE,
            width: CELL_SIZE - 1,
            height: CELL_SIZE - 1,
          }}
        >
          {index === 0 && (
            <div className="flex h-full w-full items-center justify-center">
              <div className="flex gap-1">
                <div className="h-1.5 w-1.5 rounded-full bg-black" />
                <div className="h-1.5 w-1.5 rounded-full bg-black" />
              </div>
            </div>
          )}
        </div>
      ))}
    </>
  );
}