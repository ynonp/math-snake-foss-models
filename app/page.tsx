import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl md:text-6xl text-green-400 mb-8 drop-shadow-[0_0_10px_rgba(0,255,0,0.8)]">
          MATH SNAKE
        </h1>
        
        <p className="text-white mb-8 max-w-md mx-auto leading-relaxed">
          Classic snake game with a twist! Eat apples and solve multiplication problems to grow.
        </p>
        
        <div className="space-y-2 mb-8 text-gray-400 text-sm">
          <p>Use ARROWS or WASD to move</p>
          <p>Solve math to eat apples</p>
          <p>3 lives - lose one per wrong answer</p>
        </div>
        
        <Link
          href="/game"
          className="inline-block px-8 py-4 bg-pink-500 text-white text-xl border-4 border-pink-600 hover:bg-pink-600 hover:border-pink-700 transition-all shadow-[0_0_20px_rgba(255,0,110,0.5)]"
        >
          PLAY NOW
        </Link>
      </div>
    </div>
  );
}
