export type GameStatus = 'available' | 'coming-soon'

export type GameArtwork =
  | 'codenames'
  | 'hues'
  | 'connect-4'

export interface Game {
  id: string
  name: string
  description: string
  playerCount: string
  status: GameStatus
  artwork: GameArtwork
  repositoryUrl?: string
  playUrl?: string
}
