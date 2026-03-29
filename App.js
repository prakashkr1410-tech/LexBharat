import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageProvider } from './src/context/LanguageContext';
import { AppDataProvider } from './src/context/AppDataContext';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';

export default function App() {
  const [appState, setAppState] = useState('splash'); // splash | onboarding | ready

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    try {
      const hasOnboarded = await AsyncStorage.getItem('has_onboarded');
      if (hasOnboarded === 'true') {
        // Show splash briefly then go to app
        setAppState('splash_returning');
      }
    } catch (e) {
      console.log('Error checking onboarding:', e);
    }
  };

  const handleSplashFinish = () => {
    if (appState === 'splash_returning') {
      setAppState('ready');
    } else {
      setAppState('onboarding');
    }
  };

  const handleOnboardingComplete = async () => {
    try {
      await AsyncStorage.setItem('has_onboarded', 'true');
    } catch (e) {}
    setAppState('ready');
  };

  if (appState === 'splash' || appState === 'splash_returning') {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  if (appState === 'onboarding') {
    return (
      <LanguageProvider>
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <AppDataProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </AppDataProvider>
    </LanguageProvider>
  );
}
