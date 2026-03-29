import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Fuse from 'fuse.js';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';

export default function SearchScreen({ navigation }) {
  const { language, t } = useLanguage();
  const { laws, categories } = useAppData();
  const fuse = useMemo(
    () =>
      new Fuse(laws, {
        keys: ['name_en', 'name_hi', 'summary_en', 'summary_hi', 'tags', 'practical_tip_en', 'practical_tip_hi'],
        threshold: 0.4,
        includeScore: true,
      }),
    [laws]
  );
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => { loadRecentSearches(); }, []);

  const loadRecentSearches = async () => {
    try {
      const saved = await AsyncStorage.getItem('recent_searches');
      if (saved) setRecentSearches(JSON.parse(saved));
    } catch (e) {}
  };

  const saveSearch = async (term) => {
    try {
      const updated = [term, ...recentSearches.filter(s => s !== term)].slice(0, 10);
      setRecentSearches(updated);
      await AsyncStorage.setItem('recent_searches', JSON.stringify(updated));
    } catch (e) {}
  };

  const handleSearch = useCallback((text) => {
    setQuery(text);
    if (text.trim().length < 2) { setResults([]); return; }
    saveSearch(text.trim());
    let searchResults = fuse.search(text).map(r => r.item);
    if (selectedCategory) {
      searchResults = searchResults.filter(l => l.category === selectedCategory);
    }
    setResults(searchResults);
  }, [selectedCategory, fuse]);

  const renderResult = ({ item }) => {
    const cat = categories.find(c => c.id === item.category);
    return (
      <TouchableOpacity
        style={styles.resultCard}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('LawDetail', { law: item })}
      >
        <View style={styles.resultRow}>
          {cat && (
            <View style={[styles.catBadge, { backgroundColor: cat.color + '18' }]}>
              <Text style={[styles.catBadgeText, { color: cat.color }]}>{cat.emoji} {language === 'en' ? cat.label_en : cat.label_hi}</Text>
            </View>
          )}
        </View>
        <Text style={styles.resultTitle}>{language === 'en' ? item.name_en : item.name_hi}</Text>
        <Text style={styles.resultSummary} numberOfLines={2}>
          {language === 'en' ? item.summary_en : item.summary_hi}
        </Text>
      </TouchableOpacity>
    );
  };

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
        <Text style={styles.headerTitle}>{t('Search Laws', 'कानून खोजें')}</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder={t('Search by keyword, act name...', 'कीवर्ड, अधिनियम नाम से खोजें...')}
            placeholderTextColor="#999"
            value={query}
            onChangeText={handleSearch}
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(''); setResults([]); }}>
              <Ionicons name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* Category filter chips */}
      <View style={styles.chipsRow}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[{ id: null, label_en: 'All', label_hi: 'सभी' }, ...categories]}
          keyExtractor={(item) => item.id || 'all'}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, selectedCategory === item.id && styles.chipActive]}
              onPress={() => { setSelectedCategory(item.id); if (query) handleSearch(query); }}
            >
              <Text style={[styles.chipText, selectedCategory === item.id && styles.chipTextActive]}>
                {item.emoji ? item.emoji + ' ' : ''}{language === 'en' ? item.label_en : item.label_hi}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
        />
      </View>

      {query.length >= 2 && (
        <Text style={styles.resultsCount}>
          {results.length} {t('results found', 'परिणाम मिले')}
        </Text>
      )}

      {query.length < 2 ? (
        <View style={styles.recentContainer}>
          {recentSearches.length > 0 && (
            <>
              <Text style={styles.recentTitle}>{t('Recent Searches', 'हाल की खोजें')}</Text>
              {recentSearches.map((s, i) => (
                <TouchableOpacity key={i} style={styles.recentItem} onPress={() => handleSearch(s)}>
                  <Ionicons name="time-outline" size={18} color="#999" />
                  <Text style={styles.recentText}>{s}</Text>
                </TouchableOpacity>
              ))}
            </>
          )}
          <View style={styles.suggestBox}>
            <Text style={styles.suggestTitle}>{t('Try searching for', 'खोजकर देखें')}</Text>
            {['FIR', 'Consumer complaint', 'Bail', 'RTI', 'Divorce'].map((s, i) => (
              <TouchableOpacity key={i} style={styles.suggestChip} onPress={() => handleSearch(s)}>
                <Text style={styles.suggestChipText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={renderResult}
          contentContainerStyle={{ padding: 16 }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="search" size={48} color="#CCC" />
              <Text style={styles.emptyText}>{t('No laws found', 'कोई कानून नहीं मिला')}</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FA' },
  header: {
    paddingTop: 52, paddingBottom: 20, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    shadowColor: '#0A1026', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 10,
  },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#FFF', marginBottom: 14 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    borderRadius: 14, paddingHorizontal: 14, paddingVertical: 11, gap: 10,
    borderWidth: 1, borderColor: '#E6EAF6',
  },
  searchInput: { flex: 1, fontSize: 15, color: '#243158' },
  chipsRow: {},
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#FFF', marginRight: 8, borderWidth: 1, borderColor: '#E0E4EF',
  },
  chipActive: { backgroundColor: '#1A237E', borderColor: '#1A237E' },
  chipText: { fontSize: 13, color: '#4B5A82', fontWeight: '700' },
  chipTextActive: { color: '#FFF' },
  resultsCount: {
    paddingHorizontal: 16, fontSize: 12, color: '#667299',
    fontWeight: '700', marginBottom: 2,
  },
  resultCard: {
    backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 11,
    borderWidth: 1, borderColor: '#E9ECF4', elevation: 2,
    shadowColor: '#101B45', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07, shadowRadius: 5,
  },
  resultRow: { flexDirection: 'row', marginBottom: 6 },
  catBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  catBadgeText: { fontSize: 11, fontWeight: '600' },
  resultTitle: { fontSize: 16, fontWeight: '700', color: '#1A237E', marginBottom: 6, lineHeight: 22 },
  resultSummary: { fontSize: 13, color: '#556284', lineHeight: 20 },
  recentContainer: { padding: 16 },
  recentTitle: { fontSize: 16, fontWeight: '700', color: '#1A237E', marginBottom: 10 },
  recentItem: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#ECEFF6' },
  recentText: { fontSize: 14, color: '#475474' },
  suggestBox: { marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  suggestTitle: { fontSize: 14, fontWeight: '700', color: '#667299', width: '100%', marginBottom: 4 },
  suggestChip: { backgroundColor: '#E8EAF6', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#DCE3F5' },
  suggestChipText: { fontSize: 13, color: '#1A237E', fontWeight: '600' },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyText: { fontSize: 15, color: '#8A94AF', marginTop: 10 },
});
