"use client";

import { useEffect, useRef } from "react";

export function useGameLoop(tick: () => void, intervalMs: number, active: boolean) {
  const tickRef = useRef(tick);
  tickRef.current = tick;

  useEffect(() => {
    if (!active) return;

    let accum = 0;
    let lastTime = 0;
    let rafId: number;

    function loop(time: number) {
      if (lastTime === 0) lastTime = time;
      const delta = time - lastTime;
      lastTime = time;

      // Cap delta to prevent huge jumps when tab is hidden
      accum += Math.min(delta, 500);

      while (accum >= intervalMs) {
        tickRef.current();
        accum -= intervalMs;
      }

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [intervalMs, active]);
}
