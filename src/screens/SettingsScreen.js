import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar, Linking, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLanguage } from '../context/LanguageContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';

export default function SettingsScreen() {
  const { language, toggleLanguage, t } = useLanguage();

  const clearSearchHistory = async () => {
    Alert.alert(
      t('Clear Search History', 'खोज इतिहास साफ़ करें'),
      t('Are you sure you want to clear all recent searches?', 'क्या आप सभी हाल की खोजें साफ़ करना चाहते हैं?'),
      [
        { text: t('Cancel', 'रद्द करें'), style: 'cancel' },
        {
          text: t('Clear', 'साफ़ करें'),
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('recent_searches');
            Alert.alert('✓', t('Search history cleared', 'खोज इतिहास साफ़ हो गया'));
          },
        },
      ]
    );
  };

  const SettingItem = ({ icon, title, subtitle, onPress, rightElement }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.settingIcon}>
        <Ionicons name={icon} size={22} color="#1A237E" />
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSub}>{subtitle}</Text>}
      </View>
      {rightElement || <Ionicons name="chevron-forward" size={18} color="#CCC" />}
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
        <Text style={styles.headerTitle}>⚙️ {t('Settings', 'सेटिंग्स')}</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Language Section */}
        <Text style={styles.sectionLabel}>{t('LANGUAGE', 'भाषा')}</Text>
        <View style={styles.card}>
          <SettingItem
            icon="language"
            title={t('App Language', 'ऐप की भाषा')}
            subtitle={language === 'en' ? 'English' : 'हिन्दी'}
            onPress={toggleLanguage}
            rightElement={
              <TouchableOpacity onPress={toggleLanguage} activeOpacity={0.85}>
                <LinearGradient colors={G.sunset} locations={G.sunsetLocations} start={gradientStart} end={gradientEnd} style={styles.langBtn}>
                  <Text style={styles.langBtnText}>{language === 'en' ? 'हिं' : 'EN'}</Text>
                </LinearGradient>
              </TouchableOpacity>
            }
          />
        </View>

        {/* General Section */}
        <Text style={styles.sectionLabel}>{t('GENERAL', 'सामान्य')}</Text>
        <View style={styles.card}>
          <SettingItem
            icon="trash-outline"
            title={t('Clear Search History', 'खोज इतिहास साफ़ करें')}
            subtitle={t('Remove all recent searches', 'सभी हाल की खोजें हटाएं')}
            onPress={clearSearchHistory}
          />
        </View>

        {/* About Section */}
        <Text style={styles.sectionLabel}>{t('ABOUT', 'के बारे में')}</Text>
        <View style={styles.card}>
          <SettingItem
            icon="information-circle-outline"
            title={t('About Kanoon Saathi', 'कानून साथी के बारे में')}
            subtitle={t('Version 1.0.0', 'संस्करण 1.0.0')}
          />
          <SettingItem
            icon="shield-checkmark-outline"
            title={t('Privacy Policy', 'गोपनीयता नीति')}
          />
          <SettingItem
            icon="document-text-outline"
            title={t('Terms of Use', 'उपयोग की शर्तें')}
          />
          <SettingItem
            icon="chatbox-outline"
            title={t('Send Feedback', 'प्रतिक्रिया भेजें')}
            subtitle={t('Help us improve', 'हमें बेहतर बनाने में मदद करें')}
            onPress={() => Linking.openURL('mailto:feedback@kanoonsaathi.app')}
          />
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimerCard}>
          <Ionicons name="warning-outline" size={20} color="#FF6B00" />
          <Text style={styles.disclaimerText}>
            {t(
              'This app provides general legal information for awareness only. It is not a substitute for professional legal advice. Laws may be amended — always verify with official sources.',
              'यह ऐप केवल जागरूकता के लिए सामान्य कानूनी जानकारी प्रदान करता है। यह पेशेवर कानूनी सलाह का विकल्प नहीं है।'
            )}
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>⚖️ {t('Kanoon Saathi', 'कानून साथी')}</Text>
          <Text style={styles.footerSub}>{t('Know Your Rights, Know Your Laws', 'अपने अधिकार जानें, अपने कानून जानें')}</Text>
          <Text style={styles.footerVersion}>v1.0.0</Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FA' },
  header: {
    paddingTop: 52, paddingBottom: 22, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    shadowColor: '#0A1026', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 16, elevation: 10,
  },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#FFF' },
  scroll: { flex: 1 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: '#888', marginLeft: 20, marginTop: 20, marginBottom: 8, letterSpacing: 1 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.96)', marginHorizontal: 16, borderRadius: 18,
    borderWidth: 1, borderColor: '#E9ECF4', elevation: 3,
    shadowColor: '#1E3A8A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10,
  },
  settingItem: {
    flexDirection: 'row', alignItems: 'center', padding: 16,
    borderBottomWidth: 0.5, borderBottomColor: '#F0F0F0',
  },
  settingIcon: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: '#E8EAF6',
    justifyContent: 'center', alignItems: 'center',
  },
  settingContent: { flex: 1, marginLeft: 14 },
  settingTitle: { fontSize: 15, fontWeight: '600', color: '#333' },
  settingSub: { fontSize: 12, color: '#888', marginTop: 2 },
  langBtn: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 18,
    shadowColor: '#EA580C', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 6, elevation: 4,
  },
  langBtnText: { color: '#FFF', fontWeight: '800', fontSize: 13 },
  disclaimerCard: {
    flexDirection: 'row', backgroundColor: '#FFF3E0', borderRadius: 14,
    padding: 16, marginHorizontal: 16, marginTop: 20, gap: 10, alignItems: 'flex-start',
  },
  disclaimerText: { flex: 1, fontSize: 12, color: '#E65100', lineHeight: 18 },
  footer: { alignItems: 'center', marginTop: 30 },
  footerText: { fontSize: 18, fontWeight: '800', color: '#1A237E' },
  footerSub: { fontSize: 12, color: '#888', marginTop: 4 },
  footerVersion: { fontSize: 11, color: '#CCC', marginTop: 8 },
});
