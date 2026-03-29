import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';

export default function CategoryLawsScreen({ route, navigation }) {
  const { category } = route.params;
  const { language, t } = useLanguage();
  const { laws: allLaws } = useAppData();
  const laws = allLaws.filter((l) => l.category === category.id);

  const renderLaw = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('LawDetail', { law: item })}
    >
      <View style={[styles.catTag, { backgroundColor: category.color + '18' }]}>
        <Text style={[styles.catTagText, { color: category.color }]}>
          {language === 'en' ? category.label_en : category.label_hi}
        </Text>
      </View>
      <Text style={styles.lawName}>
        {language === 'en' ? item.name_en : item.name_hi}
      </Text>
      <Text style={styles.lawSummary} numberOfLines={2}>
        {language === 'en' ? item.summary_en : item.summary_hi}
      </Text>
      <View style={styles.readMore}>
        <Text style={styles.readMoreText}>{t('View Details', 'विवरण देखें')}</Text>
        <Ionicons name="chevron-forward" size={16} color="#FF6B00" />
      </View>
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
      <StatusBar barStyle="light-content" backgroundColor={category.color} />
      <LinearGradient
        colors={[category.color, category.color + 'E6', '#312E81', '#1A237E']}
        locations={[0, 0.35, 0.72, 1]}
        start={gradientStart}
        end={gradientEnd}
        style={styles.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.emoji}>{category.emoji}</Text>
        <Text style={styles.headerTitle}>
          {language === 'en' ? category.label_en : category.label_hi}
        </Text>
        <Text style={styles.headerSub}>
          {laws.length} {t('Laws', 'कानून')}
        </Text>
      </LinearGradient>
      <FlatList
        data={laws}
        keyExtractor={(item) => item.id}
        renderItem={renderLaw}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>{t('No laws in this category yet', 'इस श्रेणी में अभी कोई कानून नहीं')}</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FA' },
  header: {
    paddingTop: 52, paddingBottom: 28, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    shadowColor: '#0A1026', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.22, shadowRadius: 16, elevation: 10,
  },
  backBtn: { marginBottom: 12 },
  emoji: { fontSize: 36, marginBottom: 8 },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#FFF' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.86)', marginTop: 4 },
  list: { padding: 16 },
  card: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: '#E9ECF4', elevation: 2,
    shadowColor: '#101B45', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 5,
  },
  catTag: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 10 },
  catTagText: { fontSize: 11, fontWeight: '700' },
  lawName: { fontSize: 17, fontWeight: '700', color: '#1A237E', marginBottom: 6, lineHeight: 24 },
  lawSummary: { fontSize: 14, color: '#556284', lineHeight: 20 },
  readMore: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 4 },
  readMoreText: { color: '#FF6B00', fontWeight: '700', fontSize: 14 },
  empty: { alignItems: 'center', marginTop: 40 },
  emptyText: { color: '#8A94AF', fontSize: 15 },
});
