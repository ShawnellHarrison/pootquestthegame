import { initializeApp, getApps, getApp, FirebaseOptions } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function initializeFirebase() {
  if (getApps().length > 0) {
    return getApp();
  }

  const app = initializeApp(firebaseConfig);

  // In a real app, you would not connect to emulators in production.
  if (process.env.NODE_ENV === 'development') {
    const auth = getAuth(app);
    // connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });

    const db = getFirestore(app);
    // connectFirestoreEmulator(db, '127.0.0.1', 8080);
    
    const storage = getStorage(app);
    // connectStorageEmulator(storage, '127.0.0.1', 9199);
  }

  return app;
}

const app = initializeFirebase();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
