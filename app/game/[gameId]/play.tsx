import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { GAME_REGISTRY } from '@/src/games/registry';

export default function GamePlay() {
  const { gameId, levelId } = useLocalSearchParams<{ gameId: string; levelId: string }>();
  
  const game = GAME_REGISTRY[gameId];
  
  if (!game) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Oyun bulunamadı</Text>
      </View>
    );
  }

  const GameScreen = game.screens.Game;

  return (
    <View style={styles.container}>
      <GameScreen levelId={levelId} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1B2D',
  },
  errorText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 100,
  },
});
