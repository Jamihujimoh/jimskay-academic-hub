import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  HardDrive,
  Plus,
  RefreshCw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatBytes, PLATFORM_DEFAULTS } from '../lib/platformConfig';
import {
  deleteCourse,
  deleteQuestion,
  fetchAllUsers,
  fetchAuditLogs,
  fetchQuestionReports,
  grantUserRole,
  saveCourse,
  savePlatformSettings,
  seedStarterCatalogueToFirestore,
  updateQuestionReportStatus,
  updateQuestionStatus,
} from '../lib/firestoreService';
import type {
  AuditLog,
  Course,
  PlatformSettings,
  Question,
  QuestionReport,
  Semester,
  UserProfile,
  UserRole,
} from '../types/academic';

interface AdminPortalViewProps {
  courses: Course[];
  questions: Question[];
  platformSettings: PlatformSettings;
  getIdToken: () => Promise<string | null>;
  onDataChanged: () => Promise<void>;
}

interface DiskFile {
  id: string;
  filename: string;
  relativePath?: string;
  originalFileName: string;
  filePath: string;
  fileSizeBytes: number;
  courseCode?: string;
}

function formatAdminError(err: unknown, fallback: string): string {
  if (!(err instanceof Error)) return fallback;
  const raw = err.message || fallback;
  try {
    const parsed = JSON.parse(raw) as { error?: string; path?: string; operationType?: string };
    if (parsed && typeof parsed.error === 'string') {
      const target = parsed.path ? ` (${parsed.operationType || 'op'} on ${parsed.path})` : '';
      return `${parsed.error}${target}`;
    }
  } catch {
    // Plain error message
  }
  return raw;
}

