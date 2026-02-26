import { getHighScore } from '@/app/actions/scores'
import SnakeGameClient from '@/components/game/SnakeGameClient'

export default async function Home() {
  const highScore = await getHighScore()
  return (
    <main className="min-h-screen bg-zinc-900 flex items-center justify-center p-4">
      <SnakeGameClient initialHighScore={highScore} />
    </main>
  )
}
