'use client';

import { useState, useRef, useEffect } from 'react';
import { MathProblem } from '../lib/types';

interface MathModalProps {
  problem: MathProblem;
  onSubmit: (answer: number) => void;
}

export default function MathModal({ problem, onSubmit }: MathModalProps) {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(input, 10);
    if (!isNaN(num)) {
      onSubmit(num);
      setInput('');
    }
  };

  return (
    <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10">
      <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border-2 border-yellow-500">
        <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">
          Solve the Problem!
        </h2>
        <div className="text-4xl font-bold text-white text-center mb-6">
          {problem.num1} × {problem.num2} = ?
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            ref={inputRef}
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-3 text-xl font-bold text-center bg-gray-700 text-white border-2 border-gray-600 rounded-lg focus:border-yellow-500 focus:outline-none"
            placeholder="Your answer"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold rounded-lg transition-colors"
          >
            Submit
          </button>
        </form>
        <p className="text-gray-400 text-sm text-center mt-4">
          Press Enter to submit
        </p>
      </div>
    </div>
  );
}