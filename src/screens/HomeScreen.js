import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const { language, toggleLanguage, t } = useLanguage();
  const { laws, categories } = useAppData();
  const [lawOfDay, setLawOfDay] = useState(null);

  useEffect(() => {
    if (!laws.length) return;
    const dayIndex = new Date().getDate() % laws.length;
    setLawOfDay(laws[dayIndex]);
  }, [laws]);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={G.pageMesh}
        locations={G.pageMeshLocations}
        start={gradientStart}
        end={gradientEnd}
        style={StyleSheet.absoluteFillObject}
      />
      <StatusBar barStyle="light-content" backgroundColor="#1A237E" />
      <LinearGradient
        colors={G.header}
        locations={G.headerLocations}
        start={gradientStart}
        end={gradientEnd}
        style={styles.header}
      >
        <View style={styles.tricolor}>
          <View style={[styles.stripe, { backgroundColor: '#FF9933' }]} />
          <View style={[styles.stripe, { backgroundColor: '#FFF' }]} />
          <View style={[styles.stripe, { backgroundColor: '#138808' }]} />
        </View>
        <View style={styles.headerRow}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.appTitle}>⚖️ {t('Kanoon Saathi', 'कानून साथी')}</Text>
            <Text style={styles.tagline}>{t('Know Your Rights, Know Your Laws', 'अपने अधिकार जानें, अपने कानून जानें')}</Text>
          </View>
          <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage} activeOpacity={0.7}>
            <Text style={styles.langText}>{language === 'en' ? 'हिं' : 'EN'}</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Featured Law of the Day */}
        {lawOfDay && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('LawDetail', { law: lawOfDay })}
          >
            <LinearGradient
              colors={G.sunset}
              locations={G.sunsetLocations}
              start={gradientStart}
              end={gradientEnd}
              style={styles.featuredCard}
            >
              <Text style={styles.featuredLabel}>🌟 {t('Law of the Day', 'आज का कानून')}</Text>
              <Text style={styles.featuredTitle}>
                {language === 'en' ? lawOfDay.name_en : lawOfDay.name_hi}
              </Text>
              <Text style={styles.featuredSummary} numberOfLines={2}>
                {language === 'en' ? lawOfDay.summary_en : lawOfDay.summary_hi}
              </Text>
              <View style={styles.readMore}>
                <Text style={styles.readMoreText}>{t('Read details', 'विवरण पढ़ें')} →</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Quick Access Categories */}
        <Text style={styles.sectionTitle}>{t('Browse by Category', 'श्रेणी के अनुसार ब्राउज़ करें')}</Text>
        <View style={styles.grid}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.gridItem}
              activeOpacity={0.75}
              onPress={() => navigation.navigate('Browse', { screen: 'CategoryLaws', params: { category: cat } })}
            >
              <View style={[styles.gridIconBox, { backgroundColor: cat.color + '18' }]}>
                <Text style={styles.gridEmoji}>{cat.emoji}</Text>
              </View>
              <Text style={styles.gridLabel} numberOfLines={2}>
                {language === 'en' ? cat.label_en : cat.label_hi}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>{t('Quick Actions', 'त्वरित कार्य')}</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.qaCard} onPress={() => navigation.navigate('Search')} activeOpacity={0.8}>
            <LinearGradient
              colors={G.indigoCard}
              locations={G.indigoCardLocations}
              start={gradientStart}
              end={gradientEnd}
              style={styles.qaGrad}
            >
              <Ionicons name="search" size={24} color="#FDE68A" />
              <Text style={[styles.qaText, { color: '#FFF' }]}>{t('Search Laws', 'कानून खोजें')}</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.qaCard} onPress={() => navigation.navigate('AskAI')} activeOpacity={0.8}>
            <LinearGradient
              colors={G.sunset}
              locations={G.sunsetLocations}
              start={gradientStart}
              end={gradientEnd}
              style={styles.qaGrad}
            >
              <Ionicons name="chatbubbles" size={24} color="#FFF" />
              <Text style={[styles.qaText, { color: '#FFF' }]}>{t('Ask AI', 'AI से पूछें')}</Text>
            </LinearGradient>
          </TouchableOpacity>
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
    shadowColor: '#0A1026', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.25, shadowRadius: 20, elevation: 12,
  },
  tricolor: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', height: 3 },
  stripe: { flex: 1 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appTitle: { fontSize: 25, fontWeight: '900', color: '#FFF' },
  tagline: { fontSize: 13, color: 'rgba(255,255,255,0.72)', marginTop: 4, lineHeight: 18 },
  langToggle: {
    backgroundColor: 'rgba(255,255,255,0.14)', paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: 22, borderWidth: 1, borderColor: 'rgba(255,255,255,0.35)',
    overflow: 'hidden',
  },
  langText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  scroll: { flex: 1, paddingHorizontal: 16 },
  scrollContent: { paddingTop: 16, paddingBottom: 18 },
  featuredCard: {
    borderRadius: 18, padding: 20, marginBottom: 22, elevation: 5,
    shadowColor: '#9A4100', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 10,
  },
  featuredLabel: { fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: '600', marginBottom: 6 },
  featuredTitle: { fontSize: 21, fontWeight: '800', color: '#FFF', marginBottom: 8, lineHeight: 28 },
  featuredSummary: { fontSize: 14, color: 'rgba(255,255,255,0.85)', lineHeight: 20 },
  readMore: { marginTop: 12 },
  readMoreText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontSize: 19, fontWeight: '800', color: '#16214D', marginBottom: 14, marginTop: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridItem: {
    width: (width - 48) / 2, backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 18,
    paddingVertical: 16, paddingHorizontal: 12, marginBottom: 12, alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)', elevation: 3, shadowColor: '#1E3A8A', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12, shadowRadius: 10,
  },
  gridIconBox: { width: 54, height: 54, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  gridEmoji: { fontSize: 26 },
  gridLabel: { fontSize: 13, fontWeight: '700', color: '#25315B', textAlign: 'center', lineHeight: 18 },
  quickActions: { flexDirection: 'row', gap: 12, marginBottom: 6 },
  qaCard: { flex: 1 },
  qaGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    padding: 16, borderRadius: 18, gap: 8, minHeight: 56,
    shadowColor: '#1E1B4B', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.2, shadowRadius: 10, elevation: 6,
  },
  qaText: { fontSize: 15, fontWeight: '800', color: '#FF6B00', letterSpacing: 0.2 },
});
