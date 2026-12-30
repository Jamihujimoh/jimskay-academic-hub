import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
  writeBatch,
  type QueryConstraint,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreErrors';
import { PLATFORM_DEFAULTS, sanitizeId } from './platformConfig';
import {
  STARTER_ANNOUNCEMENTS,
  STARTER_COURSES,
  STARTER_INSTITUTIONAL_EVENTS,
  STARTER_PAST_PAPERS,
  STARTER_QUESTIONS,
  STARTER_TOPICS,
} from '../data/starterCatalogue';
import { getQuestionBankForCourse } from '../data/questionBank';
import type {
  Announcement,
  AuditLog,
  Course,
  DiscussionPost,
  ExamAttempt,
  Flashcard,
  Material,
  PastPaper,
  PlannerEvent,
  PlatformSettings,
  PracticeRecord,
  Question,
  QuestionReport,
  Topic,
  UserProfile,
  UserProgress,
  UserRole,
} from '../types/academic';

function clip(val: string | undefined, max: number): string {
  return (val ?? '').trim().slice(0, max);
}

// --- Platform Settings ---

const SETTINGS_CACHE_KEY = 'jimskay_platform_settings_v1';

function buildDefaultPlatformSettings(): PlatformSettings {
  return {
    platformName: PLATFORM_DEFAULTS.platformName,
    tagline: PLATFORM_DEFAULTS.tagline,
    defaultInstitution: PLATFORM_DEFAULTS.defaultInstitution,
    defaultSession: PLATFORM_DEFAULTS.defaultSession,
    defaultSemester: PLATFORM_DEFAULTS.defaultSemester,
    defaultTargetQuestions: PLATFORM_DEFAULTS.defaultTargetQuestions,
    allowStudentDiscussions: true,
    seeded: false,
  };
}

