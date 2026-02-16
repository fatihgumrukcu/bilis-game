import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface RuleDisplayProps {
  rule: string;
  round: number;
}

export const RuleDisplay: React.FC<RuleDisplayProps> = ({ rule, round }) => {
  return (
    <View style={styles.container}>
      <View style={styles.roundIndicator}>
        <Text style={styles.roundText}>{round}</Text>
      </View>
      <View style={styles.ruleContainer}>
        <Text style={styles.ruleLabel}>KURAL</Text>
        <Text style={styles.ruleText}>{rule}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  roundIndicator: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4FC3F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  roundText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  ruleContainer: {
    flex: 1,
  },
  ruleLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8FA3BF',
    marginBottom: 4,
  },
  ruleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    lineHeight: 22,
  },
});
