// Placeholder exports until position game is restructured
export const PositionLevelSelect = () => null;
export const PositionGameScreen = () => null;
export const usePositionGame = () => ({});
export const POSITION_LEVELS = [];

// Legacy export for compatibility
import { GameModule } from '../../core/types';
import PositionGame from './PositionGame';

export const PositionGameModule: GameModule = {
  id: 'position',
  title: 'Position Game',
  description: 'Remember and recreate spatial patterns',
  component: PositionGame,
};

export default PositionGameModule;
