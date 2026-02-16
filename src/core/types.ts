export interface GameModule {
  id: string;
  title: string;
  description: string;
  component: React.FC<{ navigation: any }>;
}

export interface GameState {
  score: number;
  level: number;
  isPlaying: boolean;
}

export interface GameStats {
  totalGamesPlayed: number;
  highScores: Record<string, number>;
}
