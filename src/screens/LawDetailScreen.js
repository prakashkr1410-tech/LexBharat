import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';
import { useAppData } from '../context/AppDataContext';

export default function LawDetailScreen({ route, navigation }) {
  const { law } = route.params;
  const { language, t } = useLanguage();
  const { categories } = useAppData();
  const category = categories.find((c) => c.id === law.category);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={G.pageMesh}
        locations={G.pageMeshLocations}
        start={gradientStart}
        end={gradientEnd}
        style={StyleSheet.absoluteFillObject}
      />
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <LinearGradient
        colors={G.header}
        locations={G.headerLocations}
        start={gradientStart}
        end={gradientEnd}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        {category && (
          <View style={[styles.catTag, { backgroundColor: category.color + '30' }]}>
            <Text style={{ color: '#FFF', fontSize: 12, fontWeight: '600' }}>
              {category.emoji} {language === 'en' ? category.label_en : category.label_hi}
            </Text>
          </View>
        )}
        <Text style={styles.title}>{language === 'en' ? law.name_en : law.name_hi}</Text>
        <Text style={styles.subtitle}>{language === 'hi' ? law.name_en : law.name_hi}</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📋 {t('Summary', 'सारांश')}</Text>
          <Text style={styles.cardText}>
            {language === 'en' ? law.summary_en : law.summary_hi}
          </Text>
        </View>

        {/* Key Sections */}
        {law.key_sections && law.key_sections.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📌 {t('Key Sections', 'मुख्य धाराएं')}</Text>
            {law.key_sections.map((sec, i) => (
              <View key={i} style={styles.sectionItem}>
                <LinearGradient
                  colors={G.sunset}
                  locations={G.sunsetLocations}
                  start={gradientStart}
                  end={gradientEnd}
                  style={styles.sectionBadge}
                >
                  <Text style={styles.sectionBadgeText}>{sec.section}</Text>
                </LinearGradient>
                <Text style={styles.sectionTitle}>
                  {language === 'en' ? sec.title_en : sec.title_hi}
                </Text>
                <Text style={styles.sectionExplanation}>
                  {language === 'en' ? sec.explanation_en : sec.explanation_hi}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Practical Tip */}
        <LinearGradient
          colors={['rgba(255,107,0,0.18)', 'rgba(99,102,241,0.1)']}
          start={gradientStart}
          end={gradientEnd}
          style={styles.tipCard}
        >
          <Text style={styles.tipTitle}>💡 {t('What This Means For You', 'आपके लिए इसका क्या मतलब है')}</Text>
          <Text style={styles.tipText}>
            {language === 'en' ? law.practical_tip_en : law.practical_tip_hi}
          </Text>
        </LinearGradient>

        {/* Tags */}
        {law.tags && (
          <View style={styles.tagsContainer}>
            {law.tags.map((tag, i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Ionicons name="information-circle" size={18} color="#FF6B00" />
          <Text style={styles.disclaimerText}>
            {t(
              'This app provides general legal information for awareness only. It is not a substitute for professional legal advice. Laws may be amended — always verify with official sources.',
              'यह ऐप केवल जागरूकता के लिए सामान्य कानूनी जानकारी प्रदान करता है। यह पेशेवर कानूनी सलाह का विकल्प नहीं है। कानून संशोधित हो सकते हैं — हमेशा आधिकारिक स्रोतों से सत्यापित करें।'
            )}
          </Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FA' },
  header: {
    paddingTop: 52, paddingBottom: 26, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    shadowColor: '#0A1026', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 10,
  },
  backBtn: { marginBottom: 12 },
  catTag: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: '900', color: '#FFF', lineHeight: 28 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.72)', marginTop: 6, lineHeight: 20 },
  scroll: { flex: 1, paddingHorizontal: 16 },
  scrollContent: { paddingTop: 16, paddingBottom: 20 },
  card: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 14,
    borderWidth: 1, borderColor: '#E9ECF4', elevation: 2,
    shadowColor: '#101B45', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 5,
  },
  cardTitle: { fontSize: 18, fontWeight: '800', color: '#1A237E', marginBottom: 12 },
  cardText: { fontSize: 15, color: '#435171', lineHeight: 24 },
  sectionItem: { marginBottom: 16, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#EEF1F8' },
  sectionBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 8 },
  sectionBadgeText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A237E', marginBottom: 6, lineHeight: 22 },
  sectionExplanation: { fontSize: 14, color: '#556284', lineHeight: 22 },
  tipCard: {
    borderRadius: 14, padding: 18, marginBottom: 14,
    borderWidth: 1, borderColor: '#FF6B0030',
  },
  tipTitle: { fontSize: 16, fontWeight: '800', color: '#FF6B00', marginBottom: 8 },
  tipText: { fontSize: 15, color: '#4D5A79', lineHeight: 24 },
  tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  tag: { backgroundColor: '#E8EAF6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, borderWidth: 1, borderColor: '#DCE3F5' },
  tagText: { fontSize: 12, color: '#1A237E', fontWeight: '600' },
  disclaimer: {
    flexDirection: 'row', backgroundColor: '#FFF3E0', borderRadius: 12,
    padding: 14, gap: 10, alignItems: 'flex-start',
  },
  disclaimerText: { flex: 1, fontSize: 12, color: '#E65100', lineHeight: 18 },
});
