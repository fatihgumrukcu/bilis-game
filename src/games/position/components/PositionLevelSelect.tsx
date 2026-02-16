import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { POSITION_LEVELS } from '../config/levels';

export const PositionLevelSelect: React.FC = () => {
  const router = useRouter();

  const handleLevelPress = (levelId: number) => {
    router.push(`/game/position/play?levelId=${levelId}`);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#4FC3F7';
      case 'medium': return '#F59E0B';
      case 'hard': return '#EF4444';
      default: return '#8FA3BF';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Kolay';
      case 'medium': return 'Orta';
      case 'hard': return 'Zor';
      default: return difficulty;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Konum Seviyeleri</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.levelsContainer}>
          {POSITION_LEVELS.map((level) => (
            <TouchableOpacity
              key={level.id}
              style={styles.levelCard}
              onPress={() => handleLevelPress(level.id)}
              activeOpacity={0.8}
            >
              <View style={styles.levelHeader}>
                <Text style={styles.levelTitle}>{level.title}</Text>
                <View 
                  style={[
                    styles.difficultyBadge,
                    { backgroundColor: getDifficultyColor(level.difficulty) }
                  ]}
                >
                  <Text style={styles.difficultyText}>
                    {getDifficultyText(level.difficulty)}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.levelDescription}>{level.description}</Text>
              
              <View style={styles.levelInfo}>
                <View style={styles.infoItem}>
                  <Ionicons name="grid-outline" size={16} color="#8FA3BF" />
                  <Text style={styles.infoText}>
                    {level.gridRows} × {level.gridCols}
                  </Text>
                </View>
                <View style={styles.infoItem}>
                  <Ionicons name="time-outline" size={16} color="#8FA3BF" />
                  <Text style={styles.infoText}>{level.timeLimit}s</Text>
                </View>
                <View style={styles.infoItem}>
                  <Ionicons name="list-outline" size={16} color="#8FA3BF" />
                  <Text style={styles.infoText}>{level.steps.length} adım</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1B2D',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#1E293B',
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  levelsContainer: {
    padding: 16,
  },
  levelCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  levelTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  levelDescription: {
    fontSize: 14,
    color: '#8FA3BF',
    marginBottom: 16,
    lineHeight: 20,
  },
  levelInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 12,
    color: '#8FA3BF',
    marginLeft: 4,
  },
});
