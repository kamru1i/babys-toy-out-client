import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env.VITE_appId,
};

if (import.meta.env.DEV && !firebaseConfig.apiKey) {
  console.warn(
    "Firebase apiKey is missing. Copy .env.example to .env.local and fill in your VITE_* Firebase config values."
  );
}

const app = initializeApp(firebaseConfig);

export default app;