export function readCachedPlatformSettings(): PlatformSettings {
  const defaults = buildDefaultPlatformSettings();
  try {
    if (typeof window === 'undefined') return defaults;
    const raw = window.localStorage.getItem(SETTINGS_CACHE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PlatformSettings>;
    return {
      platformName: typeof parsed.platformName === 'string' && parsed.platformName.trim().length >= 2
        ? parsed.platformName.trim()
        : defaults.platformName,
      tagline: typeof parsed.tagline === 'string' ? parsed.tagline : defaults.tagline,
      defaultInstitution: typeof parsed.defaultInstitution === 'string' && parsed.defaultInstitution.trim().length >= 2
        ? parsed.defaultInstitution.trim()
        : defaults.defaultInstitution,
      defaultSession: typeof parsed.defaultSession === 'string' && parsed.defaultSession.trim().length >= 2
        ? parsed.defaultSession.trim()
        : defaults.defaultSession,
      defaultSemester: parsed.defaultSemester === 'Rain' || parsed.defaultSemester === 'Harmattan'
        ? parsed.defaultSemester
        : defaults.defaultSemester,
      defaultTargetQuestions:
        typeof parsed.defaultTargetQuestions === 'number' && Number.isFinite(parsed.defaultTargetQuestions)
          ? Math.max(10, Math.min(100000, Math.round(parsed.defaultTargetQuestions)))
          : defaults.defaultTargetQuestions,
      allowStudentDiscussions: typeof parsed.allowStudentDiscussions === 'boolean'
        ? parsed.allowStudentDiscussions
        : defaults.allowStudentDiscussions,
      seeded: Boolean(parsed.seeded),
    };
  } catch {
    return defaults;
  }
}

function writeCachedPlatformSettings(settings: PlatformSettings): void {
  try {
    if (typeof window === 'undefined') return;
    const serializable: Omit<PlatformSettings, 'updatedAt'> = {
      platformName: settings.platformName,
      tagline: settings.tagline,
      defaultInstitution: settings.defaultInstitution,
      defaultSession: settings.defaultSession,
      defaultSemester: settings.defaultSemester,
      defaultTargetQuestions: settings.defaultTargetQuestions,
      allowStudentDiscussions: settings.allowStudentDiscussions,
      seeded: settings.seeded,
      ...(settings.updatedBy ? { updatedBy: settings.updatedBy } : {}),
    };
    window.localStorage.setItem(SETTINGS_CACHE_KEY, JSON.stringify(serializable));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchPlatformSettings(): Promise<PlatformSettings> {
  const ref = doc(db, 'platformSettings', 'global');
  try {
    const snap = await getDocFromServer(ref);
    if (snap.exists()) {
      const merged: PlatformSettings = {
        ...buildDefaultPlatformSettings(),
        ...(snap.data() as Partial<PlatformSettings>),
      };
      writeCachedPlatformSettings(merged);
      return merged;
    }
    return readCachedPlatformSettings();
  } catch (serverErr) {
    try {
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const merged: PlatformSettings = {
          ...buildDefaultPlatformSettings(),
          ...(snap.data() as Partial<PlatformSettings>),
        };
        writeCachedPlatformSettings(merged);
        return merged;
      }
    } catch {
      // fall through to cached settings
    }
    console.warn('Using cached platform settings:', serverErr);
    return readCachedPlatformSettings();
  }
}

export async function savePlatformSettings(
  settings: Omit<PlatformSettings, 'updatedAt' | 'updatedBy'>
): Promise<PlatformSettings> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required.');
  const path = 'platformSettings/global';
  const normalized: Omit<PlatformSettings, 'updatedAt'> = {
    platformName: clip(settings.platformName, 80) || PLATFORM_DEFAULTS.platformName,
    tagline: clip(settings.tagline, 200),
    defaultInstitution: clip(settings.defaultInstitution, 120) || PLATFORM_DEFAULTS.defaultInstitution,
    defaultSession: clip(settings.defaultSession, 40) || PLATFORM_DEFAULTS.defaultSession,
    defaultSemester: settings.defaultSemester === 'Rain' ? 'Rain' : 'Harmattan',
    defaultTargetQuestions: Math.max(10, Math.min(100000, Math.round(settings.defaultTargetQuestions || 5000))),
    allowStudentDiscussions: Boolean(settings.allowStudentDiscussions ?? true),
    seeded: Boolean(settings.seeded ?? false),
    updatedBy: uid,
  };
  try {
    await setDoc(
      doc(db, 'platformSettings', 'global'),
      {
        ...normalized,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    writeCachedPlatformSettings(normalized);
    return normalized;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// --- Audit Logging ---

export async function recordAuditLog(action: string, targetType: string, summary: string, targetId?: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) return;
  const logId = `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `auditLogs/${logId}`;
  try {
    await setDoc(doc(db, 'auditLogs', logId), {
      actorId: user.uid,
      actorName: clip(user.displayName || user.email || 'Staff', 100),
      action: clip(action, 120),
      targetType: clip(targetType, 60),
      targetId: targetId ? sanitizeId(targetId) : '',
      summary: clip(summary, 500),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.warn('Audit log write skipped:', error);
  }
}

// --- Roles & Users ---

export async function resolveUserRole(uid: string, email?: string | null, emailVerified?: boolean): Promise<UserRole> {
  if (emailVerified && email?.toLowerCase() === PLATFORM_DEFAULTS.bootstrappedAdminEmail) {
    return 'admin';
  }
  try {
    const adminSnap = await getDoc(doc(db, 'admins', uid));
    if (adminSnap.exists()) return 'admin';
    const lecSnap = await getDoc(doc(db, 'lecturers', uid));
    if (lecSnap.exists()) return 'lecturer';
  } catch {
    return 'student';
  }
  return 'student';
}

export async function fetchAllUsers(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const snap = await getDocs(query(collection(db, path), limit(500)));
    return snap.docs.map((d) => d.data() as UserProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function grantUserRole(targetUid: string, targetEmail: string, newRole: UserRole): Promise<void> {
  const adminUid = auth.currentUser?.uid;
  if (!adminUid) throw new Error('Authentication required.');
  const safeUid = sanitizeId(targetUid);
  if (safeUid === adminUid && newRole !== 'admin') {
    throw new Error('You cannot remove your own administrator access.');
  }
  try {
    const adminRef = doc(db, 'admins', safeUid);
    const lecRef = doc(db, 'lecturers', safeUid);
    const [adminSnap, lecSnap] = await Promise.all([getDoc(adminRef), getDoc(lecRef)]);

    if (newRole === 'admin') {
      if (!adminSnap.exists()) {
        await setDoc(adminRef, {
          uid: safeUid,
          email: clip(targetEmail, 160),
          grantedBy: adminUid,
          createdAt: serverTimestamp(),
        });
      }
      if (lecSnap.exists()) {
        await deleteDoc(lecRef);
      }
    } else if (newRole === 'lecturer') {
      if (adminSnap.exists()) {
        await deleteDoc(adminRef);
      }
      if (!lecSnap.exists()) {
        await setDoc(lecRef, {
          uid: safeUid,
          email: clip(targetEmail, 160),
          grantedBy: adminUid,
          createdAt: serverTimestamp(),
        });
      }
    } else {
      if (adminSnap.exists()) {
        await deleteDoc(adminRef);
      }
      if (lecSnap.exists()) {
        await deleteDoc(lecRef);
      }
    }

    await updateDoc(doc(db, 'users', safeUid), {
      role: newRole,
      updatedAt: serverTimestamp(),
    });
    await recordAuditLog('role_updated', 'user', `Updated role of ${targetEmail || safeUid} to ${newRole}`, safeUid);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${targetUid}`);
  }
}

// --- Catalogue: Courses ---

const REMOVED_COURSE_IDS = new Set([
  'phy-105', 'chm-103', 'ana-101', 'phs-101', 'nsc-101', 'bch-101', 'med-101', 'den-101',
  'phm-101', 'pcg-101', 'pch-101', 'cos-101', 'csc-102', 'sen-101', 'che-101', 'cve-101',
  'eee-101', 'fst-101', 'bot-101', 'zoo-101', 'sta-101', 'gly-101', 'agr-101', 'ans-101',
  'aec-101', 'arc-101', 'bud-101', 'esm-101', 'urp-101', 'acc-101', 'ams-101', 'pad-101',
  'irl-101', 'ssc-101', 'ecn-101', 'pol-101', 'soc-101', 'psy-101', 'geo-101', 'pul-101',
  'jpl-101', 'bul-101', 'egl-101', 'his-101', 'phl-101', 'dra-101', 'edu-101', 'efc-101',
  'ase-101',
]);

export async function fetchCourses(includeAllForStaff = false): Promise<Course[]> {
  const path = 'courses';
  try {
    const q = includeAllForStaff
      ? query(collection(db, path), limit(100))
      : query(collection(db, path), where('status', '==', 'published'), limit(100));
    const snap = await getDocs(q);
    if (snap.empty) return STARTER_COURSES;
    const merged = new Map<string, Course>();
    for (const d of snap.docs) {
      if (REMOVED_COURSE_IDS.has(d.id)) continue;
      merged.set(d.id, { ...(d.data() as Course), id: d.id });
    }
    for (const sc of STARTER_COURSES) {
      if (!merged.has(sc.id)) {
        merged.set(sc.id, sc);
      }
    }
    return Array.from(merged.values());
  } catch {
    return STARTER_COURSES;
  }
}

export async function saveCourse(course: Omit<Course, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<void> {
  const safeId = sanitizeId(course.id || course.code.toLowerCase());
  const path = `courses/${safeId}`;
  try {
    const ref = doc(db, 'courses', safeId);
    const existingSnap = await getDoc(ref);
    const shouldCreate = isNew && !existingSnap.exists();
    const payload = {
      code: clip(course.code, 24),
      title: clip(course.title, 140),
      institution: clip(course.institution, 120),
      faculty: clip(course.faculty, 120),
      department: clip(course.department, 120),
      level: clip(course.level, 20),
      semester: course.semester,
      units: Math.max(0, Math.min(12, Math.round(course.units ?? 0))),
      description: clip(course.description, 1500),
      verificationStatus: course.verificationStatus || 'proposed',
      targetQuestionCount: Math.max(0, Math.min(100000, Math.round(course.targetQuestionCount ?? 5000))),
      syllabusVersion: clip(course.syllabusVersion || 'Proposed v1.0', 40),
      coverImage: clip(course.coverImage, 300),
      learningObjectives: (course.learningObjectives || []).slice(0, 25),
      outlineTopics: (course.outlineTopics || []).slice(0, 40),
      assignedLecturerId: clip(course.assignedLecturerId, 128),
      status: course.status,
      updatedAt: serverTimestamp(),
      ...(shouldCreate ? { createdAt: serverTimestamp() } : {}),
    };
    if (shouldCreate) {
      await setDoc(ref, payload);
    } else {
      await updateDoc(ref, payload);
    }
    await recordAuditLog(shouldCreate ? 'course_created' : 'course_updated', 'course', `${course.code}: ${course.title}`, safeId);
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteCourse(courseId: string): Promise<void> {
  const safeId = sanitizeId(courseId);
  const path = `courses/${safeId}`;
  try {
    await deleteDoc(doc(db, 'courses', safeId));
    await recordAuditLog('course_deleted', 'course', `Deleted course ${safeId}`, safeId);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// --- Topics ---

export async function fetchTopics(courseId?: string, includeAllForStaff = false): Promise<Topic[]> {
  const path = 'topics';
  const starterSubset = courseId ? STARTER_TOPICS.filter((t) => t.courseId === courseId) : STARTER_TOPICS;
  try {
    const constraints = [];
    if (!includeAllForStaff) {
      constraints.push(where('status', '==', 'published'));
    }
    if (courseId) {
      constraints.push(where('courseId', '==', courseId));
    }
    constraints.push(limit(150));
    const snap = await getDocs(query(collection(db, path), ...constraints));
    if (snap.empty) {
      return starterSubset;
    }
    const merged = new Map<string, Topic>();
    for (const d of snap.docs) {
      const data = { ...(d.data() as Topic), id: d.id };
      merged.set(d.id, data);
    }
    // Include new starter topics and upgrade older shorter starter versions without touching custom lecturer edits
    for (const st of starterSubset) {
      const existing = merged.get(st.id);
      if (!existing) {
        merged.set(st.id, st);
      } else if ((existing.notes || '').length + 120 < (st.notes || '').length) {
        merged.set(st.id, st);
      }
    }
    return Array.from(merged.values()).sort((a, b) => a.orderIndex - b.orderIndex);
  } catch {
    return starterSubset;
  }
}

export async function saveTopic(topic: Omit<Topic, 'createdAt' | 'updatedAt'>, isNew: boolean): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required.');
  const safeId = sanitizeId(topic.id || `${topic.courseId}-${Date.now()}`);
  const path = `topics/${safeId}`;
  try {
    const payload = {
      courseId: sanitizeId(topic.courseId),
      orderIndex: Math.max(0, Math.min(500, Math.round(topic.orderIndex || 1))),
      title: clip(topic.title, 160),
      subtopic: clip(topic.subtopic, 160),
      introduction: clip(topic.introduction, 2000),
      objectives: (topic.objectives || []).slice(0, 20),
      prerequisites: clip(topic.prerequisites, 500),
      notes: clip(topic.notes, 12000),
      keyDefinitions: (topic.keyDefinitions || []).slice(0, 30),
      formulas: (topic.formulas || []).slice(0, 30),
      workedExamples: (topic.workedExamples || []).slice(0, 20),
      applications: clip(topic.applications, 2000),
      commonMistakes: (topic.commonMistakes || []).slice(0, 20),
      summary: clip(topic.summary, 2000),
      quickRevision: clip(topic.quickRevision, 2000),
      estimatedMinutes: Math.max(1, Math.min(600, Math.round(topic.estimatedMinutes || 30))),
      status: topic.status,
      verificationNote: clip(topic.verificationNote, 300),
      authorId: isNew ? uid : topic.authorId || uid,
      updatedAt: serverTimestamp(),
      ...(isNew ? { createdAt: serverTimestamp() } : {}),
    };
    if (isNew) {
      await setDoc(doc(db, 'topics', safeId), payload);
    } else {
      await updateDoc(doc(db, 'topics', safeId), payload);
    }
    await recordAuditLog(isNew ? 'topic_created' : 'topic_updated', 'topic', `${topic.courseId}: ${topic.title}`, safeId);
    return safeId;
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

// --- Materials (pointing to local project files /uploads/) ---

export async function fetchMaterials(courseId?: string, includeAllForStaff = false): Promise<Material[]> {
  const path = 'materials';
  try {
    const constraints = [];
    if (!includeAllForStaff) {
      constraints.push(where('verificationStatus', '==', 'verified'));
    }
    if (courseId) {
      constraints.push(where('courseId', '==', courseId));
    }
    constraints.push(limit(100));
    const snap = await getDocs(query(collection(db, path), ...constraints));
    return snap.docs.map((d) => ({ ...(d.data() as Material), id: d.id }));
  } catch {
    return [];
  }
}

export async function createMaterialRecord(material: Omit<Material, 'id' | 'createdAt' | 'updatedAt' | 'uploadedBy'>): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const matId = `mat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `materials/${matId}`;
  try {
    await setDoc(doc(db, 'materials', matId), {
      courseId: sanitizeId(material.courseId),
      topicId: material.topicId ? sanitizeId(material.topicId) : '',
      title: clip(material.title, 160),
      description: clip(material.description, 1000),
      materialType: material.materialType,
      filePath: clip(material.filePath, 400),
      originalFileName: clip(material.originalFileName, 240),
      mimeType: clip(material.mimeType, 120),
      fileSizeBytes: Math.max(0, Math.min(52428800, Math.round(material.fileSizeBytes || 0))),
      pageCount: Math.max(0, Math.min(2000, Math.round(material.pageCount || 1))),
      downloadable: Boolean(material.downloadable ?? true),
      offlineEligible: Boolean(material.offlineEligible ?? true),
      verificationStatus: material.verificationStatus,
      uploadedBy: user.uid,
      uploadedByName: clip(material.uploadedByName || user.displayName || 'Lecturer', 100),
      copyrightNote: clip(material.copyrightNote, 300),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await recordAuditLog('material_uploaded', 'material', `Added material: ${material.title}`, matId);
    return matId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteMaterialRecord(materialId: string): Promise<void> {
  const path = `materials/${materialId}`;
  try {
    await deleteDoc(doc(db, 'materials', sanitizeId(materialId)));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// --- Questions ---

export async function fetchQuestions(courseId?: string, includeAllForStaff = false): Promise<Question[]> {
  const path = 'questions';
  const starterSubset = courseId ? STARTER_QUESTIONS.filter((q) => q.courseId === courseId) : STARTER_QUESTIONS;
  const generatedSubset = getQuestionBankForCourse(courseId);
  const localBankSubset = generatedSubset.length > 0 ? [...starterSubset, ...generatedSubset] : starterSubset;
  try {
    const constraints = [];
    if (!includeAllForStaff) {
      constraints.push(where('status', '==', 'published'));
    }
    if (courseId) {
      constraints.push(where('courseId', '==', courseId));
    }
    constraints.push(limit(200));
    const snap = await getDocs(query(collection(db, path), ...constraints));
    if (snap.empty) {
      return localBankSubset;
    }
    const merged = new Map<string, Question>();
    for (const d of snap.docs) {
      merged.set(d.id, { ...(d.data() as Question), id: d.id });
    }
    // Add newly introduced starter questions and refresh starter equations missing LaTeX delimiters
    for (const sq of starterSubset) {
      const existing = merged.get(sq.id);
      if (!existing) {
        merged.set(sq.id, sq);
      } else if (sq.stem.includes('$') && !existing.stem.includes('$')) {
        merged.set(sq.id, sq);
      }
    }
    // Attach client-side generated 5,000-question banks per course (55,000 total) without flooding Firestore
    for (const bq of generatedSubset) {
      if (!merged.has(bq.id)) {
        merged.set(bq.id, bq);
      }
    }
    return Array.from(merged.values());
  } catch {
    return localBankSubset;
  }
}

export async function saveQuestion(q: Omit<Question, 'id' | 'createdAt' | 'updatedAt' | 'authorId'>, idOverride?: string): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const qId = idOverride ? sanitizeId(idOverride) : `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `questions/${qId}`;
  try {
    await setDoc(doc(db, 'questions', qId), {
      courseId: sanitizeId(q.courseId),
      topicId: q.topicId ? sanitizeId(q.topicId) : '',
      topicTitle: clip(q.topicTitle, 160),
      subtopic: clip(q.subtopic, 160),
      difficulty: q.difficulty,
      questionType: q.questionType,
      stem: clip(q.stem, 2000),
      options: (q.options || []).slice(0, 10).map((o) => clip(o, 500)),
      correctAnswer: clip(q.correctAnswer, 500),
      explanation: clip(q.explanation, 3000),
      workedSolution: clip(q.workedSolution, 4000),
      formula: clip(q.formula, 400),
      marks: Math.max(1, Math.min(100, Math.round(q.marks || 1))),
      estimatedSeconds: Math.max(10, Math.min(3600, Math.round(q.estimatedSeconds || 60))),
      sourceClassification: q.sourceClassification,
      sourceReference: clip(q.sourceReference, 200),
      sourceYear: clip(q.sourceYear, 20),
      authorId: user.uid,
      status: q.status,
      tags: (q.tags || []).slice(0, 12),
      version: Math.max(1, Math.round(q.version || 1)),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return qId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateQuestionStatus(questionId: string, status: Question['status']): Promise<void> {
  const safeId = sanitizeId(questionId);
  const path = `questions/${safeId}`;
  try {
    await updateDoc(doc(db, 'questions', safeId), {
      status,
      updatedAt: serverTimestamp(),
    });
    await recordAuditLog('question_status_changed', 'question', `Set question status to ${status}`, safeId);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteQuestion(questionId: string): Promise<void> {
  const safeId = sanitizeId(questionId);
  try {
    await deleteDoc(doc(db, 'questions', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `questions/${safeId}`);
  }
}

// --- Past Papers Archive (separate from practice questions) ---

export async function fetchPastPapers(courseId?: string): Promise<PastPaper[]> {
  const path = 'pastPapers';
  try {
    const constraints = [];
    if (courseId) constraints.push(where('courseId', '==', courseId));
    constraints.push(limit(100));
    const snap = await getDocs(query(collection(db, path), ...constraints));
    if (snap.empty) {
      return courseId ? STARTER_PAST_PAPERS.filter((p) => p.courseId === courseId) : STARTER_PAST_PAPERS;
    }
    return snap.docs.map((d) => ({ ...(d.data() as PastPaper), id: d.id }));
  } catch {
    return courseId ? STARTER_PAST_PAPERS.filter((p) => p.courseId === courseId) : STARTER_PAST_PAPERS;
  }
}

export async function createPastPaper(paper: Omit<PastPaper, 'id' | 'createdAt' | 'updatedAt' | 'uploadedBy'>): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const id = `pp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  try {
    await setDoc(doc(db, 'pastPapers', id), {
      institution: clip(paper.institution, 120),
      faculty: clip(paper.faculty, 120),
      department: clip(paper.department, 120),
      level: clip(paper.level, 20),
      semester: paper.semester || 'Harmattan',
      courseId: sanitizeId(paper.courseId),
      courseCode: clip(paper.courseCode, 24),
      session: clip(paper.session, 32),
      examType: paper.examType,
      examDate: clip(paper.examDate, 32),
      sourceContributor: clip(paper.sourceContributor, 160),
      licenseNote: clip(paper.licenseNote, 300),
      verificationStatus: paper.verificationStatus,
      hasVerifiedAnswerKey: Boolean(paper.hasVerifiedAnswerKey),
      filePath: clip(paper.filePath, 400),
      answerKeyFilePath: clip(paper.answerKeyFilePath, 400),
      notes: clip(paper.notes, 1000),
      uploadedBy: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await recordAuditLog('past_paper_added', 'past_paper', `${paper.courseCode} ${paper.session} ${paper.examType}`, id);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `pastPapers/${id}`);
  }
}

// --- Student Attempts, Progress & Records ---

export async function fetchMyExamAttempts(): Promise<ExamAttempt[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'examAttempts';
  try {
    const snap = await getDocs(query(collection(db, path), where('userId', '==', uid), limit(50)));
    return snap.docs.map((d) => ({ ...(d.data() as ExamAttempt), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveExamAttempt(attempt: Omit<ExamAttempt, 'id' | 'userId' | 'createdAt'>): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required.');
  const id = `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  try {
    await setDoc(doc(db, 'examAttempts', id), {
      userId: uid,
      sessionId: clip(attempt.sessionId, 128),
      courseId: sanitizeId(attempt.courseId),
      courseCode: clip(attempt.courseCode, 24),
      mode: attempt.mode,
      totalQuestions: attempt.totalQuestions,
      answeredCount: attempt.answeredCount ?? 0,
      correctCount: attempt.correctCount,
      incorrectCount: attempt.incorrectCount,
      unansweredCount: attempt.unansweredCount,
      score: attempt.score ?? attempt.correctCount,
      maxScore: attempt.maxScore ?? attempt.totalQuestions,
      percentage: attempt.percentage,
      durationSeconds: attempt.durationSeconds ?? 0,
      timeUsedSeconds: attempt.timeUsedSeconds ?? 0,
      negativeMarking: Boolean(attempt.negativeMarking),
      topicBreakdown: (attempt.topicBreakdown || []).slice(0, 40),
      difficultyBreakdown: (attempt.difficultyBreakdown || []).slice(0, 10),
      status: 'submitted',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `examAttempts/${id}`);
  }
}

export async function fetchMyPracticeRecords(): Promise<PracticeRecord[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'practiceRecords';
  try {
    const snap = await getDocs(query(collection(db, path), where('userId', '==', uid), limit(150)));
    return snap.docs.map((d) => ({ ...(d.data() as PracticeRecord), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePracticeRecord(record: Omit<PracticeRecord, 'id' | 'userId' | 'createdAt'>): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required.');
  const id = `pr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  try {
    await setDoc(doc(db, 'practiceRecords', id), {
      userId: uid,
      courseId: sanitizeId(record.courseId),
      questionId: sanitizeId(record.questionId),
      topicTitle: clip(record.topicTitle, 160),
      difficulty: record.difficulty,
      selectedAnswer: clip(record.selectedAnswer, 500),
      isCorrect: record.isCorrect,
      bookmarked: Boolean(record.bookmarked),
      timeSpentSeconds: Math.max(0, Math.min(7200, Math.round(record.timeSpentSeconds || 0))),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `practiceRecords/${id}`);
  }
}

export async function fetchMyProgress(): Promise<UserProgress[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'progress';
  try {
    const snap = await getDocs(query(collection(db, path), where('userId', '==', uid), limit(200)));
    return snap.docs.map((d) => ({ ...(d.data() as UserProgress), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertUserProgress(
  itemType: UserProgress['itemType'],
  itemId: string,
  courseId: string,
  patch: Partial<Pick<UserProgress, 'completed' | 'bookmarked' | 'lastPage' | 'annotation'>>
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required.');
  const safeItem = sanitizeId(itemId).slice(0, 90);
  const safeCourse = sanitizeId(courseId);
  const docId = sanitizeId(`${uid}-${itemType}-${safeItem}`).slice(0, 128);
  const ref = doc(db, 'progress', docId);
  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        ...(patch.completed !== undefined ? { completed: patch.completed } : {}),
        ...(patch.bookmarked !== undefined ? { bookmarked: patch.bookmarked } : {}),
        ...(patch.lastPage !== undefined ? { lastPage: Math.max(0, Math.min(5000, Math.round(patch.lastPage))) } : {}),
        ...(patch.annotation !== undefined ? { annotation: clip(patch.annotation, 1500) } : {}),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        userId: uid,
        itemType,
        itemId: safeItem,
        courseId: safeCourse,
        completed: Boolean(patch.completed),
        bookmarked: Boolean(patch.bookmarked),
        lastPage: Math.max(0, Math.min(5000, Math.round(patch.lastPage || 1))),
        annotation: clip(patch.annotation, 1500),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `progress/${docId}`);
  }
}

// --- Flashcards ---

export async function fetchMyFlashcards(): Promise<Flashcard[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'flashcards';
  try {
    const snap = await getDocs(query(collection(db, path), where('userId', '==', uid), limit(150)));
    return snap.docs.map((d) => ({ ...(d.data() as Flashcard), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createFlashcard(courseId: string, front: string, back: string): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required.');
  const id = `fc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  try {
    await setDoc(doc(db, 'flashcards', id), {
      userId: uid,
      courseId: sanitizeId(courseId),
      front: clip(front, 600),
      back: clip(back, 1500),
      intervalDays: 1,
      easeFactor: 2.5,
      reviewCount: 0,
      nextReviewDate: new Date().toISOString().slice(0, 10),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `flashcards/${id}`);
  }
}

export async function reviewFlashcard(card: Flashcard, quality: 'again' | 'good' | 'easy'): Promise<void> {
  const ease = card.easeFactor || 2.5;
  const nextInterval =
    quality === 'again'
      ? 1
      : quality === 'good'
        ? Math.max(1, Math.round(card.intervalDays * ease))
        : Math.max(3, Math.round(card.intervalDays * ease * 1.4));
  const nextEase =
    quality === 'again' ? Math.max(1.3, ease - 0.2) : quality === 'easy' ? Math.min(3.5, ease + 0.15) : ease;
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + nextInterval);
  try {
    await updateDoc(doc(db, 'flashcards', sanitizeId(card.id)), {
      intervalDays: Math.min(3650, nextInterval),
      easeFactor: Number(nextEase.toFixed(2)),
      reviewCount: (card.reviewCount || 0) + 1,
      nextReviewDate: nextDate.toISOString().slice(0, 10),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `flashcards/${card.id}`);
  }
}

export async function deleteFlashcard(cardId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'flashcards', sanitizeId(cardId)));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `flashcards/${cardId}`);
  }
}

// --- Planner Events ---

export async function fetchPlannerEvents(): Promise<PlannerEvent[]> {
  const uid = auth.currentUser?.uid;
  try {
    const instSnap = await getDocs(
      query(collection(db, 'plannerEvents'), where('sourceLabel', '==', 'institutional'), limit(50))
    );
    const instEvents = instSnap.docs.map((d) => ({ ...(d.data() as PlannerEvent), id: d.id }));
    let personalEvents: PlannerEvent[] = [];
    if (uid) {
      const pSnap = await getDocs(
        query(collection(db, 'plannerEvents'), where('userId', '==', uid), limit(100))
      );
      personalEvents = pSnap.docs.map((d) => ({ ...(d.data() as PlannerEvent), id: d.id }));
    }
    const merged = new Map<string, PlannerEvent>();
    for (const e of [...STARTER_INSTITUTIONAL_EVENTS, ...instEvents, ...personalEvents]) {
      merged.set(e.id, e);
    }
    return Array.from(merged.values()).sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return STARTER_INSTITUTIONAL_EVENTS;
  }
}

export async function createPlannerEvent(evt: Omit<PlannerEvent, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required.');
  const id = `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  try {
    await setDoc(doc(db, 'plannerEvents', id), {
      userId: uid,
      title: clip(evt.title, 140),
      courseCode: clip(evt.courseCode, 24),
      eventType: evt.eventType,
      sourceLabel: evt.sourceLabel,
      date: clip(evt.date, 32),
      time: clip(evt.time, 20),
      completed: Boolean(evt.completed),
      notes: clip(evt.notes, 600),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `plannerEvents/${id}`);
  }
}

export async function togglePlannerEvent(evt: PlannerEvent): Promise<void> {
  try {
    await updateDoc(doc(db, 'plannerEvents', sanitizeId(evt.id)), {
      completed: !evt.completed,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `plannerEvents/${evt.id}`);
  }
}

// --- Announcements & Community ---

export async function fetchAnnouncements(): Promise<Announcement[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'announcements'), where('priority', 'in', ['normal', 'important', 'urgent']), limit(30))
    );
    if (snap.empty) return STARTER_ANNOUNCEMENTS;
    return snap.docs.map((d) => ({ ...(d.data() as Announcement), id: d.id }));
  } catch {
    return STARTER_ANNOUNCEMENTS;
  }
}

export async function createAnnouncement(data: Omit<Announcement, 'id' | 'authorId' | 'createdAt'>): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const id = `ann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  try {
    await setDoc(doc(db, 'announcements', id), {
      title: clip(data.title, 160),
      body: clip(data.body, 3000),
      courseId: data.courseId ? sanitizeId(data.courseId) : '',
      priority: data.priority,
      authorId: user.uid,
      authorName: clip(data.authorName || user.displayName || 'Faculty Staff', 100),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `announcements/${id}`);
  }
}

export async function fetchDiscussions(courseId?: string): Promise<DiscussionPost[]> {
  try {
    const constraints: QueryConstraint[] = [where('flagged', '==', false)];
    if (courseId) constraints.push(where('courseId', '==', courseId));
    constraints.push(limit(50));
    const snap = await getDocs(query(collection(db, 'discussions'), ...constraints));
    return snap.docs.map((d) => ({ ...(d.data() as DiscussionPost), id: d.id }));
  } catch {
    return [];
  }
}

export async function createDiscussionPost(
  courseId: string,
  title: string,
  body: string,
  authorName: string,
  authorRole: UserRole
): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required.');
  const id = `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  try {
    await setDoc(doc(db, 'discussions', id), {
      courseId: sanitizeId(courseId),
      title: clip(title, 160),
      body: clip(body, 3000),
      authorId: user.uid,
      authorName: clip(authorName || user.displayName || 'Student', 100),
      authorRole,
      replyCount: 0,
      flagged: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `discussions/${id}`);
  }
}

export async function flagDiscussionPost(postId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'discussions', sanitizeId(postId)), {
      flagged: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `discussions/${postId}`);
  }
}

// --- Question Reports & Audit Logs ---

export async function submitQuestionReport(
  questionId: string,
  courseId: string,
  reason: QuestionReport['reason'],
  details: string
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in to report a question.');
  const id = `rep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  try {
    await setDoc(doc(db, 'questionReports', id), {
      questionId: sanitizeId(questionId),
      courseId: sanitizeId(courseId),
      reporterId: uid,
      reason,
      details: clip(details, 1000),
      status: 'open',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `questionReports/${id}`);
  }
}

export async function fetchQuestionReports(): Promise<QuestionReport[]> {
  const path = 'questionReports';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    return snap.docs.map((d) => ({ ...(d.data() as QuestionReport), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateQuestionReportStatus(reportId: string, status: QuestionReport['status']): Promise<void> {
  const safeId = sanitizeId(reportId);
  const path = `questionReports/${safeId}`;
  try {
    await updateDoc(doc(db, 'questionReports', safeId), { status });
    await recordAuditLog('report_status_changed', 'questionReport', `Marked report ${safeId} as ${status}`, safeId);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchAuditLogs(): Promise<AuditLog[]> {
  const path = 'auditLogs';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    return snap.docs.map((d) => ({ ...(d.data() as AuditLog), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// --- Guarded One-Time Admin Seed of Proposed OAU 100-Level Starter Data ---

export async function seedStarterCatalogueToFirestore(): Promise<{ courses: number; topics: number; questions: number }> {
  const user = auth.currentUser;
  if (!user) throw new Error('Admin sign-in required.');
  try {
    const [existingCourses, existingTopics, existingQuestions, existingPapers, existingAnnouncements] =
      await Promise.all([
        getDocs(query(collection(db, 'courses'), limit(200))),
        getDocs(query(collection(db, 'topics'), limit(200))),
        getDocs(query(collection(db, 'questions'), limit(200))),
        getDocs(query(collection(db, 'pastPapers'), limit(200))),
        getDocs(query(collection(db, 'announcements'), limit(200))),
      ]);

    const courseIds = new Set(existingCourses.docs.map((d) => d.id));
    const topicMap = new Map(existingTopics.docs.map((d) => [d.id, d.data()]));
    const questionMap = new Map(existingQuestions.docs.map((d) => [d.id, d.data()]));
    const paperMap = new Map(existingPapers.docs.map((d) => [d.id, d.data()]));
    const annIds = new Set(existingAnnouncements.docs.map((d) => d.id));

    const batch = writeBatch(db);

    for (const c of STARTER_COURSES) {
      const safeId = sanitizeId(c.id);
      const { id: _id, ...data } = c;
      const ref = doc(db, 'courses', safeId);
      const payload = {
        ...data,
        code: clip(data.code, 24),
        title: clip(data.title, 140),
        institution: clip(data.institution, 120),
        faculty: clip(data.faculty, 120),
        department: clip(data.department, 120),
        level: clip(data.level, 20),
        description: clip(data.description, 1500),
        syllabusVersion: clip(data.syllabusVersion, 40),
        coverImage: clip(data.coverImage, 300),
        learningObjectives: (data.learningObjectives || []).slice(0, 25),
        outlineTopics: (data.outlineTopics || []).slice(0, 40),
        updatedAt: serverTimestamp(),
      };
      if (courseIds.has(safeId)) {
        batch.update(ref, payload);
      } else {
        batch.set(ref, { ...payload, createdAt: serverTimestamp() });
      }
    }

    for (const t of STARTER_TOPICS) {
      const safeId = sanitizeId(t.id);
      const { id: _id, authorId: _a, ...data } = t;
      const ref = doc(db, 'topics', safeId);
      const prev = topicMap.get(safeId);
      const payload = {
        ...data,
        courseId: sanitizeId(data.courseId),
        title: clip(data.title, 160),
        subtopic: clip(data.subtopic, 160),
        introduction: clip(data.introduction, 2000),
        prerequisites: clip(data.prerequisites, 500),
        notes: clip(data.notes, 12000),
        applications: clip(data.applications, 2000),
        summary: clip(data.summary, 2000),
        quickRevision: clip(data.quickRevision, 2000),
        verificationNote: clip(data.verificationNote, 300),
        objectives: (data.objectives || []).slice(0, 20),
        keyDefinitions: (data.keyDefinitions || []).slice(0, 30),
        formulas: (data.formulas || []).slice(0, 30),
        workedExamples: (data.workedExamples || []).slice(0, 20),
        commonMistakes: (data.commonMistakes || []).slice(0, 20),
        authorId: typeof prev?.authorId === 'string' && prev.authorId ? prev.authorId : user.uid,
        updatedAt: serverTimestamp(),
      };
      if (prev) {
        batch.update(ref, payload);
      } else {
        batch.set(ref, { ...payload, createdAt: serverTimestamp() });
      }
    }

    for (const q of STARTER_QUESTIONS) {
      const safeId = sanitizeId(q.id);
      const { id: _id, authorId: _a, ...data } = q;
      const ref = doc(db, 'questions', safeId);
      const prev = questionMap.get(safeId);
      const payload = {
        ...data,
        courseId: sanitizeId(data.courseId),
        topicId: data.topicId ? sanitizeId(data.topicId) : '',
        topicTitle: clip(data.topicTitle, 160),
        subtopic: clip(data.subtopic, 160),
        stem: clip(data.stem, 2000),
        options: (data.options || []).slice(0, 10).map((o) => clip(o, 500)),
        correctAnswer: clip(data.correctAnswer, 500),
        explanation: clip(data.explanation, 3000),
        workedSolution: clip(data.workedSolution, 4000),
        formula: clip(data.formula, 400),
        sourceReference: clip(data.sourceReference, 200),
        sourceYear: clip(data.sourceYear, 20),
        tags: (data.tags || []).slice(0, 12),
        authorId: typeof prev?.authorId === 'string' && prev.authorId ? prev.authorId : user.uid,
        updatedAt: serverTimestamp(),
      };
      if (prev) {
        batch.update(ref, payload);
      } else {
        batch.set(ref, { ...payload, createdAt: serverTimestamp() });
      }
    }

    for (const p of STARTER_PAST_PAPERS) {
      const safeId = sanitizeId(p.id);
      const { id: _id, uploadedBy: _u, ...data } = p;
      const ref = doc(db, 'pastPapers', safeId);
      const prev = paperMap.get(safeId);
      const payload = {
        ...data,
        courseId: sanitizeId(data.courseId),
        institution: clip(data.institution, 120),
        courseCode: clip(data.courseCode, 24),
        session: clip(data.session, 32),
        notes: clip(data.notes, 1000),
        uploadedBy: typeof prev?.uploadedBy === 'string' && prev.uploadedBy ? prev.uploadedBy : user.uid,
        updatedAt: serverTimestamp(),
      };
      if (prev) {
        batch.update(ref, payload);
      } else {
        batch.set(ref, { ...payload, createdAt: serverTimestamp() });
      }
    }

    for (const a of STARTER_ANNOUNCEMENTS) {
      const safeId = sanitizeId(a.id);
      if (annIds.has(safeId)) continue; // keep existing announcements intact
      const { id: _id, authorId: _a, ...data } = a;
      batch.set(doc(db, 'announcements', safeId), {
        ...data,
        title: clip(data.title, 160),
        body: clip(data.body, 3000),
        courseId: data.courseId ? sanitizeId(data.courseId) : '',
        authorName: clip(data.authorName || user.displayName || 'Admin', 100),
        authorId: user.uid,
        createdAt: serverTimestamp(),
      });
    }

    const settingsRef = doc(db, 'platformSettings', 'global');
    let existingSettings: Partial<PlatformSettings> | null = null;
    try {
      const sSnap = await getDocFromServer(settingsRef);
      if (sSnap.exists()) existingSettings = sSnap.data() as Partial<PlatformSettings>;
    } catch {
      try {
        const sSnap = await getDoc(settingsRef);
        if (sSnap.exists()) existingSettings = sSnap.data() as Partial<PlatformSettings>;
      } catch {
        existingSettings = null;
      }
    }

    const preservedSettings: Omit<PlatformSettings, 'updatedAt'> = {
      platformName: clip(existingSettings?.platformName, 80) || PLATFORM_DEFAULTS.platformName,
      tagline: existingSettings?.tagline !== undefined ? clip(existingSettings.tagline, 200) : PLATFORM_DEFAULTS.tagline,
      defaultInstitution: clip(existingSettings?.defaultInstitution, 120) || PLATFORM_DEFAULTS.defaultInstitution,
      defaultSession: clip(existingSettings?.defaultSession, 40) || PLATFORM_DEFAULTS.defaultSession,
      defaultSemester:
        existingSettings?.defaultSemester === 'Rain' || existingSettings?.defaultSemester === 'Harmattan'
          ? existingSettings.defaultSemester
          : PLATFORM_DEFAULTS.defaultSemester,
      defaultTargetQuestions:
        typeof existingSettings?.defaultTargetQuestions === 'number'
          ? Math.max(10, Math.min(100000, Math.round(existingSettings.defaultTargetQuestions)))
          : PLATFORM_DEFAULTS.defaultTargetQuestions,
      allowStudentDiscussions:
        typeof existingSettings?.allowStudentDiscussions === 'boolean'
          ? existingSettings.allowStudentDiscussions
          : true,
      seeded: true,
      updatedBy: user.uid,
    };

    batch.set(
      settingsRef,
      {
        ...preservedSettings,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    writeCachedPlatformSettings(preservedSettings);

    await batch.commit();
    await recordAuditLog(
      'catalogue_seeded',
      'platform',
      `Seeded ${STARTER_COURSES.length} proposed OAU 100-level courses, ${STARTER_TOPICS.length} topics, and ${STARTER_QUESTIONS.length} original questions.`
    );
    return {
      courses: STARTER_COURSES.length,
      topics: STARTER_TOPICS.length,
      questions: STARTER_QUESTIONS.length,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed');
  }
}
