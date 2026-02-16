import React, { useRef } from 'react';
import { Animated, PanResponder, StyleSheet, Text } from 'react-native';

interface DraggableItemProps {
  id: string;
  label: string;
  color: string;
  onDragStart?: () => void;
  onDragEnd?: (position: { x: number; y: number }) => void;
  disabled?: boolean;
}

export const DraggableItem: React.FC<DraggableItemProps> = ({
  id,
  label,
  color,
  onDragStart,
  onDragEnd,
  disabled = false,
}) => {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => !disabled,
    onPanResponderGrant: () => {
      pan.extractOffset();
      onDragStart?.();
    },
    onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
      useNativeDriver: false,
    }),
    onPanResponderRelease: () => {
      pan.flattenOffset();
      const xValue = pan.x as any;
      const yValue = pan.y as any;
      onDragEnd?.({
        x: xValue._value || 0,
        y: yValue._value || 0,
      });
      
      // Reset position
      Animated.spring(pan, {
        toValue: { x: 0, y: 0 },
        useNativeDriver: false,
        tension: 100,
        friction: 8,
      }).start();
    },
  });

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.container,
        {
          backgroundColor: color,
          transform: [{ translateX: pan.x }, { translateY: pan.y }],
          opacity: disabled ? 0.5 : 1,
        },
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    margin: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
