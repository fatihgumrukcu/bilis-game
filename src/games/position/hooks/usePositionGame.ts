import { useCallback, useEffect, useState } from 'react';
import { PositionLevel } from '../config/levels';
import { GameState, PositionEngine } from '../engine/positionEngine';

interface UsePositionGameReturn {
  engine: PositionEngine;
  state: GameState;
  startLevel: (level: PositionLevel) => void;
  placeItem: (itemId: string, targetIndex: number) => void;
  removeItem: (targetIndex: number) => void;
  reset: () => void;
  getHint: () => { targetIndex: number; itemId: string } | null;
  getTimeRemaining: () => number;
  isTimeUp: () => boolean;
  getCurrentStep: () => any;
  getRemainingSteps: () => number;
}

export const usePositionGame = (): UsePositionGameReturn => {
  const [engine] = useState(() => new PositionEngine());
  const [state, setState] = useState<GameState>(engine.getState());

  const updateState = useCallback(() => {
    setState(engine.getState());
  }, [engine]);

  const startLevel = useCallback((level: PositionLevel) => {
    engine.startLevel(level);
    updateState();
  }, [engine, updateState]);

  const placeItem = useCallback((itemId: string, targetIndex: number) => {
    const success = engine.placeItem(itemId, targetIndex);
    if (success) {
      updateState();
    }
    return success;
  }, [engine, updateState]);

  const removeItem = useCallback((targetIndex: number) => {
    const success = engine.removeItem(targetIndex);
    if (success) {
      updateState();
    }
    return success;
  }, [engine, updateState]);

  const reset = useCallback(() => {
    engine.reset();
    updateState();
  }, [engine, updateState]);

  const getHint = useCallback(() => {
    return engine.getHint();
  }, [engine]);

  const getTimeRemaining = useCallback((): number => {
    if (!state.currentLevel || state.isComplete) return 0;
    
    const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
    return Math.max(0, state.currentLevel.timeLimit - elapsed);
  }, [state]);

  const isTimeUp = useCallback((): boolean => {
    return getTimeRemaining() === 0 && !state.isComplete;
  }, [getTimeRemaining, state.isComplete]);

  const getCurrentStep = useCallback(() => {
    return engine.getCurrentStep();
  }, [engine]);

  const getRemainingSteps = useCallback(() => {
    return engine.getRemainingSteps();
  }, [engine]);

  // Auto-update state for timer
  useEffect(() => {
    if (!state.currentLevel || state.isComplete) return;

    const interval = setInterval(() => {
      updateState();
      
      // Check if time is up
      if (getTimeRemaining() === 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [state.currentLevel, state.isComplete, updateState, getTimeRemaining]);

  return {
    engine,
    state,
    startLevel,
    placeItem,
    removeItem,
    reset,
    getHint,
    getTimeRemaining,
    isTimeUp,
    getCurrentStep,
    getRemainingSteps,
  };
};
