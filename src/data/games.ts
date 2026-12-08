import type { Game } from '../types/game'

export const games = [
  {
    id: 'codenames', name: 'Codenames',
    description: 'Give one-word clues, connect your team’s agents, and avoid the assassin in this shared-screen word game.',
    playerCount: '2 teams', status: 'available', artwork: 'codenames',
    repositoryUrl: 'https://github.com/dakal-vehikl/codenames-with-matt',
    playUrl: 'https://josiah-williams2024.github.io/VibeArcade-CodeNames/',
  },
  {
    id: 'hues-and-cues', name: 'Hues and Cues',
    description: 'Use imaginative clues to guide everyone toward the right colour on a vibrant 480-square board.',
    playerCount: '3–10 players', status: 'available', artwork: 'hues',
    repositoryUrl: 'https://github.com/dakal-vehikl/hues-and-cues-with-matt',
    playUrl: 'https://josiah-williams2024.github.io/VibeArcade-hues-and-cues/',
  },
  {
    id: 'connect-4', name: 'Connect 4',
    description: 'Drop your discs, plan your moves, and be the first to connect four in a row.',
    playerCount: '2 players', status: 'available', artwork: 'connect-4',
    repositoryUrl: 'https://github.com/josiah-williams2024/VibeArcade-Connect-4',
    playUrl: 'https://josiah-williams2024.github.io/VibeArcade-Connect-4/',
  },
] satisfies Game[]
