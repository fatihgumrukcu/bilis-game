import { create } from 'zustand';
import { GameState, GameStats } from '../core/types';

interface GameStore {
  currentGame: GameState | null;
  stats: GameStats;
  setCurrentGame: (game: GameState | null) => void;
  updateScore: (score: number) => void;
  updateLevel: (level: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  addGameToStats: (gameId: string, score: number) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  currentGame: null,
  stats: {
    totalGamesPlayed: 0,
    highScores: {},
  },
  setCurrentGame: (game) => set({ currentGame: game }),
  updateScore: (score) => 
    set((state) => ({
      currentGame: state.currentGame ? { ...state.currentGame, score } : null,
    })),
  updateLevel: (level) =>
    set((state) => ({
      currentGame: state.currentGame ? { ...state.currentGame, level } : null,
    })),
  setIsPlaying: (isPlaying) =>
    set((state) => ({
      currentGame: state.currentGame ? { ...state.currentGame, isPlaying } : null,
    })),
  addGameToStats: (gameId, score) =>
    set((state) => {
      const newHighScores = { ...state.stats.highScores };
      const currentHighScore = newHighScores[gameId] || 0;
      newHighScores[gameId] = Math.max(currentHighScore, score);
      
      return {
        stats: {
          totalGamesPlayed: state.stats.totalGamesPlayed + 1,
          highScores: newHighScores,
        },
      };
    }),
}));
