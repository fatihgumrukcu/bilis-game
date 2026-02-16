import { useState, useEffect, useCallback } from 'react';
import { RoundEngine, Round } from '../engine/roundEngine';
import { RuleEngine, Rule } from '../engine/ruleEngine';
import { RelationEngine } from '../engine/relationEngine';
import { ChameleonLevel } from '../config/levels';

export interface GameState {
  currentLevel: ChameleonLevel | null;
  currentRound: Round | null;
  score: number;
  timeRemaining: number;
  isGameActive: boolean;
  isGameOver: boolean;
  roundsCompleted: number;
  totalRounds: number;
}

export const useChameleonGame = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentLevel: null,
    currentRound: null,
    score: 0,
    timeRemaining: 0,
    isGameActive: false,
    isGameOver: false,
    roundsCompleted: 0,
    totalRounds: 0,
  });

  const [roundEngine] = useState(() => new RoundEngine());
  const [ruleEngine] = useState(() => new RuleEngine());
  const [relationEngine] = useState(() => new RelationEngine());

  const startGame = useCallback((level: ChameleonLevel) => {
    const rounds = roundEngine.generateRounds(level.rounds, level.difficulty);
    
    setGameState({
      currentLevel: level,
      currentRound: roundEngine.getCurrentRound(),
      score: 0,
      timeRemaining: level.timeLimit,
      isGameActive: true,
      isGameOver: false,
      roundsCompleted: 0,
      totalRounds: rounds.length,
    });
  }, [roundEngine]);

  const submitAnswer = useCallback((answer: string) => {
    if (!gameState.isGameActive || !gameState.currentRound) return;

    const isCorrect = answer === gameState.currentRound.correctAnswer;
    
    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 10,
      }));
    }

    const hasNextRound = roundEngine.nextRound();
    
    if (hasNextRound) {
      setGameState(prev => ({
        ...prev,
        currentRound: roundEngine.getCurrentRound(),
        roundsCompleted: prev.roundsCompleted + 1,
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        isGameActive: false,
        isGameOver: true,
      }));
    }
  }, [gameState.isGameActive, gameState.currentRound, roundEngine]);

  const resetGame = useCallback(() => {
    roundEngine.reset();
    setGameState({
      currentLevel: null,
      currentRound: null,
      score: 0,
      timeRemaining: 0,
      isGameActive: false,
      isGameOver: false,
      roundsCompleted: 0,
      totalRounds: 0,
    });
  }, [roundEngine]);

  // Timer effect
  useEffect(() => {
    if (!gameState.isGameActive || gameState.timeRemaining <= 0) {
      if (gameState.timeRemaining <= 0 && gameState.isGameActive) {
        setGameState(prev => ({
          ...prev,
          isGameActive: false,
          isGameOver: true,
        }));
      }
      return;
    }

    const timer = setInterval(() => {
      setGameState(prev => ({
        ...prev,
        timeRemaining: prev.timeRemaining - 1,
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.isGameActive, gameState.timeRemaining]);

  return {
    gameState,
    startGame,
    submitAnswer,
    resetGame,
    ruleEngine,
    relationEngine,
  };
};
