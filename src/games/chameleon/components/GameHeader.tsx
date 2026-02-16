import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface GameHeaderProps {
  score: number;
  round: number;
  totalRounds: number;
  onBack: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  score,
  round,
  totalRounds,
  onBack,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
      </TouchableOpacity>
      
      <View style={styles.infoContainer}>
        <Text style={styles.scoreText}>Skor: {score}</Text>
        <Text style={styles.roundText}>
          Tur: {round}/{totalRounds}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#0F1B2D',
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  roundText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8FA3BF',
  },
});
