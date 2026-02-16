// Placeholder imports until games are restructured

import React from 'react';
import { PositionLevelSelect } from './position/components/PositionLevelSelect';
import { POSITION_LEVELS } from './position/config/levels';
import { usePositionGame } from './position/hooks/usePositionGame';
import { PositionGameScreen } from './position/screens/PositionGameScreen';

export interface GameRegistration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'memory' | 'logic' | 'attention';
  difficulty: 'easy' | 'medium' | 'hard';
  screens: {
    LevelSelect: React.ComponentType<any>;
    Game: React.ComponentType<any>;
  };
  hooks: {
    useGame: () => any;
  };
  config: {
    levels: any[];
  };
}

export const GAME_REGISTRY: Record<string, GameRegistration> = {
  memory: {
    id: 'memory',
    name: 'Bellek Ustası',
    description: 'Hafızanızı test edin',
    icon: 'brain',
    category: 'memory',
    difficulty: 'medium',
    screens: {
      LevelSelect: () => null, // Placeholder until memory is implemented
      Game: () => null, // Placeholder until memory is implemented
    },
    hooks: {
      useGame: () => ({}),
    },
    config: {
      levels: [],
    },
  },
  position: {
    id: 'position',
    name: 'Konum Ustası',
    description: 'Mekansal zekanızı geliştirin',
    icon: 'location',
    category: 'logic',
    difficulty: 'medium',
    screens: {
      LevelSelect: PositionLevelSelect,
      Game: PositionGameScreen,
    },
    hooks: {
      useGame: usePositionGame,
    },
    config: {
      levels: POSITION_LEVELS,
    },
  },
  chameleon: {
    id: 'chameleon',
    name: 'Bukalemun',
    description: 'Mantıksal düşünme becerinizi test edin',
    icon: 'eye',
    category: 'logic',
    difficulty: 'hard',
    screens: {
      LevelSelect: () => null, // Placeholder until chameleon is updated
      Game: () => null, // Placeholder until chameleon is updated
    },
    hooks: {
      useGame: () => ({}),
    },
    config: {
      levels: [],
    },
  },
};

export const getGameById = (id: string): GameRegistration | null => {
  return GAME_REGISTRY[id] || null;
};

export const getAllGames = (): GameRegistration[] => {
  return Object.values(GAME_REGISTRY);
};

export const getGamesByCategory = (category: GameRegistration['category']): GameRegistration[] => {
  return getAllGames().filter(game => game.category === category);
};

export const getGamesByDifficulty = (difficulty: GameRegistration['difficulty']): GameRegistration[] => {
  return getAllGames().filter(game => game.difficulty === difficulty);
};
