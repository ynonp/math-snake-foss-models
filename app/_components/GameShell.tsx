"use client";

import { useCallback } from "react";
import { useSnakeGame } from "@/hooks/useSnakeGame";
import { useKeyboard } from "@/hooks/useKeyboard";
import { useGameLoop } from "@/hooks/useGameLoop";
import { validateAnswer } from "@/app/_actions/validate-answer";
import { GameCanvas } from "./GameCanvas";
import { ScoreBoard } from "./ScoreBoard";
import { MathQuestion } from "./MathQuestion";
import { StartScreen } from "./StartScreen";
import { GameOverScreen } from "./GameOverScreen";

export function GameShell() {
  const {
    state,
    speed,
    start,
    restart,
    tick,
    setDirection,
    answerCorrect,
    answerWrong,
  } = useSnakeGame();

  const handleSpace = useCallback(() => {
    if (state.phase === "IDLE") start();
  }, [state.phase, start]);

  useKeyboard(
    setDirection,
    handleSpace,
    state.phase === "IDLE" || state.phase === "PLAYING"
  );

  useGameLoop(tick, speed, state.phase === "PLAYING");

  const handleAnswer = useCallback(
    async (userAnswer: number) => {
      if (!state.question) return;
      const { correct } = await validateAnswer(
        state.question.a,
        state.question.b,
        userAnswer
      );
      if (correct) {
        answerCorrect();
      } else {
        answerWrong();
      }
    },
    [state.question, answerCorrect, answerWrong]
  );

  return (
    <div className="flex flex-col items-center">
      <ScoreBoard score={state.score} level={state.level} lives={state.lives} />
      <div className="relative">
        <GameCanvas state={state} />
        {state.phase === "IDLE" && <StartScreen />}
        {state.phase === "ANSWERING" && state.question && (
          <MathQuestion question={state.question} onSubmit={handleAnswer} />
        )}
        {state.phase === "GAME_OVER" && (
          <GameOverScreen score={state.score} onRestart={restart} />
        )}
      </div>
    </div>
  );
}
