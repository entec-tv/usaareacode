import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getAnalytics, isSupported, logEvent, type Analytics } from "firebase/analytics";
import { firebaseConfig, isFirebaseConfigured } from "./firebase-config";

export { firebaseConfig, isFirebaseConfigured };

let app: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured) return null;
  if (!app) app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return app;
}

export function getDb(): Firestore | null {
  const a = getFirebaseApp();
  if (!a) return null;
  if (!dbInstance) dbInstance = getFirestore(a);
  return dbInstance;
}

export async function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined" || !isFirebaseConfigured) return null;
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => {
        const a = getFirebaseApp();
        if (supported && a) {
          return getAnalytics(a);
        }
        return null;
      })
      .catch(() => null);
  }
  return analyticsPromise;
}

/**
 * Safely logs an event to Firebase Analytics without blocking or throwing errors during SSR.
 */
export function trackAnalyticsEvent(eventName: string, params?: Record<string, any>) {
  if (typeof window === "undefined") return;
  getFirebaseAnalytics()
    .then((analytics) => {
      if (analytics) {
        logEvent(analytics, eventName, params);
      }
    })
    .catch(() => {});
}

export class FirebaseNotConfiguredError extends Error {
  constructor() {
    super("Firebase is not configured yet. Add your project keys in src/lib/firebase.ts or .env.local.");
    this.name = "FirebaseNotConfiguredError";
  }
}

export function requireDb(): Firestore {
  const db = getDb();
  if (!db) throw new FirebaseNotConfiguredError();
  return db;
}

