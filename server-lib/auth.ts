import crypto from 'crypto';
import firebaseAppletConfig from '../firebase-applet-config.json' with { type: 'json' };

interface FirebaseAppletConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

const firebaseConfig: FirebaseAppletConfig = firebaseAppletConfig;

const BOOTSTRAPPED_ADMIN_EMAIL = 'jimohjamihu6@gmail.com';

export interface VerifiedUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  idToken: string;
  role: 'student' | 'lecturer' | 'admin';
}

// --- Auth Verification via Firebase Identity Toolkit & Firestore REST ---

async function firestoreDocExists(collection: string, docId: string, idToken: string): Promise<boolean> {
  if (!firebaseConfig.projectId || !firebaseConfig.firestoreDatabaseId) return false;
  const safeId = encodeURIComponent(docId);
  const url = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents/${collection}/${safeId}`;
  try {
    const resp = await fetch(url, {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    return resp.ok;
  } catch {
    return false;
  }
}

const TOKEN_CACHE_TTL_MS = 60_000;
const TOKEN_CACHE_MAX = 200;
const verifiedTokenCache = new Map<string, { user: VerifiedUser; expiresAt: number }>();

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function getCachedToken(key: string, requireRole: boolean): VerifiedUser | null {
  const entry = verifiedTokenCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    verifiedTokenCache.delete(key);
    return null;
  }
  if (requireRole && !entry.user.role) return null;
  return entry.user;
}

function setCachedToken(key: string, user: VerifiedUser): void {
  if (verifiedTokenCache.size >= TOKEN_CACHE_MAX) {
    const oldestKey = verifiedTokenCache.keys().next().value;
    if (oldestKey) verifiedTokenCache.delete(oldestKey);
  }
  verifiedTokenCache.set(key, { user, expiresAt: Date.now() + TOKEN_CACHE_TTL_MS });
}

export async function verifyBearerUser(
  authHeader: string | null | undefined,
  options?: { skipRoleLookup?: boolean }
): Promise<VerifiedUser | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken || !firebaseConfig.apiKey) return null;

  const skipRole = Boolean(options?.skipRoleLookup);
  const cacheKey = `${hashToken(idToken)}:${skipRole ? 'auth' : 'role'}`;
  const cached = getCachedToken(cacheKey, !skipRole);
  if (cached) return cached;

  // If a full role-resolved entry is already cached, reuse it for auth-only routes too
  if (skipRole) {
    const cachedFull = getCachedToken(`${hashToken(idToken)}:role`, false);
    if (cachedFull) return cachedFull;
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      users?: Array<{ localId: string; email?: string; emailVerified?: boolean }>;
    };
    const u = data.users?.[0];
    if (!u || !u.localId) return null;

    const email = (u.email || '').toLowerCase();
    const emailVerified = Boolean(u.emailVerified);
    let role: 'student' | 'lecturer' | 'admin' = 'student';

    if (emailVerified && email === BOOTSTRAPPED_ADMIN_EMAIL) {
      role = 'admin';
    } else if (!skipRole) {
      const [isAdmin, isLecturer] = await Promise.all([
        firestoreDocExists('admins', u.localId, idToken),
        firestoreDocExists('lecturers', u.localId, idToken),
      ]);
      if (isAdmin) role = 'admin';
      else if (isLecturer) role = 'lecturer';
    }

    const user: VerifiedUser = { uid: u.localId, email, emailVerified, idToken, role };
    setCachedToken(cacheKey, user);
    return user;
  } catch {
    return null;
  }
}
