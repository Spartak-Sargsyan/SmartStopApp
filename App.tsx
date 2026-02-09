import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { subscribeToAuth } from './src/services/authService';
import LoginScreen from './src/screens/LoginScreen';
import GazelNumberScreen from './src/screens/GazelNumberScreen';
import TrackingScreen from './src/screens/TrackingScreen';
import { signOut } from './src/services/authService';

export default function App() {
  const [user, setUser] = useState<{ uid: string } | null>(null);
  const [gazelNumber, setGazelNumber] = useState<string | null>(null);

  useEffect(() => {
    return subscribeToAuth((u) => setUser(u ?? null));
  }, []);

  const handleLogout = async () => {
    await signOut();
    setGazelNumber(null);
  };

  if (!user) {
    return (
      <SafeAreaProvider>
        <LoginScreen />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    );
  }

  if (!gazelNumber) {
    return (
      <SafeAreaProvider>
        <GazelNumberScreen onSelect={setGazelNumber} />
        <StatusBar style="auto" />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <TrackingScreen gazelNumber={gazelNumber} onLogout={handleLogout} />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
