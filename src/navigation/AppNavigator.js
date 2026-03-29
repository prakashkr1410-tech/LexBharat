import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLanguage } from '../context/LanguageContext';
import { G } from '../theme/gradients';

import HomeScreen from '../screens/HomeScreen';
import CategoryListScreen from '../screens/CategoryListScreen';
import CategoryLawsScreen from '../screens/CategoryLawsScreen';
import LawDetailScreen from '../screens/LawDetailScreen';
import SearchScreen from '../screens/SearchScreen';
import AskAIScreen from '../screens/AskAIScreen';
import GlossaryScreen from '../screens/GlossaryScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="LawDetail" component={LawDetailScreen} />
    </Stack.Navigator>
  );
}

function BrowseStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CategoryList" component={CategoryListScreen} />
      <Stack.Screen name="CategoryLaws" component={CategoryLawsScreen} />
      <Stack.Screen name="LawDetail" component={LawDetailScreen} />
    </Stack.Navigator>
  );
}

function SearchStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SearchMain" component={SearchScreen} />
      <Stack.Screen name="LawDetail" component={LawDetailScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Browse') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Search') iconName = focused ? 'search' : 'search-outline';
          else if (route.name === 'AskAI') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          else if (route.name === 'Glossary') iconName = focused ? 'book' : 'book-outline';
          return <Ionicons name={iconName} size={22} color={color} />;
        },
        tabBarActiveTintColor: '#FF6B00',
        tabBarInactiveTintColor: '#7A8194',
        tabBarBackground: () => (
          <View style={StyleSheet.absoluteFill}>
            <LinearGradient
              colors={G.tabBar}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={StyleSheet.absoluteFillObject}
            />
          </View>
        ),
        tabBarStyle: {
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          elevation: 16,
          shadowColor: '#0A1026',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.12,
          shadowRadius: 14,
          height: 66,
          paddingBottom: 10,
          paddingTop: 8,
          paddingHorizontal: 6,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
        },
        tabBarItemStyle: {
          borderRadius: 12,
          marginHorizontal: 2,
          marginTop: 2,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700', paddingBottom: 2 },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{ tabBarLabel: t('Home', 'होम') }} />
      <Tab.Screen name="Browse" component={BrowseStack} options={{ tabBarLabel: t('Browse', 'ब्राउज़') }} />
      <Tab.Screen name="Search" component={SearchStack} options={{ tabBarLabel: t('Search', 'खोजें') }} />
      <Tab.Screen name="AskAI" component={AskAIScreen} options={{ tabBarLabel: t('Ask AI', 'AI पूछें') }} />
      <Tab.Screen name="Glossary" component={GlossaryScreen} options={{ tabBarLabel: t('Glossary', 'शब्दावली') }} />
    </Tab.Navigator>
  );
}