export function AdminPortalView({
  courses,
  questions,
  platformSettings,
  getIdToken,
  onDataChanged,
}: AdminPortalViewProps) {
  const { user, resendVerificationEmail, refreshProfile } = useAuth();
  const [tab, setTab] = useState<'overview' | 'queue' | 'courses' | 'users' | 'files' | 'settings' | 'logs'>('overview');
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loadingExtras, setLoadingExtras] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [users, setUsers] = useState<UserProfile[]>([]);
  const [reports, setReports] = useState<QuestionReport[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [diskFiles, setDiskFiles] = useState<DiskFile[]>([]);
  const [seeding, setSeeding] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteCourseId, setConfirmDeleteCourseId] = useState<string | null>(null);

  // New Course form
  const [newCode, setNewCode] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newInst, setNewInst] = useState(platformSettings.defaultInstitution || PLATFORM_DEFAULTS.defaultInstitution);
  const [newLevel, setNewLevel] = useState('100 Level');
  const [newSem, setNewSem] = useState<'Harmattan' | 'Rain'>('Harmattan');
  const [newTarget, setNewTarget] = useState(5000);

  // Settings form
  const [sName, setSName] = useState(platformSettings.platformName);
  const [sInst, setSInst] = useState(platformSettings.defaultInstitution);
  const [sSession, setSSession] = useState(platformSettings.defaultSession);
  const [sSemester, setSSemester] = useState<Semester>(platformSettings.defaultSemester);

  // Keep Settings form synced when platformSettings refreshes from Firestore
  useEffect(() => {
    setSName(platformSettings.platformName);
    setSInst(platformSettings.defaultInstitution);
    setSSession(platformSettings.defaultSession);
    setSSemester(platformSettings.defaultSemester);
  }, [platformSettings]);

  const loadAdminExtras = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoadingExtras(true);
    const failures: string[] = [];

    const [usersRes, reportsRes, logsRes, filesRes] = await Promise.allSettled([
      fetchAllUsers(),
      fetchQuestionReports(),
      fetchAuditLogs(),
      fetch('/api/files').then((res) => (res.ok ? res.json() : { files: [] })),
    ]);

    if (usersRes.status === 'fulfilled') {
      setUsers(usersRes.value);
    } else {
      failures.push(`Users: ${formatAdminError(usersRes.reason, 'Permission denied')}`);
    }

    if (reportsRes.status === 'fulfilled') {
      setReports(reportsRes.value);
    } else {
      failures.push(`Reports: ${formatAdminError(reportsRes.reason, 'Permission denied')}`);
    }

    if (logsRes.status === 'fulfilled') {
      setLogs(logsRes.value);
    } else {
      failures.push(`Audit Logs: ${formatAdminError(logsRes.reason, 'Permission denied')}`);
    }

    if (filesRes.status === 'fulfilled') {
      const payload = filesRes.value as { files?: DiskFile[] };
      setDiskFiles(Array.isArray(payload.files) ? payload.files : []);
    }

    if (failures.length > 0) {
      setErr(`Firestore access issue — ${failures.join(' · ')}`);
    }
    setLoadingExtras(false);
  }, []);

  useEffect(() => {
    void loadAdminExtras(true);
  }, [loadAdminExtras]);

  const handleRefreshAll = async () => {
    setRefreshing(true);
    setErr(null);
    setMsg(null);
    try {
      await refreshProfile();
      await onDataChanged();
      await loadAdminExtras(false);
      setMsg('Admin data refreshed from Firestore.');
    } catch (e) {
      setErr(formatAdminError(e, 'Could not refresh data.'));
    } finally {
      setRefreshing(false);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    setErr(null);
    setMsg(null);
    try {
      const res = await seedStarterCatalogueToFirestore();
      setMsg(`Synced ${res.courses} courses, ${res.topics} topics, and ${res.questions} starter questions to Firestore.`);
      await onDataChanged();
      await loadAdminExtras(false);
    } catch (e) {
      setErr(formatAdminError(e, 'Seed failed.'));
    } finally {
      setSeeding(false);
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || !newTitle.trim()) {
      setErr('Enter both a course code and title.');
      return;
    }
    setErr(null);
    setMsg(null);
    setBusyId('create-course');
    try {
      await saveCourse(
        {
          id: newCode.trim().toLowerCase().replace(/\s+/g, '-'),
          code: newCode.trim().toUpperCase(),
          title: newTitle.trim(),
          institution: newInst.trim() || PLATFORM_DEFAULTS.defaultInstitution,
          level: newLevel.trim() || '100 Level',
          semester: newSem,
          units: 2,
          description: '',
          verificationStatus: 'draft',
          targetQuestionCount: newTarget,
          syllabusVersion: 'v1.0',
          status: 'published',
        },
        true
      );
      setNewCode('');
      setNewTitle('');
      setMsg('Course saved to Firestore catalogue.');
      await onDataChanged();
      await loadAdminExtras(false);
    } catch (e2) {
      setErr(formatAdminError(e2, 'Failed to create course.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteCourse = async (course: Course) => {
    setErr(null);
    setMsg(null);
    setBusyId(`del-course-${course.id}`);
    try {
      await deleteCourse(course.id);
      setConfirmDeleteCourseId(null);
      setMsg(`Removed ${course.code} from Firestore.`);
      await onDataChanged();
      await loadAdminExtras(false);
    } catch (e) {
      setErr(formatAdminError(e, `Failed to delete ${course.code}.`));
    } finally {
      setBusyId(null);
    }
  };

  const handleQuestionAction = async (q: Question, action: 'published' | 'rejected' | 'delete') => {
    setErr(null);
    setMsg(null);
    setBusyId(`q-${q.id}`);
    try {
      if (action === 'delete') {
        await deleteQuestion(q.id);
        setMsg('Question deleted from Firestore.');
      } else {
        await updateQuestionStatus(q.id, action);
        setMsg(`Question ${action === 'published' ? 'published' : 'rejected'}.`);
      }
      await onDataChanged();
      await loadAdminExtras(false);
    } catch (e) {
      setErr(formatAdminError(e, 'Could not update question in Firestore.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleReportStatus = async (report: QuestionReport, status: QuestionReport['status']) => {
    setErr(null);
    setMsg(null);
    setBusyId(`rep-${report.id}`);
    try {
      await updateQuestionReportStatus(report.id, status);
      setMsg(`Marked issue report as ${status}.`);
      await loadAdminExtras(false);
    } catch (e) {
      setErr(formatAdminError(e, 'Could not update issue report.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = async (target: UserProfile, next: UserRole) => {
    setErr(null);
    setMsg(null);
    setBusyId(`role-${target.uid}`);
    try {
      await grantUserRole(target.uid, target.email || '', next);
      setMsg(`Updated ${target.displayName}'s role to ${next}.`);
      await loadAdminExtras(false);
    } catch (e) {
      setErr(formatAdminError(e, `Could not change ${target.displayName}'s role.`));
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteDiskFile = async (file: DiskFile) => {
    setErr(null);
    setMsg(null);
    const token = await getIdToken();
    if (!token) {
      setErr('Authentication required.');
      return;
    }
    setBusyId(`file-${file.id}`);
    try {
      const rel = file.relativePath || file.filename;
      const encoded = rel
        .split('/')
        .map((seg) => encodeURIComponent(seg))
        .join('/');
      const resp = await fetch(`/api/files/${encoded}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (resp.ok) {
        setMsg(`Removed ${rel} from project files.`);
        await loadAdminExtras(false);
      } else {
        setErr('Failed to remove file from project directory.');
      }
    } catch (e) {
      setErr(formatAdminError(e, 'Failed to remove file.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    setBusyId('save-settings');
    try {
      await savePlatformSettings({
        platformName: sName,
        tagline: platformSettings.tagline,
        defaultInstitution: sInst,
        defaultSession: sSession,
        defaultSemester: sSemester,
        defaultTargetQuestions: platformSettings.defaultTargetQuestions,
        allowStudentDiscussions: true,
        seeded: platformSettings.seeded,
      });
      setMsg('Platform settings updated.');
      await onDataChanged();
      await loadAdminExtras(false);
    } catch (e2) {
      setErr(formatAdminError(e2, 'Could not update settings.'));
    } finally {
      setBusyId(null);
    }
  };

  const reviewQueue = questions.filter((q) => q.status === 'draft' || q.status === 'pending_review');
  const openReports = reports.filter((r) => r.status === 'open' || r.status === 'reviewing');
  const isUnverifiedBootstrapped =
    Boolean(user) &&
    !user?.emailVerified &&
    (user?.email || '').toLowerCase() === PLATFORM_DEFAULTS.bootstrappedAdminEmail;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Administrator Console
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage institutions, course catalogues, question verification workflow, local project uploads, user roles, audit logs, and platform branding.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleRefreshAll()}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing...' : 'Refresh Firestore'}
        </button>
      </div>

      {isUnverifiedBootstrapped && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 dark:text-amber-200">
              <div className="font-semibold">Email verification required for full admin access</div>
              <div className="mt-0.5 text-amber-800 dark:text-amber-300">
                Verify <span className="font-mono">{user?.email}</span> (or sign in with Google) so Firestore grants bootstrapped administrator permissions.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={async () => {
                const res = await resendVerificationEmail();
                if (res.ok) setMsg(res.message || 'Verification email sent.');
                else setErr(res.message || 'Could not send verification email.');
              }}
              className="px-3 py-1.5 text-xs font-medium bg-amber-600 text-white rounded-lg hover:bg-amber-700"
            >
              Resend Email
            </button>
            <button
              type="button"
              onClick={() => void handleRefreshAll()}
              className="px-3 py-1.5 text-xs font-medium border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/40"
            >
              I&apos;ve Verified
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-lg overflow-x-auto">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'queue', label: `Review Queue (${reviewQueue.length + openReports.length})` },
          { id: 'courses', label: `Courses (${courses.length})` },
          { id: 'users', label: `Users (${users.length})` },
          { id: 'files', label: `Project Files (${diskFiles.length})` },
          { id: 'settings', label: 'Settings' },
          { id: 'logs', label: `Audit Logs (${logs.length})` },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
              tab === item.id
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {msg && (
        <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{msg}</span>
        </div>
      )}
      {err && (
        <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span className="break-words">{err}</span>
        </div>
      )}

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="text-xs text-slate-500">Active Courses</div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-100">
                {courses.length}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="text-xs text-slate-500">Registered Users</div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-100">
                {loadingExtras ? '…' : users.length}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="text-xs text-slate-500">Open Issue Reports</div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-100">
                {loadingExtras ? '…' : openReports.length}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <div className="text-xs text-slate-500">Stored Project Files</div>
              <div className="text-2xl font-bold font-mono tabular-nums mt-1 text-slate-900 dark:text-slate-100">
                {diskFiles.length}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <Database className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                Initialize Proposed OAU 100-Level Starter Catalogue in Firestore
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                Write or safely re-sync the 12 proposed OAU courses, starter topic notes, verified original practice questions, past-paper slots, and welcome announcements directly into Firestore without overwriting existing creation dates.
              </p>
            </div>
            <button
              disabled={seeding}
              onClick={() => void handleSeed()}
              className="px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg disabled:opacity-40 whitespace-nowrap hover:bg-slate-800 dark:hover:bg-amber-400 transition-colors"
            >
              {seeding ? 'Syncing Database...' : platformSettings.seeded ? 'Re-Sync Starter Data' : 'Seed Starter Data'}
            </button>
          </div>
        </div>
      )}

      {tab === 'queue' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            <div className="px-5 py-3.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              Pending Questions ({reviewQueue.length})
            </div>
            {reviewQueue.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No draft or pending-review questions awaiting moderation.
              </div>
            ) : (
              reviewQueue.map((q) => (
                <div key={q.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
                      {q.status} · {q.courseId.toUpperCase()} · {q.difficulty} · {q.sourceClassification}
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100 mt-1">{q.stem}</div>
                    <div className="text-xs text-slate-500 mt-0.5">Answer: {q.correctAnswer}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      disabled={busyId === `q-${q.id}`}
                      onClick={() => void handleQuestionAction(q, 'published')}
                      className="px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 disabled:opacity-40"
                    >
                      Publish
                    </button>
                    <button
                      disabled={busyId === `q-${q.id}`}
                      onClick={() => void handleQuestionAction(q, 'rejected')}
                      className="px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
                    >
                      Reject
                    </button>
                    <button
                      disabled={busyId === `q-${q.id}`}
                      onClick={() => void handleQuestionAction(q, 'delete')}
                      className="p-1.5 text-slate-400 hover:text-rose-600 disabled:opacity-40"
                      title="Delete question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
            <div className="px-5 py-3.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              Question Issue Reports ({reports.length})
            </div>
            {reports.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No question issue reports submitted yet.
              </div>
            ) : (
              reports.map((r) => (
                <div key={r.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-slate-500">
                      {r.status.toUpperCase()} · {r.courseId.toUpperCase()} · {r.reason.replace(/_/g, ' ')}
                    </div>
                    <div className="text-sm text-slate-900 dark:text-slate-100 mt-1">
                      {r.details || 'No additional details provided.'}
                    </div>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">QID: {r.questionId}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {r.status !== 'resolved' && (
                      <button
                        disabled={busyId === `rep-${r.id}`}
                        onClick={() => void handleReportStatus(r, 'resolved')}
                        className="px-3 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 disabled:opacity-40"
                      >
                        Resolve
                      </button>
                    )}
                    {r.status !== 'dismissed' && (
                      <button
                        disabled={busyId === `rep-${r.id}`}
                        onClick={() => void handleReportStatus(r, 'dismissed')}
                        className="px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
                      >
                        Dismiss
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'courses' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => void handleCreateCourse(e)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
          >
            <input
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="Code (e.g. CSC 201)"
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
            />
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Course title"
              className="lg:col-span-2 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
            />
            <input
              value={newInst}
              onChange={(e) => setNewInst(e.target.value)}
              placeholder="Institution"
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
            />
            <div className="flex gap-2">
              <input
                value={newLevel}
                onChange={(e) => setNewLevel(e.target.value)}
                className="w-full px-2 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
              />
              <select
                value={newSem}
                onChange={(e) => setNewSem(e.target.value as 'Harmattan' | 'Rain')}
                className="px-2 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
              >
                <option value="Harmattan">Harmattan</option>
                <option value="Rain">Rain</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={busyId === 'create-course'}
              className="inline-flex items-center justify-center gap-1 px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg disabled:opacity-40"
            >
              <Plus className="w-3.5 h-3.5" />
              {busyId === 'create-course' ? 'Saving...' : 'Add Course'}
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                <tr>
                  <th className="py-3 px-4 font-medium">Code</th>
                  <th className="py-3 px-4 font-medium">Title</th>
                  <th className="py-3 px-4 font-medium">Level</th>
                  <th className="py-3 px-4 font-medium">Semester</th>
                  <th className="py-3 px-4 font-medium text-right">Target Qs</th>
                  <th className="py-3 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 px-4 text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {c.code}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-800 dark:text-slate-200">{c.title}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-500">{c.level}</td>
                    <td className="py-2.5 px-4 text-xs text-slate-500">{c.semester}</td>
                    <td className="py-2.5 px-4 text-xs font-mono text-right tabular-nums text-slate-700 dark:text-slate-300">
                      {(c.targetQuestionCount || 5000).toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-right">
                      {confirmDeleteCourseId === c.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busyId === `del-course-${c.id}`}
                            onClick={() => void handleDeleteCourse(c)}
                            className="px-2 py-1 text-[11px] font-medium bg-rose-600 text-white rounded"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCourseId(null)}
                            className="px-2 py-1 text-[11px] font-medium border border-slate-200 dark:border-slate-700 rounded text-slate-600 dark:text-slate-300"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCourseId(c.id)}
                          className="p-1 text-slate-400 hover:text-rose-600"
                          title={`Delete ${c.code}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <input type="hidden" value={newTarget} onChange={(e) => setNewTarget(Number(e.target.value))} />
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
              <tr>
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Institution</th>
                <th className="py-3 px-4 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loadingExtras ? (
                <tr>
                  <td colSpan={4} className="py-8 px-4 text-center text-xs text-slate-500">
                    Loading registered users from Firestore...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 px-4 text-center text-xs text-slate-500">
                    {err
                      ? 'Could not load registered users — check the Firestore error banner above.'
                      : 'No registered user records found in Firestore.'}
                  </td>
                </tr>
              ) : (
                users.map((u) => {
                  const isSelf = u.uid === user?.uid;
                  return (
                    <tr key={u.uid}>
                      <td className="py-2.5 px-4 text-xs font-medium text-slate-900 dark:text-slate-100">
                        {u.displayName} {isSelf && <span className="text-slate-400 font-normal">(You)</span>}
                      </td>
                      <td className="py-2.5 px-4 text-xs font-mono text-slate-500">{u.email || '—'}</td>
                      <td className="py-2.5 px-4 text-xs text-slate-500">{u.institution || '—'}</td>
                      <td className="py-2.5 px-4 text-xs">
                        <select
                          value={u.role}
                          disabled={isSelf || busyId === `role-${u.uid}`}
                          onChange={(e) => void handleRoleChange(u, e.target.value as UserRole)}
                          className="px-2 py-1 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-slate-100 disabled:opacity-50"
                        >
                          <option value="student">student</option>
                          <option value="lecturer">lecturer</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'files' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
          {diskFiles.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              <HardDrive className="w-6 h-6 mx-auto mb-2 text-slate-400" />
              No uploaded files in <code className="font-mono text-xs">public/uploads</code> yet.
            </div>
          ) : (
            diskFiles.map((f) => (
              <div key={f.id} className="p-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate text-slate-900 dark:text-slate-100">
                    {f.originalFileName}
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    {f.courseCode || 'OTHER'} · {f.relativePath || f.filename} · {formatBytes(f.fileSizeBytes)}
                  </div>
                </div>
                <button
                  disabled={busyId === `file-${f.id}`}
                  onClick={() => void handleDeleteDiskFile(f)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-rose-200 dark:border-rose-900 text-rose-600 rounded-lg shrink-0 disabled:opacity-40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'settings' && (
        <form
          onSubmit={(e) => void handleSaveSettings(e)}
          className="max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Platform Configuration</h2>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Configurable Platform Name</label>
            <input
              value={sName}
              onChange={(e) => setSName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Default Institution</label>
            <input
              value={sInst}
              onChange={(e) => setSInst(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Academic Session</label>
              <input
                value={sSession}
                onChange={(e) => setSSession(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Default Semester</label>
              <select
                value={sSemester}
                onChange={(e) => setSSemester(e.target.value as Semester)}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
              >
                <option value="Harmattan">Harmattan</option>
                <option value="Rain">Rain</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            disabled={busyId === 'save-settings'}
            className="px-5 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg disabled:opacity-40"
          >
            {busyId === 'save-settings' ? 'Saving...' : 'Save Platform Settings'}
          </button>
        </form>
      )}

      {tab === 'logs' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
          {logs.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">No audit log entries recorded yet.</div>
          ) : (
            logs.map((l) => (
              <div key={l.id} className="p-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-amber-700 dark:text-amber-400 mr-2">{l.action}</span>
                  <span className="text-slate-800 dark:text-slate-200">{l.summary}</span>
                </div>
                <span className="text-slate-500 shrink-0">{l.actorName || l.actorId}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
