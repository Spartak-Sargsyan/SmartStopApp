import { useMemo } from 'react';

export interface StopCoords {
  lat: number;
  lng: number;
}

const STUB_STOPS: Record<string, StopCoords> = {
  stop1: { lat: 55.7558, lng: 37.6173 },
  stop2: { lat: 55.7522, lng: 37.6156 },
};

export const useEta = (
  currentLat: number,
  currentLng: number,
  speedKmh: number,
  stopId: string = 'stop1'
): number => {
  return useMemo(
    () => getEtaMinutes(currentLat, currentLng, speedKmh, stopId),
    [currentLat, currentLng, speedKmh, stopId]
  );
};

const getDistanceKm = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const toRad = (deg: number): number => (deg * Math.PI) / 180;

export const getEtaMinutes = (
  currentLat: number,
  currentLng: number,
  speedKmh: number,
  stopId?: string
): number => {
  const stop = STUB_STOPS[stopId ?? 'stop1'] ?? STUB_STOPS.stop1;
  const distanceKm = getDistanceKm(currentLat, currentLng, stop.lat, stop.lng);
  if (speedKmh <= 0) return 0;
  return (distanceKm / speedKmh) * 60;
};
