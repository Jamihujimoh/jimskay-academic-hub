import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  doc,
  enableNetwork,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

function createFirestoreClient(): Firestore {
  const isBrowser = typeof window !== 'undefined';
  if (!isBrowser) {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
  try {
    // Long-polling prevents WebChannel streaming stalls/10s timeouts inside
    // sandboxed preview iframes, strict proxies, and unstable mobile networks.
    return initializeFirestore(
      app,
      {
        experimentalForceLongPolling: true,
        experimentalLongPollingOptions: { timeoutSeconds: 15 },
        ignoreUndefinedProperties: true,
      },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db = createFirestoreClient();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

let connectionChecked = false;
let onlineListenerAttached = false;

function isOfflineOrUnavailable(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const msg = error.message.toLowerCase();
  return (
    msg.includes('the client is offline') ||
    msg.includes('could not reach cloud firestore backend') ||
    msg.includes('unavailable')
  );
}

export async function testConnection(isRetry = false): Promise<void> {
  if (connectionChecked && !isRetry) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    if (!onlineListenerAttached && typeof window !== 'undefined') {
      onlineListenerAttached = true;
      window.addEventListener(
        'online',
        () => {
          onlineListenerAttached = false;
          void enableNetwork(db).catch(() => {});
          void testConnection(true);
        },
        { once: true }
      );
    }
    return;
  }

  connectionChecked = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (!isOfflineOrUnavailable(error)) return;

    if (!isRetry) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      try {
        await enableNetwork(db);
      } catch {
        // ignore enableNetwork errors when retrying
      }
      await testConnection(true);
      return;
    }

    console.warn(
      'Firestore backend could not be reached right now (continuing with local/cached data until connection resumes).',
      error instanceof Error ? error.message : String(error)
    );
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}
