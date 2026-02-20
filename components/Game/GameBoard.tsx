'use client';

import { useGame } from '@/hooks/useGame';
import { Snake } from './Snake';
import { Apple } from './Apple';
import { MathModal } from './MathModal';
import { Lives } from './Lives';
import { GameOver } from './GameOver';
import { StartScreen } from './StartScreen';
import { GRID_SIZE, CELL_SIZE } from '@/types/game';

export function GameBoard() {
  const {
    snake,
    apple,
    score,
    lives,
    gameState,
    currentProblem,
    startGame,
    resetGame,
    handleCorrectAnswer,
    handleWrongAnswer,
  } = useGame();

  const boardSize = GRID_SIZE * CELL_SIZE;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full items-center justify-between px-4">
        <div className="text-xl font-bold text-gray-700">
          Score: <span className="text-green-600">{score}</span>
        </div>
        <Lives count={lives} />
      </div>

      <div
        className="relative rounded-lg border-4 border-gray-800 bg-gray-900"
        style={{ width: boardSize, height: boardSize }}
      >
        <Snake segments={snake} />
        <Apple position={apple} />

        {gameState === 'IDLE' && <StartScreen onStart={startGame} />}

        {gameState === 'PAUSED' && currentProblem && (
          <MathModal
            problem={currentProblem}
            onCorrect={handleCorrectAnswer}
            onWrong={handleWrongAnswer}
          />
        )}

        {gameState === 'GAME_OVER' && <GameOver score={score} onRestart={resetGame} />}
      </div>

      <div className="text-center text-sm text-gray-500">
        <p>Arrow keys or WASD to move</p>
      </div>
    </div>
  );
}