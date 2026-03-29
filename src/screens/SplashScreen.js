import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { G, gradientStart, gradientEnd, gradientStartBottom, gradientEndTop } from '../theme/gradients';

export default function SplashScreen({ onFinish }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const taglineFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
      ]),
      Animated.timing(taglineFade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.delay(1200),
    ]).start(() => onFinish && onFinish());
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={G.splash}
        locations={G.splashLocations}
        start={gradientStart}
        end={gradientEnd}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        colors={['rgba(99,102,241,0.35)', 'transparent', 'rgba(249,115,22,0.2)']}
        start={gradientStartBottom}
        end={gradientEndTop}
        style={StyleSheet.absoluteFillObject}
      />
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <LinearGradient
          colors={G.sunset}
          locations={G.sunsetLocations}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconRing}
        >
          <View style={styles.iconInner}>
            <Text style={styles.iconText}>⚖️</Text>
          </View>
        </LinearGradient>
        <Text style={styles.appName}>कानून साथी</Text>
        <Text style={styles.appNameEn}>KANOON SAATHI</Text>
      </Animated.View>
      <Animated.Text style={[styles.tagline, { opacity: taglineFade }]}>
        Know Your Rights, Know Your Laws
      </Animated.Text>
      <LinearGradient
        colors={['#FF9933', '#FFFFFF', '#138808']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.tricolor}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoContainer: { alignItems: 'center' },
  iconRing: {
    width: 112, height: 112, borderRadius: 56, padding: 4, marginBottom: 22,
    shadowColor: '#F97316', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.45, shadowRadius: 16, elevation: 12,
  },
  iconInner: {
    flex: 1, borderRadius: 52, backgroundColor: 'rgba(15,23,42,0.92)',
    justifyContent: 'center', alignItems: 'center',
  },
  iconText: { fontSize: 48 },
  appName: { fontSize: 38, fontWeight: '900', color: '#FDBA74', letterSpacing: 2 },
  appNameEn: { fontSize: 18, fontWeight: '600', color: 'rgba(255,255,255,0.88)', letterSpacing: 6, marginTop: 4 },
  tagline: { fontSize: 14, color: 'rgba(255,255,255,0.65)', marginTop: 30, letterSpacing: 1.5 },
  tricolor: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 5,
  },
});
