// Placeholder exports until chameleon game is restructured
// Legacy export for compatibility
import { GameModule } from '../../core/types';
import ChameleonGameComponent from './ChameleonGame';

export const ChameleonLevelSelect = () => null;
export const ChameleonGameScreen = () => null;
export const useChameleonGame = () => ({});
export const CHAMELEON_LEVELS = [];

export const ChameleonGameModule: GameModule = {
  id: 'chameleon',
  title: 'Chameleon Game',
  description: 'Find the hidden pattern that changes like a chameleon',
  component: ChameleonGameComponent,
};

export default ChameleonGameModule;
