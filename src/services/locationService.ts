import * as Location from 'expo-location';

export interface LocationCoords {
  latitude: number;
  longitude: number;
  speedKmh: number;
}

export const requestPermissions = async (): Promise<boolean> => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === 'granted';
};

export const getCurrentPosition = async (): Promise<LocationCoords | null> => {
  try {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    const speed = location.coords.speed ?? 0;
    const speedKmh = speed >= 0 ? speed * 3.6 : 0;
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      speedKmh,
    };
  } catch {
    return null;
  }
};

export const watchPosition = (
  callback: (coords: LocationCoords) => void,
  intervalMs: number = 5000
): (() => void) => {
  let subscription: Location.LocationSubscription | null = null;
  let cancelled = false;

  Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      timeInterval: intervalMs,
      distanceInterval: 0,
    },
    (location) => {
      if (cancelled) return;
      const speed = location.coords.speed ?? 0;
      const speedKmh = speed >= 0 ? speed * 3.6 : 0;
      callback({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        speedKmh,
      });
    }
  ).then((sub) => {
    if (cancelled) {
      sub.remove();
    } else {
      subscription = sub;
    }
  });

  return () => {
    cancelled = true;
    subscription?.remove();
    subscription = null;
  };
};
