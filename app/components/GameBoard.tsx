'use client';

import { Position, GRID_SIZE } from '../lib/types';

interface GameBoardProps {
  snake: Position[];
  apple: Position;
}

const CELL_SIZE = 20;

export default function GameBoard({ snake, apple }: GameBoardProps) {
  const cells = [];

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const isSnakeHead = snake[0]?.x === x && snake[0]?.y === y;
      const isSnakeBody = snake.slice(1).some(seg => seg.x === x && seg.y === y);
      const isApple = apple.x === x && apple.y === y;

      let cellClass = 'w-5 h-5 border ';
      
      if (isSnakeHead) {
        cellClass += 'bg-lime-400 rounded-sm';
      } else if (isSnakeBody) {
        cellClass += 'bg-lime-600';
      } else if (isApple) {
        cellClass += 'bg-rose-500 rounded-full';
      } else {
        cellClass += 'bg-gray-800 border-gray-700';
      }

      cells.push(
        <div
          key={`${x}-${y}`}
          className={cellClass}
          style={{ width: CELL_SIZE, height: CELL_SIZE }}
        />
      );
    }
  }

  return (
    <div 
      className="grid bg-gray-800 p-2 rounded-lg"
      style={{
        gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`,
        width: 'fit-content',
      }}
    >
      {cells}
    </div>
  );
}