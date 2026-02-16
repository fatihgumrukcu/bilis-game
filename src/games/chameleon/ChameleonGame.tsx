import React from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { GameHeader } from './components/GameHeader';
import { OptionCard } from './components/OptionCard';
import { RuleDisplay } from './components/RuleDisplay';
import { TimerBar } from './components/TimerBar';
import { CHAMELEON_LEVELS } from './config/levels';
import { useChameleonGame } from './hooks/useChameleonGame';

export const ChameleonGame: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { gameState, startGame, submitAnswer } = useChameleonGame();

  React.useEffect(() => {
    // Start with first level for demo
    startGame(CHAMELEON_LEVELS[0]);
  }, [startGame]);

  const handleOptionPress = (option: string) => {
    submitAnswer(option);
  };

  const handleBack = () => {
    Alert.alert(
      'Oyundan Çık',
      'Oyundan çıkmak istediğinizden emin misiniz?',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Çık', onPress: () => navigation.goBack() },
      ]
    );
  };

  if (gameState.isGameOver) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.gameOverContainer}>
          <Text style={styles.gameOverTitle}>Oyun Bitti!</Text>
          <Text style={styles.finalScoreText}>Final Skor: {gameState.score}</Text>
          <Text style={styles.roundsCompletedText}>
            Tamamlanan Turlar: {gameState.roundsCompleted}/{gameState.totalRounds}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!gameState.currentRound) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Yükleniyor...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <GameHeader
        score={gameState.score}
        round={gameState.roundsCompleted + 1}
        totalRounds={gameState.totalRounds}
        onBack={handleBack}
      />
      
      <TimerBar
        timeRemaining={gameState.timeRemaining}
        totalTime={gameState.currentLevel?.timeLimit || 60}
      />
      
      <RuleDisplay
        rule={gameState.currentRound.rule}
        round={gameState.roundsCompleted + 1}
      />
      
      <View style={styles.optionsContainer}>
        {gameState.currentRound.options.map((option, index) => (
          <OptionCard
            key={index}
            option={option}
            index={index}
            onPress={() => handleOptionPress(option)}
            disabled={!gameState.isGameActive}
          />
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1B2D',
  },
  gameOverContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  gameOverTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  finalScoreText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#4FC3F7',
    marginBottom: 12,
  },
  roundsCompletedText: {
    fontSize: 18,
    color: '#8FA3BF',
    marginBottom: 30,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  optionsContainer: {
    flex: 1,
    paddingBottom: 20,
  },
});

export default ChameleonGame;
