import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface InventoryProps {
  itemsRemaining: number;
  totalItems: number;
  onHint: () => void;
  hints: number;
  disabled?: boolean;
}

export const Inventory: React.FC<InventoryProps> = ({
  itemsRemaining,
  totalItems,
  onHint,
  hints,
  disabled = false,
}) => {
  const progress = totalItems > 0 ? (totalItems - itemsRemaining) / totalItems : 0;

  return (
    <View style={styles.container}>
      <View style={styles.progressSection}>
        <Text style={styles.label}>İlerleme</Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${progress * 100}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>
          {totalItems - itemsRemaining} / {totalItems}
        </Text>
      </View>

      <View style={styles.statsSection}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Kalan</Text>
          <Text style={styles.statValue}>{itemsRemaining}</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.hintButton,
            disabled && styles.hintButtonDisabled,
          ]}
          onPress={onHint}
          disabled={disabled || hints <= 0}
        >
          <Ionicons 
            name="bulb" 
            size={24} 
            color={disabled || hints <= 0 ? '#64748B' : '#F59E0B'} 
          />
          <Text style={[
            styles.hintText,
            disabled && styles.hintTextDisabled,
          ]}>
            {hints}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginVertical: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  progressSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#374151',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4FC3F7',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#8FA3BF',
    textAlign: 'center',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stat: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#8FA3BF',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  hintButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  hintButtonDisabled: {
    backgroundColor: 'rgba(100, 116, 139, 0.2)',
    borderColor: '#64748B',
  },
  hintText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F59E0B',
    marginLeft: 6,
  },
  hintTextDisabled: {
    color: '#64748B',
  },
});
