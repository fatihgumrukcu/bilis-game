import { GameCard } from '@/src/shared/components/GameCard';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Animated, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeTabScreen() {
  const router = useRouter();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleGamePress = (gameRoute: '/game/memory' | '/game/position' | '/game/chameleon') => {
    router.push(gameRoute);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0F1B2D', '#08101E']}
        style={styles.background}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <Text style={styles.title}>BİLİŞ</Text>
          
          <View style={styles.cardsContainer}>
            <GameCard
              title="Bellek Ustası"
              gradientColors={['#FF6A00', '#FF3C00']}
              iconFamily="material"
              iconName="memory"
              onPress={() => handleGamePress('/game/memory')}
            />
            
            <GameCard
              title="Konum Ustası"
              gradientColors={['#F9A825', '#F57F17']}
              iconFamily="ionicons"
              iconName="location"
              onPress={() => handleGamePress('/game/position')}
            />
            
            <GameCard
              title="Bukalemun"
              gradientColors={['#7B1FA2', '#4A148C']}
              iconFamily="ionicons"
              iconName="eye"
              onPress={() => handleGamePress('/game/chameleon')}
            />
          </View>
        </Animated.View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 60,
  },
  cardsContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
});
