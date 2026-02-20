'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import {
  Direction,
  Position,
  GameState,
  MathProblem,
  GAME_SPEED,
  INITIAL_LIVES,
} from '@/types/game';
import {
  moveSnake,
  checkWallCollision,
  checkSelfCollision,
  checkAppleCollision,
  generateApplePosition,
  isValidDirectionChange,
  getInitialSnake,
} from '@/lib/gameLogic';
import { generateProblem } from '@/lib/mathGenerator';

export function useGame() {
  const [snake, setSnake] = useState<Position[]>(getInitialSnake);
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [apple, setApple] = useState<Position>(() =>
    generateApplePosition(getInitialSnake())
  );
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [currentProblem, setCurrentProblem] = useState<MathProblem | null>(null);

  const directionRef = useRef(direction);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const resetGame = useCallback(() => {
    const initialSnake = getInitialSnake();
    setSnake(initialSnake);
    setDirection('RIGHT');
    directionRef.current = 'RIGHT';
    setApple(generateApplePosition(initialSnake));
    setScore(0);
    setLives(INITIAL_LIVES);
    setGameState('IDLE');
    setCurrentProblem(null);
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }
  }, []);

  const startGame = useCallback(() => {
    setGameState('PLAYING');
  }, []);

  const pauseGame = useCallback(() => {
    setGameState('PAUSED');
  }, []);

  const resumeGame = useCallback(() => {
    setGameState('PLAYING');
  }, []);

  const handleCorrectAnswer = useCallback(() => {
    setCurrentProblem(null);
    setGameState('PLAYING');
  }, []);

  const handleWrongAnswer = useCallback(() => {
    setLives((prev) => {
      const newLives = prev - 1;
      if (newLives <= 0) {
        setGameState('GAME_OVER');
      }
      return newLives;
    });
    setCurrentProblem(null);
    if (lives > 1) {
      setGameState('PLAYING');
    }
  }, [lives]);

  const changeDirection = useCallback((newDirection: Direction) => {
    setDirection((current) => {
      if (isValidDirectionChange(current, newDirection)) {
        return newDirection;
      }
      return current;
    });
  }, []);

  useEffect(() => {
    if (gameState !== 'PLAYING') {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    gameLoopRef.current = setInterval(() => {
      setSnake((currentSnake) => {
        const newHead = moveSnake(currentSnake, directionRef.current);

        if (checkWallCollision(newHead) || checkSelfCollision(newHead, currentSnake)) {
          setGameState('GAME_OVER');
          return currentSnake;
        }

        const ateApple = checkAppleCollision(newHead, apple);

        if (ateApple) {
          setScore((s) => s + 10);
          setCurrentProblem(generateProblem());
          setGameState('PAUSED');
        }

        const newSnake = [newHead, ...currentSnake];
        if (!ateApple) {
          newSnake.pop();
        }

        if (ateApple) {
          setApple(generateApplePosition(newSnake));
        }

        return newSnake;
      });
    }, GAME_SPEED);

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameState, apple]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING' && gameState !== 'IDLE') return;

      if (gameState === 'IDLE') {
        startGame();
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          changeDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          changeDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          changeDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          changeDirection('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, startGame, changeDirection]);

  return {
    snake,
    apple,
    score,
    lives,
    gameState,
    currentProblem,
    startGame,
    resetGame,
    pauseGame,
    resumeGame,
    handleCorrectAnswer,
    handleWrongAnswer,
    changeDirection,
  };
}