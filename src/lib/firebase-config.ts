// Firebase project config with no SDK import, so any page can check
// isFirebaseConfigured without bundling the Firebase SDK.

export const firebaseConfig = {
  apiKey:
    import.meta.env["VITE_FIREBASE_API_KEY"] ?? "AIzaSyCmoHHtvl8pL4Jip3FPfCMkwkDtDe34bDI",
  authDomain:
    import.meta.env["VITE_FIREBASE_AUTH_DOMAIN"] ?? "en-tec-area-codes.firebaseapp.com",
  projectId: import.meta.env["VITE_FIREBASE_PROJECT_ID"] ?? "en-tec-area-codes",
  storageBucket:
    import.meta.env["VITE_FIREBASE_STORAGE_BUCKET"] ?? "en-tec-area-codes.firebasestorage.app",
  messagingSenderId:
    import.meta.env["VITE_FIREBASE_MESSAGING_SENDER_ID"] ?? "262536268781",
  appId:
    import.meta.env["VITE_FIREBASE_APP_ID"] ?? "1:262536268781:web:b2acdc96cab2390660b5e4",
};

export const isFirebaseConfigured =
  Boolean(firebaseConfig.apiKey) && Boolean(firebaseConfig.projectId);
