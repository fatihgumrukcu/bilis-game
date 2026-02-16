import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LevelCard } from './components/LevelCard';

interface LevelSelectScreenProps {
  navigation: any;
}

const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({ navigation }) => {
  const levels = [
    { id: 1, subtitle: '3 Kelime' },
    { id: 2, subtitle: '3 Kelime + Çeldirici' },
    { id: 3, subtitle: '4 Kelime' },
    { id: 4, subtitle: '4 Kelime + Çeldirici' },
    { id: 5, subtitle: '5 Kelime' },
    { id: 6, subtitle: '5 Kelime + Çeldirici' },
    { id: 7, subtitle: '6 Kelime' },
    { id: 8, subtitle: '7 Kelime' },
  ];

  const handleLevelPress = (levelId: number) => {
    console.log(`Seviye ${levelId} seçildi`);
    // İleride buraya oyun ekranına yönlendirme eklenecek
  };

  const handleResetProgress = () => {
    console.log('İlerleme sıfırlanacak');
    // İleride buraya ilerleme sıfırlama mantığı eklenecek
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#4B55D1" />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          <View style={styles.outerContainer}>
            {/* Info Box */}
            <View style={styles.infoBox}>
              <View style={styles.infoContent}>
                <Ionicons name="bulb" size={24} color="#4B55D1" />
                <Text style={styles.infoText}>Bu Oyun Neden Önemli?</Text>
              </View>
            </View>

            {/* Section Title */}
            <Text style={styles.sectionTitle}>Seviyeni Seç</Text>

            {/* Level Grid */}
            <View style={styles.levelGrid}>
              {levels.map((level) => (
                <LevelCard
                  key={level.id}
                  level={level.id}
                  subtitle={level.subtitle}
                  onPress={() => handleLevelPress(level.id)}
                />
              ))}
            </View>

            {/* Reset Button */}
            <TouchableOpacity onPress={handleResetProgress}>
              <Text style={styles.resetText}>İlerlemeyi Sıfırla</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF1F6',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 4,
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#F8F9FC',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: 20,
  },
  outerContainer: {
    borderRadius: 32,
    backgroundColor: '#F8F9FC',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 10,
    padding: 24,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 24,
  },
  infoBox: {
    backgroundColor: '#E6E9F5',
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  infoContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4B55D1',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 24,
    marginBottom: 16,
  },
  levelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  resetText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#6B7280',
    textDecorationLine: 'underline',
    marginTop: 24,
  },
});

export default LevelSelectScreen;
