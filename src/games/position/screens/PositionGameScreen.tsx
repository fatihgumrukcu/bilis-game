import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { POSITION_LEVELS } from '../config/levels';
import { usePositionGame } from '../hooks/usePositionGame';

interface PositionGameScreenProps {
  levelId?: string;
}

export const PositionGameScreen: React.FC<PositionGameScreenProps> = ({ levelId }) => {
  const router = useRouter();
  const { state, startLevel, placeItem, getHint, getTimeRemaining, isTimeUp, getCurrentStep, getRemainingSteps } = usePositionGame();
  const [hints, setHints] = useState(3);
  const [showHint, setShowHint] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  // Parse levelId from query params
  const levelIdNum = levelId ? parseInt(levelId) : 1;
  const level = POSITION_LEVELS.find(l => l.id === levelIdNum) || POSITION_LEVELS[0];

  useEffect(() => {
    if (level) {
      startLevel(level);
    }
  }, [level, startLevel]);

  useEffect(() => {
    if (state.isComplete) {
      Alert.alert(
        'Tebrikler!',
        `Seviyeyi başarıyla tamamladınız!\nSkor: ${state.score}\nHareket: ${state.moves}`,
        [
          { text: 'Ana Sayfa', onPress: () => router.back() },
          { text: 'Tekrar Oyna', onPress: () => level && startLevel(level) },
        ]
      );
    }
  }, [state.isComplete, state.score, state.moves, level, startLevel, router]);

  const handleCellPress = (index: number) => {
    if (state.isComplete || isTimeUp() || !selectedItem) return;
    
    placeItem(selectedItem, index);
    setSelectedItem(null);
  };

  const handleHint = () => {
    if (hints <= 0 || state.isComplete || isTimeUp()) return;
    
    const hint = getHint();
    if (hint) {
      setHints(hints - 1);
      setShowHint(true);
      setTimeout(() => setShowHint(false), 2000);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const timeRemaining = getTimeRemaining();
  const currentStep = getCurrentStep();
  const remainingSteps = getRemainingSteps();

  const renderGrid = () => {
    const cells = [];
    for (let i = 0; i < (level?.gridRows || 3) * (level?.gridCols || 3); i++) {
      const item = state.gridItems[i];
      const isHintCell = showHint && getHint()?.targetIndex === i;
      
      cells.push(
        <TouchableOpacity
          key={i}
          style={[
            styles.gridCell,
            isHintCell && styles.hintCell,
          ]}
          onPress={() => handleCellPress(i)}
          disabled={state.isComplete || isTimeUp()}
        >
          {item && (
            <Image 
              source={level?.inventory.find(inv => inv.id === item)?.image || { uri: '' }} 
              style={styles.itemImage}
              resizeMode="contain"
            />
          )}
        </TouchableOpacity>
      );
    }
    return cells;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <Text style={styles.levelName}>{level?.title}</Text>
          <Text style={styles.timer}>
            <Ionicons name="time" size={16} color="#4FC3F7" />
            {' '}{formatTime(timeRemaining)}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        {currentStep && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepText}>{currentStep.text}</Text>
          </View>
        )}

        <View style={styles.gridContainer}>
          <View style={[
            styles.grid,
            { 
              flexDirection: 'row',
              flexWrap: 'wrap',
              width: (level?.gridCols || 3) * 80,
            }
          ]}>
            {renderGrid()}
          </View>
        </View>

        <View style={styles.inventoryContainer}>
          <Text style={styles.inventoryTitle}>Envanter</Text>
          <View style={styles.inventory}>
            {level?.inventory.map((item) => {
              const isCurrentStepItem = currentStep?.itemId === item.id;
              const isSelected = selectedItem === item.id;
              const isUsed = state.gridItems.includes(item.id);
              
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.inventoryItem,
                    isSelected && styles.selectedItem,
                    isUsed && styles.usedItem,
                    !isCurrentStepItem && styles.disabledItem,
                  ]}
                  onPress={() => !isUsed && isCurrentStepItem && setSelectedItem(item.id)}
                  disabled={isUsed || !isCurrentStepItem || state.isComplete || isTimeUp()}
                >
                  <Image 
                    source={item.image} 
                    style={styles.inventoryImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.stats}>
          <Text style={styles.statText}>Adım: {level?.steps.length ? level.steps.length - remainingSteps : 0}/{level?.steps.length}</Text>
          <Text style={styles.statText}>Hareket: {state.moves}</Text>
          <Text style={styles.statText}>Skor: {state.score}</Text>
        </View>

        <TouchableOpacity
          style={styles.hintButton}
          onPress={handleHint}
          disabled={hints <= 0 || state.isComplete || isTimeUp()}
        >
          <Ionicons name="bulb" size={20} color={hints > 0 ? "#F59E0B" : "#64748B"} />
          <Text style={styles.hintText}>İpucu ({hints})</Text>
        </TouchableOpacity>
      </View>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1E293B',
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerInfo: {
    flex: 1,
    alignItems: 'center',
  },
  levelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  timer: {
    fontSize: 14,
    color: '#4FC3F7',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  stepContainer: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  stepText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
  gridContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  grid: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
  },
  gridCell: {
    width: 70,
    height: 70,
    margin: 5,
    backgroundColor: '#374151',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4B5563',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hintCell: {
    backgroundColor: 'rgba(245, 158, 11, 0.3)',
    borderColor: '#F59E0B',
    borderWidth: 2,
  },
  itemImage: {
    width: 50,
    height: 50,
  },
  inventoryContainer: {
    marginBottom: 20,
  },
  inventoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  inventory: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  inventoryItem: {
    width: 60,
    height: 60,
    margin: 8,
    backgroundColor: '#374151',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4B5563',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedItem: {
    backgroundColor: 'rgba(79, 195, 247, 0.3)',
    borderColor: '#4FC3F7',
  },
  usedItem: {
    opacity: 0.3,
    backgroundColor: '#1F2937',
  },
  disabledItem: {
    opacity: 0.5,
  },
  inventoryImage: {
    width: 40,
    height: 40,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  statText: {
    fontSize: 14,
    color: '#8FA3BF',
    fontWeight: '600',
  },
  hintButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  hintText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F59E0B',
    marginLeft: 8,
  },
});
