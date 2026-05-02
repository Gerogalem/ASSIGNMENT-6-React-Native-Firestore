import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyB65z1QDLjwH8ZuOFV7WAKD6BRub8u-YI8',
  authDomain: 'adv-jg.firebaseapp.com',
  projectId: 'adv-jg',
  storageBucket: 'adv-jg.firebasestorage.app',
  messagingSenderId: '672733004562',
  appId: '1:672733004562:web:f3eb0dc2d6db976c6d69cb',
  measurementId: 'G-0GKZB6SECG',
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);