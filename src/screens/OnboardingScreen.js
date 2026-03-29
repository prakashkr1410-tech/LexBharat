import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { G, gradientStart, gradientEnd, gradientStartBottom, gradientEndTop } from '../theme/gradients';

const { width } = Dimensions.get('window');

const slides = [
  {
    emoji: '📖',
    title_en: 'Know Your Laws', title_hi: 'अपने कानून जानें',
    desc_en: 'Access simplified summaries of 100+ Indian laws in English and Hindi. No legal jargon — just plain language.',
    desc_hi: '100+ भारतीय कानूनों का सरल सारांश अंग्रेज़ी और हिन्दी में प्राप्त करें। कोई कानूनी शब्दजाल नहीं।',
  },
  {
    emoji: '🤖',
    title_en: 'Ask AI Questions', title_hi: 'AI से सवाल पूछें',
    desc_en: 'Got a legal question? Ask Kanoon Saathi AI in English or Hindi and get instant, easy-to-understand answers.',
    desc_hi: 'कोई कानूनी सवाल है? कानून साथी AI से अंग्रेज़ी या हिन्दी में पूछें और तुरंत आसान जवाब पाएं।',
  },
  {
    emoji: '🛡️',
    title_en: 'Your Rights Matter', title_hi: 'आपके अधिकार महत्वपूर्ण हैं',
    desc_en: 'From FIR to bail, consumer complaints to property disputes — understand what the law says about your everyday situations.',
    desc_hi: 'FIR से जमानत, उपभोक्ता शिकायत से संपत्ति विवाद तक — अपनी रोज़मर्रा की स्थितियों में कानून को समझें।',
  },
];

export default function OnboardingScreen({ onComplete }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const goToSlide = (index) => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
      setCurrentSlide(index);
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    });
  };

  const handleNext = () => {
    if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1);
  };

  const slide = slides[currentSlide];

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={G.onboarding}
        locations={G.onboardingLocations}
        start={gradientStart}
        end={gradientEnd}
        style={StyleSheet.absoluteFillObject}
      />
      <LinearGradient
        colors={['rgba(99,102,241,0.25)', 'transparent', 'rgba(251,146,60,0.18)']}
        start={gradientStartBottom}
        end={gradientEndTop}
        style={StyleSheet.absoluteFillObject}
      />
      <StatusBar barStyle="light-content" />
      <TouchableOpacity style={styles.skipBtn} onPress={onComplete}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <Animated.View style={[styles.slideContent, { opacity: fadeAnim }]}>
        <LinearGradient
          colors={['rgba(255,255,255,0.2)', 'rgba(30,27,75,0.5)']}
          start={gradientStart}
          end={gradientEnd}
          style={styles.glassCard}
        >
        <View style={styles.emojiCircle}>
          <LinearGradient
            colors={['rgba(255,107,0,0.35)', 'rgba(255,140,51,0.12)']}
            style={StyleSheet.absoluteFillObject}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Text style={styles.emoji}>{slide.emoji}</Text>
        </View>
        <Text style={styles.title}>{slide.title_en}</Text>
        <Text style={styles.titleHi}>{slide.title_hi}</Text>
        <Text style={styles.desc}>{slide.desc_en}</Text>
        <Text style={styles.descHi}>{slide.desc_hi}</Text>
        </LinearGradient>
      </Animated.View>

      <View style={styles.dotsContainer}>
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === currentSlide && styles.dotActive]} />
        ))}
      </View>

      {currentSlide < slides.length - 1 ? (
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.8}>
          <LinearGradient colors={G.sunset} locations={G.sunsetLocations} start={gradientStart} end={gradientEnd} style={styles.nextBtnGrad}>
            <Text style={styles.nextBtnText}>Next →</Text>
          </LinearGradient>
        </TouchableOpacity>
      ) : (
        <View>
          <View style={styles.disclaimerBox}>
            <Text style={styles.disclaimerTitle}>⚠️ Disclaimer</Text>
            <Text style={styles.disclaimerText}>
              This app provides general legal information for awareness only. It is not a substitute for professional legal advice. Laws may be amended — always verify with official sources.
            </Text>
            <Text style={styles.disclaimerTextHi}>
              यह ऐप केवल जागरूकता के लिए सामान्य कानूनी जानकारी प्रदान करता है। यह पेशेवर कानूनी सलाह का विकल्प नहीं है।
            </Text>
          </View>
          <TouchableOpacity style={styles.nextBtn} onPress={onComplete} activeOpacity={0.8}>
            <LinearGradient colors={G.sunset} locations={G.sunsetLocations} start={gradientStart} end={gradientEnd} style={styles.nextBtnGrad}>
              <Text style={styles.nextBtnText}>I Understand — Get Started ✓</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  glassCard: {
    width: width - 40,
    borderRadius: 28,
    paddingVertical: 28,
    paddingHorizontal: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    overflow: 'hidden',
  },
  skipBtn: { position: 'absolute', top: 50, right: 24 },
  skipText: { color: 'rgba(255,255,255,0.6)', fontSize: 16 },
  slideContent: { alignItems: 'center', marginBottom: 40 },
  emojiCircle: {
    width: 112, height: 112, borderRadius: 56,
    justifyContent: 'center', alignItems: 'center', marginBottom: 24,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', overflow: 'hidden',
  },
  emoji: { fontSize: 50 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFF', textAlign: 'center' },
  titleHi: { fontSize: 22, fontWeight: '700', color: '#FF6B00', textAlign: 'center', marginTop: 4 },
  desc: { fontSize: 15, color: 'rgba(255,255,255,0.75)', textAlign: 'center', marginTop: 16, lineHeight: 22 },
  descHi: { fontSize: 14, color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 8, lineHeight: 22 },
  dotsContainer: { flexDirection: 'row', marginBottom: 30 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: 4 },
  dotActive: { width: 24, backgroundColor: '#FF6B00' },
  nextBtn: { width: width - 48 },
  nextBtnGrad: {
    padding: 17, borderRadius: 18, alignItems: 'center',
    shadowColor: '#EA580C', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  nextBtnText: { color: '#FFF', fontSize: 17, fontWeight: '700' },
  disclaimerBox: {
    backgroundColor: 'rgba(255,107,0,0.1)', borderRadius: 12, padding: 16,
    marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,107,0,0.2)',
  },
  disclaimerTitle: { color: '#FF6B00', fontSize: 16, fontWeight: '700', marginBottom: 8 },
  disclaimerText: { color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 19 },
  disclaimerTextHi: { color: 'rgba(255,255,255,0.5)', fontSize: 12, lineHeight: 18, marginTop: 8 },
});
