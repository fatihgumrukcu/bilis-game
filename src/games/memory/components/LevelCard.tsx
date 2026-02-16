import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface LevelCardProps {
  level: number;
  subtitle: string;
  onPress?: () => void;
}

export const LevelCard: React.FC<LevelCardProps> = ({
  level,
  subtitle,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.cardContainer}>
      <View style={styles.card}>
        <Text style={styles.levelText}>Seviye {level}</Text>
        <Text style={styles.subtitleText}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '48%',
    marginBottom: 16,
    height: 100,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingVertical: 20,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  levelText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  subtitleText: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'center',
  },
});
