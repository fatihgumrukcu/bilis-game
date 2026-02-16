export interface ChameleonLevel {
  id: number;
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number;
  rounds: number;
}

export const CHAMELEON_LEVELS: ChameleonLevel[] = [
  {
    id: 1,
    name: 'Başlangıç',
    difficulty: 'easy',
    timeLimit: 60,
    rounds: 5,
  },
  {
    id: 2,
    name: 'Orta Seviye',
    difficulty: 'medium',
    timeLimit: 45,
    rounds: 7,
  },
  {
    id: 3,
    name: 'Zor',
    difficulty: 'hard',
    timeLimit: 30,
    rounds: 10,
  },
];
