import { GameModule } from '../core/types';
import { MemoryGameModule } from './memory';
import { PositionGameModule } from './position';
import { ChameleonGameModule } from './chameleon';

class GameRegistry {
  private games: Map<string, GameModule> = new Map();

  constructor() {
    this.registerGame(MemoryGameModule);
    this.registerGame(PositionGameModule);
    this.registerGame(ChameleonGameModule);
  }

  registerGame(game: GameModule): void {
    this.games.set(game.id, game);
  }

  getGame(id: string): GameModule | undefined {
    return this.games.get(id);
  }

  getAllGames(): GameModule[] {
    return Array.from(this.games.values());
  }

  getGameIds(): string[] {
    return Array.from(this.games.keys());
  }
}

export const gameRegistry = new GameRegistry();
export { GameModule };
