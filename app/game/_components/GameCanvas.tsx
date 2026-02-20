'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Direction, Position, MathProblem } from '../../_lib/gameTypes';
import {
  getInitialSnake,
  getInitialDirection,
  moveSnake,
  checkWallCollision,
  checkSelfCollision,
  checkAppleCollision,
  shrinkSnake,
  growSnake,
  generateApple,
  isOppositeDirection,
} from '../../_lib/snakeEngine';
import { generateMathProblem } from '../../_lib/mathGenerator';
import {
  GRID_SIZE,
  INITIAL_SPEED,
  MIN_SPEED,
  SPEED_DECREMENT,
  SCORE_PER_APPLE,
  INITIAL_LIVES,
  COLORS,
} from '../../_lib/gameConstants';
import { useGameLoop } from '../../_hooks/useGameLoop';

export function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [answer, setAnswer] = useState('');

  const [gameState, setGameState] = useState<GameState>({
    snake: getInitialSnake(),
    direction: getInitialDirection(),
    apple: generateApple(getInitialSnake()),
    score: 0,
    lives: INITIAL_LIVES,
    status: 'START',
    speed: INITIAL_SPEED,
    currentMathProblem: null,
  });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 20, 0);
      ctx.lineTo(i * 20, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * 20);
      ctx.lineTo(canvas.width, i * 20);
      ctx.stroke();
    }

    // Draw apple
    ctx.fillStyle = COLORS.apple;
    ctx.strokeStyle = COLORS.appleBorder;
    ctx.lineWidth = 2;
    ctx.fillRect(gameState.apple.x * 20 + 2, gameState.apple.y * 20 + 2, 16, 16);
    ctx.strokeRect(gameState.apple.x * 20 + 2, gameState.apple.y * 20 + 2, 16, 16);

    // Draw snake
    gameState.snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? COLORS.snake : COLORS.snakeBorder;
      ctx.strokeStyle = COLORS.snakeBorder;
      ctx.lineWidth = 2;
      ctx.fillRect(segment.x * 20 + 2, segment.y * 20 + 2, 16, 16);
      ctx.strokeRect(segment.x * 20 + 2, segment.y * 20 + 2, 16, 16);
    });
  }, [gameState]);

  const handleDirectionChange = useCallback(
    (newDirection: Direction) => {
      if (isOppositeDirection(gameState.direction, newDirection)) return;
      setGameState((prev) => ({ ...prev, direction: newDirection }));
    },
    [gameState.direction]
  );

  const gameTick = useCallback(() => {
    setGameState((prev) => {
      if (prev.status !== 'PLAYING') return prev;

      const newSnake = moveSnake(prev.snake, prev.direction);
      const head = newSnake[0];

      if (checkWallCollision(head) || checkSelfCollision(newSnake)) {
        return { ...prev, status: 'GAME_OVER' };
      }

      if (checkAppleCollision(newSnake, prev.apple)) {
        const problem = generateMathProblem();
        return {
          ...prev,
          snake: newSnake,
          status: 'MATH_CHALLENGE',
          currentMathProblem: problem,
        };
      }

      return { ...prev, snake: shrinkSnake(newSnake) };
    });
  }, [gameState.direction]);

  useGameLoop(gameTick, gameState.speed, gameState.status === 'PLAYING');

  useEffect(() => {
    draw();
  }, [draw]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (gameState.status === 'MATH_CHALLENGE') return;

      const keyMap: Record<string, Direction> = {
        ArrowUp: 'UP',
        ArrowDown: 'DOWN',
        ArrowLeft: 'LEFT',
        ArrowRight: 'RIGHT',
        w: 'UP',
        W: 'UP',
        s: 'DOWN',
        S: 'DOWN',
        a: 'LEFT',
        A: 'LEFT',
        d: 'RIGHT',
        D: 'RIGHT',
      };

      if (keyMap[e.key]) {
        e.preventDefault();
        handleDirectionChange(keyMap[e.key]);
      }

      if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setGameState((prev) => ({
          ...prev,
          status: prev.status === 'PLAYING' ? 'PAUSED' : 'PLAYING',
        }));
      }

      if ((e.key === 'Enter' || e.key === ' ') && gameState.status === 'START') {
        e.preventDefault();
        setGameState((prev) => ({ ...prev, status: 'PLAYING' }));
      }

      if (e.key === 'Enter' && gameState.status === 'GAME_OVER') {
        e.preventDefault();
        setGameState({
          snake: getInitialSnake(),
          direction: getInitialDirection(),
          apple: generateApple(getInitialSnake()),
          score: 0,
          lives: INITIAL_LIVES,
          status: 'PLAYING',
          speed: INITIAL_SPEED,
          currentMathProblem: null,
        });
      }
    },
    [gameState.status, handleDirectionChange]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleMathSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userAnswer = parseInt(answer, 10);
    const correct = userAnswer === gameState.currentMathProblem?.answer;

    if (correct) {
      setGameState((prev) => ({
        ...prev,
        snake: growSnake(prev.snake),
        apple: generateApple(prev.snake),
        score: prev.score + SCORE_PER_APPLE,
        speed: Math.max(MIN_SPEED, prev.speed - SPEED_DECREMENT),
        status: 'PLAYING',
        currentMathProblem: null,
      }));
    } else {
      const newLives = gameState.lives - 1;
      if (newLives <= 0) {
        setGameState((prev) => ({ ...prev, status: 'GAME_OVER', lives: 0 }));
      } else {
        setGameState((prev) => ({
          ...prev,
          snake: shrinkSnake(prev.snake),
          apple: generateApple(prev.snake),
          status: 'PLAYING',
          currentMathProblem: null,
          lives: newLives,
        }));
      }
    }
    setAnswer('');
  };

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="border-4 border-green-400 rounded shadow-[0_0_20px_rgba(0,255,0,0.3)]"
      />

      {gameState.status === 'MATH_CHALLENGE' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded">
          <form onSubmit={handleMathSubmit} className="text-center p-6 bg-gray-900 border-4 border-pink-500 rounded shadow-[0_0_30px_rgba(255,0,110,0.5)]">
            <h2 className="text-2xl mb-4 text-white font-mono">
              {gameState.currentMathProblem?.num1} × {gameState.currentMathProblem?.num2} = ?
            </h2>
            <input
              ref={inputRef}
              type="number"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-24 text-center text-2xl p-2 bg-gray-800 border-2 border-pink-500 text-white rounded focus:outline-none focus:border-pink-400 font-mono"
              autoFocus
              min="0"
              max="100"
            />
            <button
              type="submit"
              className="ml-2 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 font-mono transition-colors"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      {gameState.status === 'START' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded">
          <div className="text-center">
            <h2 className="text-3xl mb-4 text-green-400 font-mono">MATH SNAKE</h2>
            <p className="text-white mb-4 font-mono">Press ENTER or SPACE to start</p>
            <p className="text-gray-400 text-sm font-mono">Use ARROWS or WASD to move</p>
            <p className="text-gray-400 text-sm font-mono">Press P to pause</p>
          </div>
        </div>
      )}

      {gameState.status === 'PAUSED' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded">
          <h2 className="text-3xl text-yellow-400 font-mono">PAUSED</h2>
        </div>
      )}

      {gameState.status === 'GAME_OVER' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/90 rounded">
          <div className="text-center">
            <h2 className="text-3xl mb-4 text-red-500 font-mono">GAME OVER</h2>
            <p className="text-white mb-4 font-mono">Score: {gameState.score}</p>
            <p className="text-gray-400 font-mono">Press ENTER to restart</p>
          </div>
        </div>
      )}

      <div className="absolute top-2 left-2 flex items-center gap-4">
        <div className="text-green-400 font-mono text-xl">Score: {gameState.score}</div>
        <div className="text-red-400 font-mono text-xl">Lives: {'❤️'.repeat(gameState.lives)}</div>
      </div>
    </div>
  );
}
