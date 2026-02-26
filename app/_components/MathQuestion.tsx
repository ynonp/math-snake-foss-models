"use client";

import { useState, useRef, useEffect } from "react";
import type { MathQuestion as MathQuestionType } from "@/lib/types";

interface MathQuestionProps {
  question: MathQuestionType;
  onSubmit: (answer: number) => void;
}

export function MathQuestion({ question, onSubmit }: MathQuestionProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const num = parseInt(value, 10);
    if (!isNaN(num)) {
      onSubmit(num);
      setValue("");
    }
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-4 rounded-lg bg-zinc-900 border border-zinc-700 p-8"
      >
        <p className="text-2xl font-bold text-zinc-50">
          {question.a} &times; {question.b} = ?
        </p>
        <input
          ref={inputRef}
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-32 rounded border border-zinc-600 bg-zinc-800 px-3 py-2 text-center text-xl text-zinc-50 outline-none focus:border-green-500"
          placeholder="?"
        />
        <button
          type="submit"
          className="rounded bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-500 transition-colors"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
