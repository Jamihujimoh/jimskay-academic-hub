import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import {
  browserPopupRedirectResolver,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreErrors';
import { fetchPlatformSettings, readCachedPlatformSettings, resolveUserRole } from '../lib/firestoreService';
import { PLATFORM_DEFAULTS } from '../lib/platformConfig';
import type { PlatformSettings, PortalMode, UserProfile, UserRole } from '../types/academic';

interface AuthActionResult {
  ok: boolean;
  message?: string;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfile | null;
  role: UserRole;
  portalMode: PortalMode;
  setPortalMode: (mode: PortalMode) => void;
  platformSettings: PlatformSettings;
  refreshPlatformSettings: (override?: PlatformSettings) => Promise<void>;
  refreshProfile: () => Promise<void>;
  signInWithGoogle: () => Promise<AuthActionResult>;
  signInWithEmail: (email: string, password: string) => Promise<AuthActionResult>;
  registerWithEmail: (fullName: string, email: string, password: string) => Promise<AuthActionResult>;
  sendPasswordReset: (email: string) => Promise<AuthActionResult>;
  resendVerificationEmail: () => Promise<AuthActionResult>;
  signOut: () => Promise<void>;
  updateProfileFields: (patch: Partial<UserProfile>) => Promise<void>;
  deleteAccountData: () => Promise<void>;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  authError: string | null;
  isPopupAuthError: boolean;
  googleLoading: boolean;
  clearAuthError: () => void;
  getIdToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function getFirebaseAuthCode(err: unknown): string {
  return typeof err === 'object' && err !== null && 'code' in err
    ? String((err as { code?: unknown }).code || '')
    : '';
}

function isEmbeddedInIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function mapFirebaseAuthError(err: unknown): string {
  const code = getFirebaseAuthCode(err);
  switch (code) {
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not yet enabled in Firebase Console. Open Authentication → Sign-in method to enable it.';
    case 'auth/popup-closed-by-user':
      return isEmbeddedInIframe()
        ? 'The Google sign-in window closed before completing. Embedded preview frames and strict browser cookie/popup settings often interrupt Google popups — click "Open in New Tab" below to sign in with Google, or use Email & Password here.'
        : 'The Google sign-in popup was closed before completing. Please allow popups/third-party cookies for this site and try again, or use Email & Password.';
    case 'auth/cancelled-popup-request':
      return 'Another sign-in window is already open. Please finish or close it and try again.';
    case 'auth/popup-blocked':
      return isEmbeddedInIframe()
        ? 'Your browser blocked the Google sign-in popup inside this preview frame. Click "Open in New Tab" below to sign in with Google, or allow popups.'
        : 'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method. Please sign in with your email and password.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for Google sign-in in Firebase Console. Add it under Authentication → Settings → Authorized domains.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact an administrator.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please check your credentials and try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Switch to Sign In or reset your password.';
    case 'auth/weak-password':
      return 'Password is too weak. Use at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and retry.';
    default:
      return err instanceof Error ? err.message : 'Authentication could not be completed.';
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [role, setRole] = useState<UserRole>('student');
  const [portalMode, setPortalMode] = useState<PortalMode>('student');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isPopupAuthError, setIsPopupAuthError] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const googleInFlightRef = useRef(false);
  const profileSyncPromisesRef = useRef<Map<string, Promise<void>>>(new Map());
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(() =>
    readCachedPlatformSettings()
  );

  const THEME_STORAGE_KEY = 'jimskay_theme_v2';

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      return 'dark';
    } catch {
      return 'dark';
    }
  });
  const themeRef = useRef<'light' | 'dark'>(theme);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: 'light' | 'dark' = themeRef.current === 'dark' ? 'light' : 'dark';
    themeRef.current = next;
    setTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    const current = auth.currentUser;
    if (current) {
      updateDoc(doc(db, 'users', current.uid), {
        themePreference: next,
        updatedAt: serverTimestamp(),
      }).catch(() => {});
      setProfile((prev) => (prev ? { ...prev, themePreference: next } : prev));
    }
  }, []);

  const refreshPlatformSettings = useCallback(async (override?: PlatformSettings) => {
    if (override) {
      setPlatformSettings(override);
      return;
    }
    const settings = await fetchPlatformSettings();
    setPlatformSettings(settings);
  }, []);

  const loadOrCreateProfile = useCallback(async (u: User, fallbackDisplayName?: string) => {
    const existing = profileSyncPromisesRef.current.get(u.uid);
    if (existing) {
      await existing;
      return;
    }
    const task = (async () => {
      const resolvedRole = await resolveUserRole(u.uid, u.email, u.emailVerified);
      setRole(resolvedRole);
      const ref = doc(db, 'users', u.uid);
      try {
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          const now = new Date();
          const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
          if (data.lastStudyDate !== todayIso) {
            updateDoc(ref, {
              lastStudyDate: todayIso,
              updatedAt: serverTimestamp(),
            }).catch(() => {});
            setProfile({ ...data, lastStudyDate: todayIso });
          } else {
            setProfile(data);
          }
        } else {
          const initial: Omit<UserProfile, 'createdAt' | 'updatedAt'> = {
            uid: u.uid,
            displayName: (fallbackDisplayName || u.displayName || u.email?.split('@')[0] || 'Student').slice(0, 100),
            email: (u.email || '').slice(0, 160),
            photoURL: (u.photoURL || '').slice(0, 500),
            role: resolvedRole === 'admin' ? 'admin' : 'student',
            institution: PLATFORM_DEFAULTS.defaultInstitution,
            faculty: 'Faculty of Technology',
            department: '',
            level: PLATFORM_DEFAULTS.defaultLevel,
            semester: PLATFORM_DEFAULTS.defaultSemester,
            session: PLATFORM_DEFAULTS.defaultSession,
            registeredCourses: [],
            onboardingCompleted: false,
            consentAccepted: false,
            weeklyStudyGoalMinutes: 300,
            studyTimeMinutes: 0,
            streakDays: 0,
            notificationsEnabled: true,
            themePreference: themeRef.current,
          };
          await setDoc(ref, {
            ...initial,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setProfile({ ...initial });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${u.uid}`);
      }
    })();

    profileSyncPromisesRef.current.set(u.uid, task);
    try {
      await task;
    } finally {
      profileSyncPromisesRef.current.delete(u.uid);
    }
  }, []);

  useEffect(() => {
    void refreshPlatformSettings();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      void refreshPlatformSettings();
      if (nextUser) {
        try {
          await loadOrCreateProfile(nextUser);
        } catch (err) {
          console.error('Profile sync error:', err);
          setAuthError('Unable to load your profile right now. Please refresh or try again.');
        }
      } else {
        setProfile(null);
        setRole('student');
        setPortalMode('student');
      }
      setAuthReady(true);
    });
    return unsub;
  }, [loadOrCreateProfile, refreshPlatformSettings]);

  const signInWithGoogle = useCallback(async (): Promise<AuthActionResult> => {
    if (googleInFlightRef.current) {
      return { ok: false };
    }
    googleInFlightRef.current = true;
    setGoogleLoading(true);
    setAuthError(null);
    setIsPopupAuthError(false);
    try {
      const cred = await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
      await loadOrCreateProfile(cred.user);
      return { ok: true };
    } catch (err) {
      const code = getFirebaseAuthCode(err);
      // Chrome/Firefox inside iframes can fire popup-closed-by-user right as auth finishes.
      if (code === 'auth/popup-closed-by-user') {
        await new Promise((resolve) => setTimeout(resolve, 450));
        if (auth.currentUser) {
          await loadOrCreateProfile(auth.currentUser);
          return { ok: true };
        }
      }
      const isPopupCode =
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/popup-blocked' ||
        code === 'auth/cancelled-popup-request';
      console.warn('Google sign-in failed:', code || 'unknown', err);
      const msg = mapFirebaseAuthError(err);
      setIsPopupAuthError(isPopupCode);
      setAuthError(msg);
      return { ok: false, message: msg };
    } finally {
      googleInFlightRef.current = false;
      setGoogleLoading(false);
    }
  }, [loadOrCreateProfile]);

  const signInWithEmail = useCallback(async (email: string, password: string): Promise<AuthActionResult> => {
    setAuthError(null);
    setIsPopupAuthError(false);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return { ok: true };
    } catch (err) {
      const msg = mapFirebaseAuthError(err);
      setAuthError(msg);
      return { ok: false, message: msg };
    }
  }, []);

  const registerWithEmail = useCallback(
    async (fullName: string, email: string, password: string): Promise<AuthActionResult> => {
      setAuthError(null);
      const cleanName = fullName.trim();
      const cleanEmail = email.trim();
      if (!cleanEmail) {
        const msg = 'Please enter your email address.';
        setAuthError(msg);
        return { ok: false, message: msg };
      }
      if (password.length < 6) {
        const msg = 'Password must be at least 6 characters long.';
        setAuthError(msg);
        return { ok: false, message: msg };
      }
      try {
        const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
        if (cleanName) {
          await updateProfile(cred.user, { displayName: cleanName }).catch(() => {});
        }
        await loadOrCreateProfile(cred.user, cleanName || undefined);
        sendEmailVerification(cred.user).catch(() => {});
        return {
          ok: true,
          message: 'Account created! Complete your faculty, department, and course registration to continue.',
        };
      } catch (err) {
        const msg = mapFirebaseAuthError(err);
        setAuthError(msg);
        return { ok: false, message: msg };
      }
    },
    [loadOrCreateProfile]
  );

  const sendPasswordReset = useCallback(async (email: string): Promise<AuthActionResult> => {
    setAuthError(null);
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      const msg = 'Enter your registered email address to receive a password reset link.';
      setAuthError(msg);
      return { ok: false, message: msg };
    }
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      return {
        ok: true,
        message: 'If an account matches that email, a password reset link has been sent.',
      };
    } catch (err) {
      const msg = mapFirebaseAuthError(err);
      setAuthError(msg);
      return { ok: false, message: msg };
    }
  }, []);

  const resendVerificationEmail = useCallback(async (): Promise<AuthActionResult> => {
    if (!auth.currentUser) {
      return { ok: false, message: 'Please sign in first.' };
    }
    try {
      await sendEmailVerification(auth.currentUser);
      return { ok: true, message: 'Verification email sent. Check your inbox and spam folder.' };
    } catch (err) {
      return { ok: false, message: mapFirebaseAuthError(err) };
    }
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
    setPortalMode('student');
  }, []);

  const refreshProfile = useCallback(async () => {
    const current = auth.currentUser || user;
    if (!current) return;
    try {
      await current.reload();
      await current.getIdToken(true);
    } catch {
      // ignore transient reload failures
    }
    const refreshed = auth.currentUser || current;
    setUser(refreshed);
    await loadOrCreateProfile(refreshed);
  }, [user, loadOrCreateProfile]);

  const updateProfileFields = useCallback(
    async (patch: Partial<UserProfile>) => {
      if (!user || !profile) return;
      const ref = doc(db, 'users', user.uid);
      const allowedKeys: Array<keyof UserProfile> = [
        'displayName',
        'photoURL',
        'institution',
        'college',
        'faculty',
        'department',
        'level',
        'semester',
        'session',
        'registeredCourses',
        'onboardingCompleted',
        'consentAccepted',
        'weeklyStudyGoalMinutes',
        'studyTimeMinutes',
        'streakDays',
        'lastStudyDate',
        'notificationsEnabled',
        'themePreference',
      ];
      const safePatch: Record<string, unknown> = { updatedAt: serverTimestamp() };
      for (const k of allowedKeys) {
        if (patch[k] !== undefined) {
          safePatch[k] = patch[k];
        }
      }
      try {
        await updateDoc(ref, safePatch);
        if (typeof patch.displayName === 'string' && patch.displayName.trim() && auth.currentUser) {
          updateProfile(auth.currentUser, { displayName: patch.displayName.trim() }).catch(() => {});
        }
        setProfile({ ...profile, ...patch });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, profile]
  );

  const deleteAccountData = useCallback(async () => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid));
      await firebaseSignOut(auth);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${user.uid}`);
    }
  }, [user]);

  const getIdToken = useCallback(async (): Promise<string | null> => {
    if (!auth.currentUser) return null;
    try {
      return await auth.currentUser.getIdToken();
    } catch {
      return null;
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        profile,
        role,
        portalMode,
        setPortalMode,
        platformSettings,
        refreshPlatformSettings,
        refreshProfile,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        sendPasswordReset,
        resendVerificationEmail,
        signOut,
        updateProfileFields,
        deleteAccountData,
        theme,
        toggleTheme,
        authError,
        isPopupAuthError,
        googleLoading,
        clearAuthError: () => {
          setAuthError(null);
          setIsPopupAuthError(false);
        },
        getIdToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
