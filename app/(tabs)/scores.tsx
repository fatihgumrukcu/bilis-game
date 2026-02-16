import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScoresScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Skorlar</Text>
      <Text style={styles.subtitle}>Skorlarınızı burada görebileceksiniz</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1B2D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#8FA3BF',
  },
});
