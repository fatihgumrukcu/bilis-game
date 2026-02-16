import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { GAME_REGISTRY } from '@/src/games/registry';

export default function GameLevelSelect() {
  const { gameId } = useLocalSearchParams<{ gameId: string }>();
  const router = useRouter();
  
  const game = GAME_REGISTRY[gameId];
  
  if (!game) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Oyun bulunamadı</Text>
      </View>
    );
  }

  const LevelSelectScreen = game.screens.LevelSelect;

  return (
    <View style={styles.container}>
      <LevelSelectScreen 
        onLevelSelect={(levelId: string) => {
          router.push(`/game/${gameId}/play?levelId=${levelId}`);
        }}
      />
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
