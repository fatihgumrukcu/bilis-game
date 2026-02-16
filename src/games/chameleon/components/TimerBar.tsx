import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';

interface TimerBarProps {
  timeRemaining: number;
  totalTime: number;
}

export const TimerBar: React.FC<TimerBarProps> = ({
  timeRemaining,
  totalTime,
}) => {
  const percentage = (timeRemaining / totalTime) * 100;
  
  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <View 
          style={[
            styles.progress, 
            { 
              width: `${percentage}%`,
              backgroundColor: percentage > 30 ? '#4FC3F7' : '#FF5252'
            }
          ]} 
        />
      </View>
      <View style={styles.timeContainer}>
        <View style={[styles.timeDot, { backgroundColor: percentage > 30 ? '#4FC3F7' : '#FF5252' }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 16,
    borderRadius: 2,
    overflow: 'hidden',
  },
  background: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
  },
  progress: {
    height: '100%',
    borderRadius: 2,
    transition: 'width 0.3s ease',
  },
  timeContainer: {
    position: 'absolute',
    right: 0,
    top: -6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#0F1B2D',
  },
});
