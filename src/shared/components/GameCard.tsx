import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';

interface GameCardProps {
  title: string;
  gradientColors: readonly [string, string];
  iconFamily: 'ionicons' | 'material';
  iconName: string;
  onPress?: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  title,
  gradientColors,
  iconFamily,
  iconName,
  onPress,
}) => {
  const scaleValue = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();
  };

  const renderIcon = () => {
    const iconSize = 48;
    const iconColor = '#FFFFFF';

    if (iconFamily === 'material') {
      return <MaterialIcons name={iconName as any} size={iconSize} color={iconColor} />;
    } else {
      return <Ionicons name={iconName as any} size={iconSize} color={iconColor} />;
    }
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      style={styles.pressableContainer}
    >
      <Animated.View style={[styles.cardContainer, { transform: [{ scale: scaleValue }] }]}>
        <LinearGradient
          colors={gradientColors}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.iconContainer}>
            {renderIcon()}
          </View>
        </LinearGradient>
        <Animated.View style={[styles.titleContainer, { transform: [{ scale: scaleValue }] }]}>
          <Animated.Text style={[styles.title, { transform: [{ scale: scaleValue }] }]}>
            {title}
          </Animated.Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressableContainer: {
    width: '85%',
    alignSelf: 'center',
    marginBottom: 24,
  },
  cardContainer: {
    height: 140,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingVertical: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
