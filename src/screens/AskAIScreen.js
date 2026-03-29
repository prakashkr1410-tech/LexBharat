import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView,
  Platform, StatusBar, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../context/LanguageContext';
import { G, gradientStart, gradientEnd } from '../theme/gradients';

const SYSTEM_PROMPT = `You are Kanoon Saathi, a friendly Indian legal guide for common citizens. Answer only questions related to Indian laws. Use simple, easy-to-understand language. Always add a disclaimer: 'This is general legal information, not legal advice. Consult a lawyer for your specific case.' Never give advice on pending court cases. Cite the relevant Act and Section number when possible. If the user asks in Hindi, respond in Hindi. If the user asks in English, respond in English.`;

const SUGGESTED_QUESTIONS = [
  { en: "What are my rights if police arrest me?", hi: "अगर पुलिस मुझे गिरफ्तार करे तो मेरे क्या अधिकार हैं?" },
  { en: "How do I file a consumer complaint?", hi: "उपभोक्ता शिकायत कैसे दर्ज करें?" },
  { en: "What is the process to get bail?", hi: "जमानत पाने की प्रक्रिया क्या है?" },
  { en: "Can I get a copy of my FIR?", hi: "क्या मुझे FIR की कॉपी मिल सकती है?" },
  { en: "What are the grounds for divorce?", hi: "तलाक के आधार क्या हैं?" },
  { en: "How to file an RTI application?", hi: "RTI आवेदन कैसे दायर करें?" },
];

