
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SavedProvider } from './src/context/SavedContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </SavedProvider>
    </SafeAreaProvider>
  );
}
