import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {
  requestPermissions,
  getCurrentPosition,
  watchPosition,
} from '../services/locationService';
import { updateLiveLocation } from '../services/firestoreService';
import { useEta } from '../hooks/useEta';

interface Props {
  gazelNumber: string;
  onLogout: () => void;
}

export default function TrackingScreen({ gazelNumber, onLogout }: Props) {
  const [coords, setCoords] = useState<{
    lat: number;
    lng: number;
    speedKmh: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  const etaMinutes = useEta(
    coords?.lat ?? 0,
    coords?.lng ?? 0,
    coords?.speedKmh ?? 0
  );

  useEffect(() => {
    const start = async () => {
      const granted = await requestPermissions();
      if (!granted) {
        setError('Доступ к геолокации запрещён');
        return;
      }

      const initial = await getCurrentPosition();
      if (initial) {
        setCoords({
          lat: initial.latitude,
          lng: initial.longitude,
          speedKmh: initial.speedKmh,
        });
      }

      unsubscribeRef.current = watchPosition(
        (loc) =>
          setCoords({
            lat: loc.latitude,
            lng: loc.longitude,
            speedKmh: loc.speedKmh,
          }),
        5000
      );
    };

    start();
    return () => unsubscribeRef.current?.();
  }, []);

  useEffect(() => {
    if (!coords || !gazelNumber) return;

    updateLiveLocation(gazelNumber, {
      lat: coords.lat,
      lng: coords.lng,
      speedKmh: coords.speedKmh,
      updatedAt: Date.now(),
    }).catch((e) => {
      console.warn('Firestore update failed:', e);
    });
  }, [coords, gazelNumber]);

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={styles.logoutText}>Выйти</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!coords) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loadingText}>Получение координат...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.label}>Газель №{gazelNumber}</Text>
        <Text style={styles.coords}>
          {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}
        </Text>
        <Text style={styles.speed}>Скорость: {coords.speedKmh.toFixed(1)} км/ч</Text>
        <Text style={styles.eta}>ETA до остановки: ~{Math.round(etaMinutes)} мин</Text>
      </View>
      <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
        <Text style={styles.logoutText}>Выйти</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  info: {
    marginBottom: 24,
  },
  label: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  coords: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  speed: {
    fontSize: 16,
    marginBottom: 4,
  },
  eta: {
    fontSize: 16,
    color: '#2196F3',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  error: {
    fontSize: 16,
    color: '#d32f2f',
    marginBottom: 24,
  },
  logoutBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#f44336',
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
  },
});
