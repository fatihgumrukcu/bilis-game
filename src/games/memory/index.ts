// Placeholder exports until memory game is restructured
export const MemoryLevelSelect = () => null;
export const MemoryGameScreen = () => null;
export const useMemoryGame = () => ({});
export const MEMORY_LEVELS = [];

// Legacy export for compatibility
import { GameModule } from '../../core/types';
import MemoryGame from './MemoryGame';

export const MemoryGameModule: GameModule = {
  id: 'memory',
  title: 'Memory Game',
  description: 'Test your memory by matching pairs of cards',
  component: MemoryGame,
};

export default MemoryGameModule;
