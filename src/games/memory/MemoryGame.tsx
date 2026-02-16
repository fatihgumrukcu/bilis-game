import React from 'react';
import { StyleSheet } from 'react-native';
import LevelSelectScreen from './LevelSelectScreen';

const MemoryGame: React.FC<{ navigation: any }> = ({ navigation }) => {
  return <LevelSelectScreen navigation={navigation} />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default MemoryGame;
