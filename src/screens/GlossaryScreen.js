import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, StatusBar, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';
import { useAppData } from '../context/AppDataContext';

export default function GlossaryScreen() {
  const { language, t } = useLanguage();
  const { glossary: glossaryData } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTerm, setSelectedTerm] = useState(null);

  const filteredTerms = useMemo(() => {
    if (!glossaryData?.length) return [];
    if (!searchQuery.trim()) return glossaryData;
    const q = searchQuery.toLowerCase();
    return glossaryData.filter(
      (g) =>
        g.term_en.toLowerCase().includes(q) ||
        g.term_hi.includes(searchQuery) ||
        g.def_en.toLowerCase().includes(q)
    );
  }, [searchQuery, glossaryData]);

  const renderTerm = ({ item }) => (
    <TouchableOpacity style={styles.termCard} activeOpacity={0.8} onPress={() => setSelectedTerm(item)}>
      <View style={styles.termHeader}>
        <LinearGradient
          colors={G.indigoCard}
          locations={G.indigoCardLocations}
          start={gradientStart}
          end={gradientEnd}
          style={styles.letterBadge}
        >
          <Text style={styles.letterText}>{item.term_en[0]}</Text>
        </LinearGradient>
        <View style={styles.termNames}>
          <Text style={styles.termEn}>{item.term_en}</Text>
          <Text style={styles.termHi}>{item.term_hi}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#CCC" />
      </View>
      <Text style={styles.termDef} numberOfLines={2}>
        {language === 'en' ? item.def_en : item.def_hi}
      </Text>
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
        <Text style={styles.headerTitle}>📖 {t('Legal Glossary', 'कानूनी शब्दावली')}</Text>
        <Text style={styles.headerSub}>{glossaryData?.length || 0} {t('Terms', 'शब्द')}</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder={t('Search terms...', 'शब्द खोजें...')}
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </LinearGradient>

      <FlatList
        data={filteredTerms}
        keyExtractor={(item) => item.id}
        renderItem={renderTerm}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="book-outline" size={48} color="#CCC" />
            <Text style={styles.emptyText}>{t('No terms found', 'कोई शब्द नहीं मिला')}</Text>
          </View>
        }
      />

      {/* Term Detail Modal */}
      <Modal visible={!!selectedTerm} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <LinearGradient
              colors={G.indigoCard}
              locations={G.indigoCardLocations}
              start={gradientStart}
              end={gradientEnd}
              style={styles.modalTopBar}
            >
              <Text style={styles.modalTopBarText}>{t('Term details', 'शब्द विवरण')}</Text>
              <TouchableOpacity onPress={() => setSelectedTerm(null)} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
                <Ionicons name="close" size={24} color="#FFF" />
              </TouchableOpacity>
            </LinearGradient>
            {selectedTerm && (
              <View style={styles.modalBody}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitleEn}>{selectedTerm.term_en}</Text>
                  <Text style={styles.modalTitleHi}>{selectedTerm.term_hi}</Text>
                </View>

                <View style={styles.defSection}>
                  <Text style={styles.defLabel}>{t('Definition (English)', 'परिभाषा (अंग्रेज़ी)')}</Text>
                  <Text style={styles.defText}>{selectedTerm.def_en}</Text>
                </View>

                <View style={styles.defSection}>
                  <Text style={styles.defLabel}>{t('Definition (Hindi)', 'परिभाषा (हिन्दी)')}</Text>
                  <Text style={styles.defText}>{selectedTerm.def_hi}</Text>
                </View>

                <LinearGradient colors={['rgba(255,107,0,0.14)', 'rgba(99,102,241,0.08)']} style={styles.exampleBox} start={gradientStart} end={gradientEnd}>
                  <Text style={styles.exampleLabel}>💡 {t('Example in Everyday Life', 'रोज़मर्रा के जीवन में उदाहरण')}</Text>
                  <Text style={styles.exampleText}>
                    {language === 'en' ? selectedTerm.example_en : selectedTerm.example_hi}
                  </Text>
                </LinearGradient>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FA' },
  header: {
    paddingTop: 52, paddingBottom: 18, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    shadowColor: '#0A1026', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 10,
  },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#FFF' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4, marginBottom: 14 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, gap: 8,
  },
  searchInput: { flex: 1, fontSize: 15, color: '#FFF' },
  list: { padding: 16 },
  termCard: {
    backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 16, padding: 16, marginBottom: 11,
    borderWidth: 1, borderColor: '#E9ECF4', elevation: 2,
    shadowColor: '#101B45', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 5,
  },
  termHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  letterBadge: {
    width: 40, height: 40, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', overflow: 'hidden',
  },
  letterText: { fontSize: 16, fontWeight: '800', color: '#FFF' },
  termNames: { flex: 1, marginLeft: 12 },
  termEn: { fontSize: 16, fontWeight: '700', color: '#1A237E' },
  termHi: { fontSize: 13, color: '#FF6B00', fontWeight: '600', marginTop: 1 },
  termDef: { fontSize: 13, color: '#666', lineHeight: 19 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { fontSize: 15, color: '#999', marginTop: 10 },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    maxHeight: '80%', overflow: 'hidden',
  },
  modalTopBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 16, paddingHorizontal: 20,
  },
  modalTopBarText: { fontSize: 17, fontWeight: '800', color: '#FFF' },
  modalBody: { padding: 24, paddingTop: 20 },
  modalHeader: { marginBottom: 20 },
  modalTitleEn: { fontSize: 26, fontWeight: '900', color: '#1A237E' },
  modalTitleHi: { fontSize: 20, fontWeight: '700', color: '#FF6B00', marginTop: 4 },
  defSection: { marginBottom: 16 },
  defLabel: { fontSize: 13, fontWeight: '700', color: '#888', marginBottom: 4, textTransform: 'uppercase' },
  defText: { fontSize: 15, color: '#444', lineHeight: 23 },
  exampleBox: {
    borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#FF6B0020',
  },
  exampleLabel: { fontSize: 14, fontWeight: '700', color: '#FF6B00', marginBottom: 8 },
  exampleText: { fontSize: 14, color: '#555', lineHeight: 22 },
});
