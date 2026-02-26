"use client";

import { useReducer, useCallback, useMemo } from "react";
import { gameReducer, createInitialState } from "@/lib/game-engine";
import { INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from "@/lib/constants";
import type { Direction } from "@/lib/types";

export function useSnakeGame() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);

  const start = useCallback(() => dispatch({ type: "START" }), []);
  const restart = useCallback(() => dispatch({ type: "RESTART" }), []);
  const tick = useCallback(() => dispatch({ type: "TICK" }), []);
  const setDirection = useCallback(
    (direction: Direction) => dispatch({ type: "SET_DIRECTION", direction }),
    []
  );
  const answerCorrect = useCallback(() => dispatch({ type: "ANSWER_CORRECT" }), []);
  const answerWrong = useCallback(() => dispatch({ type: "ANSWER_WRONG" }), []);

  const speed = useMemo(
    () => Math.max(MIN_SPEED, INITIAL_SPEED - (state.level - 1) * SPEED_INCREMENT),
    [state.level]
  );

  return {
    state,
    speed,
    start,
    restart,
    tick,
    setDirection,
    answerCorrect,
    answerWrong,
  };
}
