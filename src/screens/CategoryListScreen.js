import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from '../context/LanguageContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';
import { useAppData } from '../context/AppDataContext';

export default function CategoryListScreen({ navigation }) {
  const { language, t } = useLanguage();
  const { categories, laws } = useAppData();

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('CategoryLaws', { category: item })}
    >
      <View style={[styles.iconBox, { backgroundColor: item.color + '18' }]}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>
          {language === 'en' ? item.label_en : item.label_hi}
        </Text>
        <Text style={styles.cardSubtitle}>
          {language === 'hi' ? item.label_en : item.label_hi}
        </Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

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
        <Text style={styles.headerTitle}>{t('Browse Laws', 'कानून ब्राउज़ करें')}</Text>
        <Text style={styles.headerSub}>
          {categories.length} {t('Categories', 'श्रेणियां')} • {laws.length} {t('Laws', 'कानून')}
        </Text>
      </LinearGradient>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategory}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#FFF' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  list: { padding: 16 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 16, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: '#E9ECF4', elevation: 2,
    shadowColor: '#101B45', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 5,
  },
  iconBox: { width: 54, height: 54, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  emoji: { fontSize: 26 },
  cardContent: { flex: 1, marginLeft: 14 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1A237E', lineHeight: 22 },
  cardSubtitle: { fontSize: 12, color: '#667299', marginTop: 3, lineHeight: 17 },
  arrow: { fontSize: 24, color: '#A8B0C7', fontWeight: '300' },
});
