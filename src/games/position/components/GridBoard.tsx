import React from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Position } from '../engine/positionEngine';

interface GridBoardProps {
  size: number;
  pattern: number[][];
  userPattern: number[][];
  onCellPress: (position: Position) => void;
  disabled?: boolean;
}

export const GridBoard: React.FC<GridBoardProps> = ({
  size,
  pattern,
  userPattern,
  onCellPress,
  disabled = false,
}) => {
  const cellSize = Math.floor(300 / size);
  const gap = 2;

  const handleCellPress = (row: number, col: number) => {
    if (disabled) return;
    onCellPress({ row, col });
  };

  const getCellStyle = (row: number, col: number) => {
    const hasPattern = pattern[row]?.[col] === 1;
    const hasUserItem = userPattern[row]?.[col] === 1;
    const isCorrect = hasPattern && hasUserItem;
    const isWrong = !hasPattern && hasUserItem;

    return [
      styles.cell,
      {
        width: cellSize,
        height: cellSize,
        margin: gap,
        backgroundColor: isCorrect 
          ? '#4FC3F7' 
          : isWrong 
          ? '#FF5252' 
          : hasPattern 
          ? 'rgba(79, 195, 247, 0.2)' 
          : '#1E293B',
        borderColor: hasPattern ? '#4FC3F7' : '#374151',
        borderWidth: hasPattern ? 2 : 1,
      },
    ];
  };

  return (
    <View style={[styles.container, { width: size * (cellSize + gap * 2) + gap * 2 }]}>
      {Array.from({ length: size }, (_, row) =>
        Array.from({ length: size }, (_, col) => (
          <TouchableOpacity
            key={`${row}-${col}`}
            style={getCellStyle(row, col)}
            onPress={() => handleCellPress(row, col)}
            disabled={disabled}
            activeOpacity={0.7}
          >
            {userPattern[row]?.[col] === 1 && (
              <Animated.View style={styles.item} />
            )}
          </TouchableOpacity>
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#0F1B2D',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cell: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  item: {
    width: '60%',
    height: '60%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
});