export default function AskAIScreen() {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef(null);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    setInput('');

    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const apiMessages = [
        { role: 'user', content: SYSTEM_PROMPT },
        { role: 'assistant', content: 'Understood. I am Kanoon Saathi, ready to help with Indian legal questions in simple language.' },
        ...newMessages.map(m => ({ role: m.role, content: m.content })),
      ];

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'YOUR_ANTHROPIC_API_KEY',
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1024,
          messages: apiMessages,
        }),
      });

      const data = await response.json();
      const aiReply = data.content?.[0]?.text || t(
        'Sorry, I could not process your question. Please try again.',
        'क्षमा करें, मैं आपके प्रश्न को संसाधित नहीं कर सका। कृपया पुनः प्रयास करें।'
      );

      setMessages([...newMessages, { role: 'assistant', content: aiReply }]);
    } catch (error) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: t(
            '⚠️ Unable to connect to AI service. Please check your internet connection and API key configuration, then try again.',
            '⚠️ AI सेवा से कनेक्ट नहीं हो पा रहा। कृपया अपना इंटरनेट कनेक्शन और API कुंजी कॉन्फ़िगरेशन जांचें, फिर पुनः प्रयास करें।'
          ),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.role === 'user';
    return (
      <View style={[styles.msgRow, isUser && styles.msgRowUser]}>
        {!isUser && (
          <LinearGradient colors={G.indigoCard} locations={G.indigoCardLocations} style={styles.aiAvatar}>
            <Text style={{ fontSize: 16 }}>⚖️</Text>
          </LinearGradient>
        )}
        {isUser ? (
          <LinearGradient
            colors={G.chatUser}
            locations={G.chatUserLocations}
            start={gradientStart}
            end={gradientEnd}
            style={[styles.msgBubble, styles.userBubble]}
          >
            <Text style={[styles.msgText, styles.userMsgText]}>{item.content}</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.msgBubble, styles.aiBubble]}>
            <Text style={styles.msgText}>{item.content}</Text>
          </View>
        )}
      </View>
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
        <Text style={styles.headerTitle}>🤖 {t('Ask Kanoon Saathi', 'कानून साथी से पूछें')}</Text>
        <Text style={styles.headerSub}>{t('Ask your legal questions in English or Hindi', 'अपने कानूनी सवाल अंग्रेज़ी या हिन्दी में पूछें')}</Text>
      </LinearGradient>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {messages.length === 0 ? (
          <View style={styles.emptyChat}>
            <LinearGradient
              colors={['rgba(99,102,241,0.2)', 'rgba(26,35,126,0.15)']}
              style={styles.emptyIcon}
              start={gradientStart}
              end={gradientEnd}
            >
              <Text style={{ fontSize: 48 }}>⚖️</Text>
            </LinearGradient>
            <Text style={styles.emptyTitle}>{t('Hello! I\'m Kanoon Saathi', 'नमस्ते! मैं कानून साथी हूं')}</Text>
            <Text style={styles.emptySubtitle}>
              {t('Ask me any question about Indian laws', 'मुझसे भारतीय कानूनों के बारे में कोई भी सवाल पूछें')}
            </Text>
            <Text style={styles.suggestedLabel}>{t('Try asking:', 'पूछकर देखें:')}</Text>
            {SUGGESTED_QUESTIONS.map((q, i) => (
              <TouchableOpacity
                key={i}
                style={styles.suggestedBtnOuter}
                onPress={() => sendMessage(language === 'en' ? q.en : q.hi)}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={['rgba(26,35,126,0.12)', 'rgba(99,102,241,0.08)']}
                  start={gradientStart}
                  end={gradientEnd}
                  style={styles.suggestedBtn}
                >
                  <Text style={styles.suggestedText}>{language === 'en' ? q.en : q.hi}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(_, i) => i.toString()}
            renderItem={renderMessage}
            contentContainerStyle={styles.chatList}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
        )}

        {isLoading && (
          <View style={styles.typingIndicator}>
            <ActivityIndicator size="small" color="#FF6B00" />
            <Text style={styles.typingText}>{t('Kanoon Saathi is thinking...', 'कानून साथी सोच रहा है...')}</Text>
          </View>
        )}

        <LinearGradient colors={['rgba(255,255,255,0.98)', '#F1F4FD']} style={styles.inputRow}>
          <TextInput
            style={styles.textInput}
            placeholder={t('Type your legal question...', 'अपना कानूनी सवाल लिखें...')}
            placeholderTextColor="#999"
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendBtnWrap, !input.trim() && styles.sendBtnDisabled]}
            onPress={() => sendMessage()}
            disabled={!input.trim() || isLoading}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={input.trim() && !isLoading ? G.sendBtn : ['#CBD5E1', '#94A3B8']}
              start={gradientStart}
              end={gradientEnd}
              style={styles.sendBtn}
            >
              <Ionicons name="send" size={20} color="#FFF" />
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF1FA' },
  header: {
    paddingTop: 52, paddingBottom: 18, paddingHorizontal: 20,
    borderBottomLeftRadius: 24, borderBottomRightRadius: 24,
    shadowColor: '#0A1026', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.22, shadowRadius: 16, elevation: 10,
  },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#FFF' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 6, lineHeight: 18 },
  chatList: { padding: 16 },
  msgRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-end' },
  msgRowUser: { justifyContent: 'flex-end' },
  aiAvatar: {
    width: 36, height: 36, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center', marginRight: 8,
    shadowColor: '#1E1B4B', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 3,
  },
  msgBubble: { maxWidth: '78%', borderRadius: 18, padding: 14 },
  userBubble: { borderBottomRightRadius: 5 },
  aiBubble: {
    backgroundColor: 'rgba(255,255,255,0.95)', borderBottomLeftRadius: 5,
    borderWidth: 1, borderColor: 'rgba(226,232,255,0.9)',
    shadowColor: '#1E3A8A', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2,
  },
  msgText: { fontSize: 15, color: '#333', lineHeight: 22 },
  userMsgText: { color: '#FFF' },
  emptyChat: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyIcon: {
    width: 88, height: 88, borderRadius: 44,
    justifyContent: 'center', alignItems: 'center', marginBottom: 18,
    borderWidth: 2, borderColor: 'rgba(99,102,241,0.35)', overflow: 'hidden',
  },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: '#1A237E', marginBottom: 6 },
  emptySubtitle: { fontSize: 14, color: '#888', textAlign: 'center', marginBottom: 20 },
  suggestedLabel: { fontSize: 14, fontWeight: '700', color: '#FF6B00', marginBottom: 8 },
  suggestedBtnOuter: { width: '100%', maxWidth: 400, marginBottom: 8, borderRadius: 14, overflow: 'hidden' },
  suggestedBtn: { paddingVertical: 14, paddingHorizontal: 16, width: '100%', borderWidth: 1, borderColor: 'rgba(99,102,241,0.22)', borderRadius: 14 },
  suggestedText: { fontSize: 14, color: '#1A237E', fontWeight: '600', lineHeight: 20 },
  typingIndicator: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20,
    paddingVertical: 8, gap: 8,
  },
  typingText: { fontSize: 13, color: '#FF6B00', fontWeight: '600' },
  inputRow: {
    flexDirection: 'row', alignItems: 'flex-end', padding: 12,
    borderTopWidth: 1, borderTopColor: 'rgba(148,163,184,0.35)', gap: 10,
  },
  textInput: {
    flex: 1, fontSize: 15, color: '#1E293B', maxHeight: 100,
    backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 22, paddingHorizontal: 16,
    paddingVertical: 11, borderWidth: 1, borderColor: 'rgba(226,232,255,0.9)',
  },
  sendBtnWrap: { borderRadius: 24, overflow: 'hidden' },
  sendBtn: {
    width: 48, height: 48, borderRadius: 24,
    justifyContent: 'center', alignItems: 'center',
  },
  sendBtnDisabled: { opacity: 0.45 },
});
