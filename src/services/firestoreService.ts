import { doc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

export interface LocationData {
  lat: number;
  lng: number;
  speedKmh: number;
  updatedAt: number;
}

export const updateLiveLocation = async (
  gazelNumber: string,
  data: LocationData,
): Promise<void> => {
  await setDoc(doc(db, 'liveLocations', `gazel_${gazelNumber}`), data);
};
