import { initializeApp } from 'firebase/app';
// 1. เปลี่ยนการ import จาก getAuth เป็น initializeAuth และ getReactNativePersistence
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyD4th1fGUqah1XOwtFVN_wvoMAbH16_Yzo",
  authDomain: "gaming-gear-store-4b535.firebaseapp.com",
  databaseURL: "https://gaming-gear-store-4b535-default-rtdb.firebaseio.com",
  projectId: "gaming-gear-store-4b535",
  storageBucket: "gaming-gear-store-4b535.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);

// 2. เปลี่ยนบรรทัดนี้เพื่อกำหนด Persistence ให้เก็บบนเครื่องผ่าน AsyncStorage
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});