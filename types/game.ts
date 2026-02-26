export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'
export type Position = { x: number; y: number }
export type GameStatus = 'IDLE' | 'PLAYING' | 'CHALLENGE' | 'GAME_OVER'

export interface MathChallenge {
  num1: number
  num2: number
  answer: number
}

export interface GameState {
  snake: Position[]
  apple: Position
  direction: Direction
  pendingDirection: Direction
  score: number
  highScore: number
  status: GameStatus
  challenge: MathChallenge | null
}
