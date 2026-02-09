import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCEJ4psgpVwxjrHqJSpHdM40LhU-Xenk24',
  authDomain: 'smartstop-app.firebaseapp.com',
  projectId: 'smartstop-app',
  storageBucket: 'smartstop-app.firebasestorage.app',
  messagingSenderId: '548980624481',
  appId: '1:548980624481:android:5ac59749d77d13230a6e20',
};

const app: FirebaseApp = initializeApp(firebaseConfig);
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
