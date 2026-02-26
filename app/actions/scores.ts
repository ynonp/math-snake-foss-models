'use server'

import { promises as fs } from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'scores.json')

export async function getHighScore(): Promise<number> {
  try {
    const content = await fs.readFile(DATA_FILE, 'utf-8')
    const data = JSON.parse(content)
    return typeof data.highScore === 'number' ? data.highScore : 0
  } catch {
    return 0
  }
}

export async function saveHighScore(score: number): Promise<void> {
  const current = await getHighScore()
  if (score > current) {
    await fs.writeFile(DATA_FILE, JSON.stringify({ highScore: score }), 'utf-8')
  }
}
