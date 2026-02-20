import { Game } from '@/components/Game';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200 p-8">
      <Game />
    </main>
  );
}