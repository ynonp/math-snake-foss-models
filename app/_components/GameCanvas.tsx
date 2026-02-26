"use client";

import { useRef, useEffect } from "react";
import type { GameState } from "@/lib/types";
import { CANVAS_SIZE } from "@/lib/constants";
import { renderGame } from "@/lib/renderer";

interface GameCanvasProps {
  state: GameState;
}

export function GameCanvas({ state }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    renderGame(ctx, state);
  }, [state]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_SIZE}
      height={CANVAS_SIZE}
      className="rounded border border-zinc-700"
    />
  );
}
