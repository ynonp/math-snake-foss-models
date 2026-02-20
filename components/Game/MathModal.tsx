'use client';

import { useState, useRef, useEffect } from 'react';
import { MathProblem } from '@/types/game';

type MathModalProps = {
  problem: MathProblem;
  onCorrect: () => void;
  onWrong: () => void;
};

export function MathModal({ problem, onCorrect, onWrong }: MathModalProps) {
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userAnswer = parseInt(answer, 10);
    
    if (isNaN(userAnswer)) {
      setError(true);
      return;
    }

    if (userAnswer === problem.answer) {
      onCorrect();
    } else {
      onWrong();
    }
  };

  const handleChange = (value: string) => {
    setAnswer(value);
    setError(false);
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="rounded-xl bg-white p-8 shadow-2xl">
        <h2 className="mb-4 text-center text-2xl font-bold text-gray-800">
          Quick Math!
        </h2>
        <p className="mb-6 text-center text-4xl font-bold text-gray-900">
          {problem.num1} × {problem.num2} = ?
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            ref={inputRef}
            type="number"
            value={answer}
            onChange={(e) => handleChange(e.target.value)}
            className={`w-full rounded-lg border-2 px-4 py-3 text-center text-2xl outline-none focus:ring-2 focus:ring-blue-500 ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Your answer"
            autoFocus
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-500 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-blue-600"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}