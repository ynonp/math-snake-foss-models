'use client';

import { INITIAL_LIVES } from '@/types/game';

type LivesProps = {
  count: number;
};

export function Lives({ count }: LivesProps) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: INITIAL_LIVES }).map((_, i) => (
        <span
          key={i}
          className={`text-2xl ${i < count ? 'text-red-500' : 'text-gray-300'}`}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}