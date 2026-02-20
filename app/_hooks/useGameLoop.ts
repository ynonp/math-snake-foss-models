'use client';

import { useEffect, useRef, useCallback } from 'react';

export function useGameLoop(
  callback: () => void,
  speed: number,
  isRunning: boolean
) {
  const callbackRef = useRef(callback);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const tick = useCallback(() => {
    callbackRef.current();
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(tick, speed);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [speed, isRunning, tick]);
}
