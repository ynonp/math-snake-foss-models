'use client';

import { useState, useEffect, useCallback } from 'react';
import GameBoard from './GameBoard';
import ScoreBoard from './ScoreBoard';
import MathModal from './MathModal';
import GameOver from './GameOver';
import {
  createInitialState,
  tick,
  updateDirection,
  submitAnswer,
  restartGame,
} from '../lib/gameLogic';
import { GameState, Direction } from '../lib/types';

export default function Game() {
  const [gameState, setGameState] = useState<GameState>(createInitialState);

  const handleTick = useCallback(() => {
    setGameState(prev => tick(prev));
  }, []);

  useEffect(() => {
    if (gameState.isPaused || gameState.isGameOver) {
      return;
    }

    const interval = setInterval(handleTick, gameState.speed);
    return () => clearInterval(interval);
  }, [gameState.isPaused, gameState.isGameOver, gameState.speed, handleTick]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState.isPaused || gameState.isGameOver) return;

      let direction: Direction | null = null;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          direction = 'UP';
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          direction = 'DOWN';
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          direction = 'LEFT';
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          direction = 'RIGHT';
          break;
      }

      if (direction) {
        e.preventDefault();
        setGameState(prev => updateDirection(prev, direction!));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.isPaused, gameState.isGameOver]);

  const handleAnswerSubmit = (answer: number) => {
    setGameState(prev => submitAnswer(prev, answer));
  };

  const handleRestart = () => {
    setGameState(restartGame());
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-950 py-8">
      <h1 className="text-4xl font-bold text-green-400 mb-6">Math Snake</h1>
      
      <ScoreBoard
        score={gameState.score}
        lives={gameState.lives}
        speed={gameState.speed}
      />

      <div className="relative">
        <GameBoard
          snake={gameState.snake}
          apple={gameState.apple}
        />
        
        {gameState.mathProblem && (
          <MathModal
            problem={gameState.mathProblem}
            onSubmit={handleAnswerSubmit}
          />
        )}
        
        {gameState.isGameOver && (
          <GameOver
            score={gameState.score}
            onRestart={handleRestart}
          />
        )}
      </div>

      <div className="mt-6 text-gray-400 text-center">
        <p>Use arrow keys or WASD to move</p>
        <p className="text-sm mt-2">Eat apples to grow • Solve math problems to earn points</p>
      </div>
    </div>
  );
}