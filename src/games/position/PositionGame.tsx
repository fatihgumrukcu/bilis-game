import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Button, Card } from '../../shared/components';
import { Theme } from '../../shared/theme';

const PositionGame: React.FC<{ navigation: any }> = ({ navigation }) => {
  return (
    <Card style={styles.container}>
      <Text style={styles.title}>Position Game</Text>
      <Text style={styles.description}>
        Remember and recreate spatial patterns
      </Text>
      <Text style={styles.placeholder}>Game logic to be implemented</Text>
      <Button 
        title="Start Game" 
        onPress={() => console.log('Start Position Game')}
        style={styles.button}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: Theme.spacing.md,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.sm,
  },
  description: {
    fontSize: 16,
    color: Theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: Theme.spacing.lg,
  },
  placeholder: {
    fontSize: 14,
    color: Theme.colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: Theme.spacing.lg,
  },
  button: {
    marginTop: Theme.spacing.lg,
  },
});

export default PositionGame;
