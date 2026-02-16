import { PositionLevel } from '../config/levels';

export interface Position {
  row: number;
  col: number;
}

export interface GameState {
  currentLevel: PositionLevel | null;
  gridItems: (string | null)[];
  currentStep: number;
  score: number;
  moves: number;
  isComplete: boolean;
  startTime: number;
  endTime?: number;
}

export class PositionEngine {
  private state: GameState;

  constructor() {
    this.state = {
      currentLevel: null,
      gridItems: [],
      currentStep: 0,
      score: 0,
      moves: 0,
      isComplete: false,
      startTime: 0,
    };
  }

  startLevel(level: PositionLevel): void {
    const gridSize = level.gridRows * level.gridCols;
    const gridItems = Array(gridSize).fill(null);
    
    // Place initial items
    level.initialItems.forEach(item => {
      if (item.index < gridSize) {
        gridItems[item.index] = item.id;
      }
    });

    this.state = {
      currentLevel: level,
      gridItems,
      currentStep: 0,
      score: 0,
      moves: 0,
      isComplete: false,
      startTime: Date.now(),
    };
  }

  placeItem(itemId: string, targetIndex: number): boolean {
    if (!this.state.currentLevel) return false;
    
    const gridSize = this.state.currentLevel.gridRows * this.state.currentLevel.gridCols;
    
    if (targetIndex < 0 || targetIndex >= gridSize) {
      return false;
    }

    // Check if this is the correct step
    const currentStepData = this.state.currentLevel.steps[this.state.currentStep];
    if (!currentStepData || currentStepData.itemId !== itemId) {
      return false;
    }

    // Place the item
    this.state.gridItems[targetIndex] = itemId;
    this.state.moves++;
    
    // Check if this is the correct position
    if (targetIndex === currentStepData.targetIndex) {
      this.state.score += 100;
      this.state.currentStep++;
      
      // Check if level is complete
      if (this.state.currentStep >= this.state.currentLevel.steps.length) {
        this.state.isComplete = true;
        this.state.endTime = Date.now();
        this.calculateScore();
      }
    } else {
      // Wrong position, penalty
      this.state.score = Math.max(0, this.state.score - 20);
    }
    
    return true;
  }

  removeItem(targetIndex: number): boolean {
    if (!this.state.currentLevel) return false;
    
    const gridSize = this.state.currentLevel.gridRows * this.state.currentLevel.gridCols;
    
    if (targetIndex < 0 || targetIndex >= gridSize) {
      return false;
    }

    if (this.state.gridItems[targetIndex] !== null) {
      this.state.gridItems[targetIndex] = null;
      this.state.moves++;
      return true;
    }
    
    return false;
  }

  private calculateScore(): void {
    if (!this.state.currentLevel || !this.state.endTime) return;

    const timeTaken = Math.floor((this.state.endTime - this.state.startTime) / 1000);
    const timeBonus = Math.max(0, this.state.currentLevel.timeLimit - timeTaken) * 10;
    const movesPenalty = Math.max(0, this.state.moves - this.state.currentLevel.steps.length) * 5;
    
    this.state.score = Math.max(100 + timeBonus - movesPenalty, 100);
  }

  getState(): GameState {
    return { ...this.state };
  }

  reset(): void {
    this.state = {
      currentLevel: null,
      gridItems: [],
      currentStep: 0,
      score: 0,
      moves: 0,
      isComplete: false,
      startTime: 0,
    };
  }

  getCurrentStep(): PositionStep | null {
    if (!this.state.currentLevel || this.state.currentStep >= this.state.currentLevel.steps.length) {
      return null;
    }
    return this.state.currentLevel.steps[this.state.currentStep];
  }

  getHint(): { targetIndex: number; itemId: string } | null {
    const currentStep = this.getCurrentStep();
    if (!currentStep) return null;
    
    return {
      targetIndex: currentStep.targetIndex,
      itemId: currentStep.itemId,
    };
  }

  getRemainingSteps(): number {
    if (!this.state.currentLevel) return 0;
    return Math.max(0, this.state.currentLevel.steps.length - this.state.currentStep);
  }

  isCorrectPosition(itemId: string, targetIndex: number): boolean {
    const currentStep = this.getCurrentStep();
    if (!currentStep || currentStep.itemId !== itemId) return false;
    return targetIndex === currentStep.targetIndex;
  }
}

export type PositionStep = {
  text: string;
  itemId: string;
  image: any;
  targetIndex: number;
};
