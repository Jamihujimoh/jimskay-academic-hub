import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Download,
  HardDrive,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchProjectFiles } from '../lib/files';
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
import {
  AdminAnalyticsSection,
  formatRelativeDay,
  formatShortDate,
  getLastActiveDate,
  startOfDay,
  toDateSafe,
} from './AdminAnalyticsSection';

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

const INPUT_CLS =
  'w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-amber-600 dark:focus:border-amber-400 transition-colors';

const LABEL_CLS = 'block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5';

export function AdminPortalView({
  courses,
  questions,
  platformSettings,
  getIdToken,
  onDataChanged,
}: AdminPortalViewProps) {
  const { user, theme, resendVerificationEmail, refreshProfile, refreshPlatformSettings } = useAuth();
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

  // Filters
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'all' | UserRole>('all');
  const [userActivityFilter, setUserActivityFilter] = useState<'all' | 'today' | '7d' | 'reg_today' | 'reg_7d'>('all');
  const [courseSearch, setCourseSearch] = useState('');

  // New Course form
  const [newCode, setNewCode] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newInst, setNewInst] = useState(platformSettings.defaultInstitution || PLATFORM_DEFAULTS.defaultInstitution);
  const [newFaculty, setNewFaculty] = useState('Faculty of Technology');
  const [newLevel, setNewLevel] = useState('100 Level');
  const [newSem, setNewSem] = useState<'Harmattan' | 'Rain'>('Harmattan');
  const [newUnits, setNewUnits] = useState(2);
  const [newTarget, setNewTarget] = useState(5000);

  // Settings form
  const [sName, setSName] = useState(platformSettings.platformName);
  const [sInst, setSInst] = useState(platformSettings.defaultInstitution);
  const [sSession, setSSession] = useState(platformSettings.defaultSession);
  const [sSemester, setSSemester] = useState<Semester>(platformSettings.defaultSemester);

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
      fetchProjectFiles(),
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
      setMsg(
        `Synced ${res.courses} courses, ${res.topics} topics, and ${res.questions} starter questions to Firestore. Your saved session (${platformSettings.defaultSession}) was preserved.`
      );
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
          faculty: newFaculty.trim() || undefined,
          level: newLevel.trim() || '100 Level',
          semester: newSem,
          units: Math.max(0, Math.min(12, Math.round(Number(newUnits) || 2))),
          description: '',
          verificationStatus: 'draft',
          targetQuestionCount: Math.max(0, Math.round(Number(newTarget) || 5000)),
          syllabusVersion: 'v1.0',
          status: 'published',
        },
        true
      );
      setNewCode('');
      setNewTitle('');
      setMsg(`Added ${newCode.trim().toUpperCase()} to the course catalogue.`);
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
      const saved = await savePlatformSettings({
        platformName: sName,
        tagline: platformSettings.tagline,
        defaultInstitution: sInst,
        defaultSession: sSession,
        defaultSemester: sSemester,
        defaultTargetQuestions: platformSettings.defaultTargetQuestions,
        allowStudentDiscussions: true,
        seeded: platformSettings.seeded,
      });
      await refreshPlatformSettings(saved);
      setMsg(`Platform settings updated (${saved.defaultSession} · ${saved.defaultSemester}).`);
      await onDataChanged();
      await loadAdminExtras(false);
    } catch (e2) {
      setErr(formatAdminError(e2, 'Could not update settings.'));
    } finally {
      setBusyId(null);
    }
  };

  const handleExportUsersCsv = () => {
    const header = ['Name', 'Email', 'Role', 'Institution', 'Faculty', 'Department', 'Level', 'RegisteredCourses', 'StudyMinutes', 'RegisteredAt', 'LastActive'];
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = filteredUsers.map((u) => [
      u.displayName,
      u.email || '',
      u.role,
      u.institution || '',
      u.faculty || '',
      u.department || '',
      u.level || '',
      (u.registeredCourses || []).length,
      u.studyTimeMinutes || 0,
      formatShortDate(toDateSafe(u.createdAt)),
      formatShortDate(getLastActiveDate(u)),
    ].map(esc).join(','));
    const blob = new Blob([[header.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jimskay-users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reviewQueue = questions.filter((q) => q.status === 'draft' || q.status === 'pending_review');
  const openReports = reports.filter((r) => r.status === 'open' || r.status === 'reviewing');
  const isUnverifiedBootstrapped =
    Boolean(user) &&
    !user?.emailVerified &&
    (user?.email || '').toLowerCase() === PLATFORM_DEFAULTS.bootstrappedAdminEmail;

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    const todayMs = startOfDay(new Date()).getTime();
    return [...users]
      .filter((u) => {
        if (userRoleFilter !== 'all' && u.role !== userRoleFilter) return false;
        if (userActivityFilter !== 'all') {
          const created = toDateSafe(u.createdAt);
          const active = getLastActiveDate(u);
          const cDiff = created ? Math.floor((todayMs - startOfDay(created).getTime()) / 86400000) : 9999;
          const aDiff = active ? Math.floor((todayMs - startOfDay(active).getTime()) / 86400000) : 9999;
          if (userActivityFilter === 'today' && aDiff > 0) return false;
          if (userActivityFilter === '7d' && aDiff > 6) return false;
          if (userActivityFilter === 'reg_today' && cDiff !== 0) return false;
          if (userActivityFilter === 'reg_7d' && (cDiff < 0 || cDiff > 6)) return false;
        }
        if (!q) return true;
        return (
          u.displayName.toLowerCase().includes(q) ||
          (u.email || '').toLowerCase().includes(q) ||
          (u.department || '').toLowerCase().includes(q) ||
          (u.faculty || '').toLowerCase().includes(q) ||
          (u.institution || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (toDateSafe(b.createdAt)?.getTime() || 0) - (toDateSafe(a.createdAt)?.getTime() || 0));
  }, [users, userSearch, userRoleFilter, userActivityFilter]);

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        (c.faculty || '').toLowerCase().includes(q)
    );
  }, [courses, courseSearch]);

  return (
    <div className="space-y-6 text-slate-900 dark:text-slate-100">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {platformSettings.defaultInstitution} · {platformSettings.defaultSession} {platformSettings.defaultSemester}
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
            Administrator Console
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Track user registrations and activity, manage the course catalogue, moderate questions, inspect project files, and configure platform settings.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleRefreshAll()}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing…' : 'Refresh Data'}
        </button>
      </div>

      {isUnverifiedBootstrapped && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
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
              className="px-3.5 py-1.5 text-xs font-medium bg-amber-700 text-white rounded-lg hover:bg-amber-800 whitespace-nowrap"
            >
              Resend Email
            </button>
            <button
              type="button"
              onClick={() => void handleRefreshAll()}
              className="px-3.5 py-1.5 text-xs font-medium border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/40 whitespace-nowrap"
            >
              I&apos;ve Verified
            </button>
          </div>
        </div>
      )}

      {/* Segmented Navigation Bar */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-lg overflow-x-auto">
        {[
          { id: 'overview', label: 'Analytics' },
          { id: 'users', label: `Users (${users.length})` },
          { id: 'courses', label: `Courses (${courses.length})` },
          { id: 'queue', label: `Moderation (${reviewQueue.length + openReports.length})` },
          { id: 'files', label: `Files (${diskFiles.length})` },
          { id: 'settings', label: 'Settings' },
          { id: 'logs', label: `Audit Logs (${logs.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
              tab === item.id
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Feedback Banners */}
      {msg && (
        <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{msg}</span>
        </div>
      )}
      {err && (
        <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span className="break-words leading-relaxed">{err}</span>
        </div>
      )}

      {/* TAB: Analytics & Overview */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <AdminAnalyticsSection
            users={users}
            courses={courses}
            reviewQueueCount={reviewQueue.length}
            openReportsCount={openReports.length}
            diskFilesCount={diskFiles.length}
            loading={loadingExtras}
            theme={theme}
          />

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-sm font-semibold flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <Database className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                Sync Starter Course Catalogue to Firestore
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Safely write or re-sync all 13 proposed OAU 100-level courses (including CEE 101), topic notes, starter questions, past-paper slots, and welcome announcements. Your saved session ({platformSettings.defaultSession}) and semester ({platformSettings.defaultSemester}) are preserved.
              </p>
            </div>
            <button
              type="button"
              disabled={seeding}
              onClick={() => void handleSeed()}
              className="px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg disabled:opacity-40 whitespace-nowrap shrink-0 hover:bg-slate-800 dark:hover:bg-amber-400 transition-colors"
            >
              {seeding ? 'Syncing Database…' : platformSettings.seeded ? 'Re-Sync Starter Data' : 'Seed Starter Data'}
            </button>
          </div>
        </div>
      )}

      {/* TAB: Users Directory */}
      {tab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative flex-1 min-w-[220px] max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search name, email, faculty, department…"
                  className={`${INPUT_CLS} pl-9 py-2 text-xs`}
                />
              </div>
              <select
                value={userRoleFilter}
                onChange={(e) => setUserRoleFilter(e.target.value as typeof userRoleFilter)}
                aria-label="Filter users by role"
                className="px-3 py-2 text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-600"
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="lecturer">Lecturers</option>
                <option value="admin">Admins</option>
              </select>
              <select
                value={userActivityFilter}
                onChange={(e) => setUserActivityFilter(e.target.value as typeof userActivityFilter)}
                aria-label="Filter users by activity"
                className="px-3 py-2 text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:border-amber-600"
              >
                <option value="all">Any Activity</option>
                <option value="today">Active Today</option>
                <option value="7d">Active Last 7 Days</option>
                <option value="reg_today">Registered Today</option>
                <option value="reg_7d">Registered Last 7 Days</option>
              </select>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Showing {filteredUsers.length} of {users.length}
              </span>
              <button
                type="button"
                disabled={filteredUsers.length === 0}
                onClick={handleExportUsersCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-950/40">
                <tr>
                  <th className="py-3 px-4">User</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Department / Level</th>
                  <th className="py-3 px-4">Registered</th>
                  <th className="py-3 px-4">Last Active</th>
                  <th className="py-3 px-4 text-right">Courses</th>
                  <th className="py-3 px-4 text-right">Study</th>
                  <th className="py-3 px-4">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {loadingExtras ? (
                  [1, 2, 3, 4, 5].map((n) => (
                    <tr key={n}>
                      <td colSpan={8} className="py-3 px-4">
                        <div className="h-5 rounded bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
                      </td>
                    </tr>
                  ))
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
                      {err
                        ? 'Could not load registered users — check the Firestore notice above.'
                        : 'No users match the selected search or filter.'}
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const isSelf = u.uid === user?.uid;
                    const created = toDateSafe(u.createdAt);
                    const lastAct = getLastActiveDate(u);
                    return (
                      <tr key={u.uid} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-2.5 px-4 text-xs font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                          {u.displayName}{' '}
                          {isSelf && <span className="text-slate-400 dark:text-slate-500 font-normal">(You)</span>}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {u.email || '—'}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {u.department || u.faculty || '—'} · {u.level || '100 Level'}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {formatShortDate(created)}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {formatRelativeDay(lastAct)}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-right text-slate-800 dark:text-slate-200">
                          {(u.registeredCourses || []).length}
                        </td>
                        <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-right text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {u.studyTimeMinutes || 0}m
                        </td>
                        <td className="py-2.5 px-4 text-xs">
                          <select
                            value={u.role}
                            disabled={isSelf || busyId === `role-${u.uid}`}
                            onChange={(e) => void handleRoleChange(u, e.target.value as UserRole)}
                            className="px-2.5 py-1 text-xs bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 disabled:opacity-50 focus:outline-none focus:border-amber-600"
                          >
                            <option value="student">Student</option>
                            <option value="lecturer">Lecturer</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB: Courses Management */}
      {tab === 'courses' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => void handleCreateCourse(e)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5"
          >
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Add New Course to Catalogue
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Courses saved here are published immediately to Firestore so students can register and study them.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className={LABEL_CLS}>Course Code</label>
                <input
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="e.g. CSC 201"
                  className={INPUT_CLS}
                />
              </div>
              <div className="lg:col-span-2">
                <label className={LABEL_CLS}>Course Title</label>
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Computer Programming I"
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Faculty</label>
                <input
                  value={newFaculty}
                  onChange={(e) => setNewFaculty(e.target.value)}
                  placeholder="e.g. Faculty of Technology"
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Institution</label>
                <input
                  value={newInst}
                  onChange={(e) => setNewInst(e.target.value)}
                  placeholder="Institution name"
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Level</label>
                <input
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value)}
                  placeholder="100 Level"
                  className={INPUT_CLS}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLS}>Semester</label>
                  <select
                    value={newSem}
                    onChange={(e) => setNewSem(e.target.value as 'Harmattan' | 'Rain')}
                    className={INPUT_CLS}
                  >
                    <option value="Harmattan">Harmattan</option>
                    <option value="Rain">Rain</option>
                  </select>
                </div>
                <div>
                  <label className={LABEL_CLS}>Units</label>
                  <input
                    type="number"
                    min={0}
                    max={12}
                    value={newUnits}
                    onChange={(e) => setNewUnits(Number(e.target.value) || 0)}
                    className={`${INPUT_CLS} font-mono tabular-nums`}
                  />
                </div>
              </div>
              <div>
                <label className={LABEL_CLS}>Target Question Bank</label>
                <input
                  type="number"
                  min={0}
                  max={100000}
                  step={500}
                  value={newTarget}
                  onChange={(e) => setNewTarget(Number(e.target.value) || 0)}
                  className={`${INPUT_CLS} font-mono tabular-nums`}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={busyId === 'create-course'}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                {busyId === 'create-course' ? 'Saving Course…' : 'Add Course'}
              </button>
            </div>
          </form>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Active Catalogue ({filteredCourses.length})
              </h3>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  placeholder="Filter courses…"
                  className={`${INPUT_CLS} pl-9 py-1.5 text-xs`}
                />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-950/40">
                  <tr>
                    <th className="py-3 px-4">Code</th>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-4">Faculty</th>
                    <th className="py-3 px-4">Level / Semester</th>
                    <th className="py-3 px-4 text-right">Target Qs</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredCourses.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-2.5 px-4 text-xs font-mono font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {c.code}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-800 dark:text-slate-200">{c.title}</td>
                      <td className="py-2.5 px-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {c.faculty || '—'}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {c.level} · {c.semester}
                      </td>
                      <td className="py-2.5 px-4 text-xs font-mono text-right tabular-nums text-slate-700 dark:text-slate-300">
                        {(c.targetQuestionCount ?? 0).toLocaleString()}
                      </td>
                      <td className="py-2.5 px-4 text-xs text-right whitespace-nowrap">
                        {confirmDeleteCourseId === c.id ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={busyId === `del-course-${c.id}`}
                              onClick={() => void handleDeleteCourse(c)}
                              className="px-2.5 py-1 text-[11px] font-medium bg-rose-600 text-white rounded-md hover:bg-rose-700"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteCourseId(null)}
                              className="px-2.5 py-1 text-[11px] font-medium border border-slate-300 dark:border-slate-700 rounded-md text-slate-700 dark:text-slate-300"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCourseId(c.id)}
                            className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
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
          </div>
        </div>
      )}

      {/* TAB: Moderation Queue */}
      {tab === 'queue' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            <div className="px-6 py-4 text-xs font-semibold text-slate-900 dark:text-slate-100 bg-slate-50/70 dark:bg-slate-950/40">
              Pending Questions ({reviewQueue.length})
            </div>
            {reviewQueue.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
                No draft or pending-review questions awaiting moderation.
              </div>
            ) : (
              reviewQueue.map((q) => (
                <div key={q.id} className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-medium text-amber-700 dark:text-amber-400">{q.courseId.toUpperCase()}</span>
                      {' · '}
                      <span>{q.status.replace(/_/g, ' ')}</span>
                      {' · '}
                      <span>{q.difficulty}</span>
                      {' · '}
                      <span>{q.sourceClassification.replace(/_/g, ' ')}</span>
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">{q.stem}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Answer: {q.correctAnswer}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={busyId === `q-${q.id}`}
                      onClick={() => void handleQuestionAction(q, 'published')}
                      className="px-3.5 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
                    >
                      Publish
                    </button>
                    <button
                      type="button"
                      disabled={busyId === `q-${q.id}`}
                      onClick={() => void handleQuestionAction(q, 'rejected')}
                      className="px-3.5 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      disabled={busyId === `q-${q.id}`}
                      onClick={() => void handleQuestionAction(q, 'delete')}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40"
                      title="Delete question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            <div className="px-6 py-4 text-xs font-semibold text-slate-900 dark:text-slate-100 bg-slate-50/70 dark:bg-slate-950/40">
              Question Issue Reports ({reports.length})
            </div>
            {reports.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-500 dark:text-slate-400">
                No question issue reports submitted yet.
              </div>
            ) : (
              reports.map((r) => (
                <div key={r.id} className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0 space-y-1">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-medium text-slate-800 dark:text-slate-200">{r.courseId.toUpperCase()}</span>
                      {' · '}
                      <span>{r.status}</span>
                      {' · '}
                      <span>{r.reason.replace(/_/g, ' ')}</span>
                    </div>
                    <div className="text-sm text-slate-900 dark:text-slate-100">
                      {r.details || 'No additional details provided.'}
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Question ID: {r.questionId}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {r.status !== 'resolved' && (
                      <button
                        type="button"
                        disabled={busyId === `rep-${r.id}`}
                        onClick={() => void handleReportStatus(r, 'resolved')}
                        className="px-3.5 py-1.5 text-xs font-medium bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 disabled:opacity-40 whitespace-nowrap"
                      >
                        Resolve
                      </button>
                    )}
                    {r.status !== 'dismissed' && (
                      <button
                        type="button"
                        disabled={busyId === `rep-${r.id}`}
                        onClick={() => void handleReportStatus(r, 'dismissed')}
                        className="px-3.5 py-1.5 text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap"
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

      {/* TAB: Project Files */}
      {tab === 'files' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          <div className="px-6 py-4 text-xs font-semibold text-slate-900 dark:text-slate-100 bg-slate-50/70 dark:bg-slate-950/40">
            Stored Project Files ({diskFiles.length})
          </div>
          {diskFiles.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500 dark:text-slate-400">
              <HardDrive className="w-6 h-6 mx-auto mb-2 text-slate-400" />
              No uploaded files in <code className="font-mono text-xs">public/uploads</code> yet.
            </div>
          ) : (
            diskFiles.map((f) => (
              <div key={f.id} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate text-slate-900 dark:text-slate-100">
                    {f.originalFileName}
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {f.courseCode || 'OTHER'} · {f.relativePath || f.filename} · {formatBytes(f.fileSizeBytes)}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={busyId === `file-${f.id}`}
                  onClick={() => void handleDeleteDiskFile(f)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-400 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 shrink-0 disabled:opacity-40 whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB: Platform Settings */}
      {tab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={(e) => void handleSaveSettings(e)}
            className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5"
          >
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Platform Configuration
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Changes save directly to Firestore and update across the Welcome page and Student Dashboard immediately.
              </p>
            </div>
            <div>
              <label className={LABEL_CLS}>Platform Name</label>
              <input value={sName} onChange={(e) => setSName(e.target.value)} className={INPUT_CLS} />
            </div>
            <div>
              <label className={LABEL_CLS}>Default Institution</label>
              <input value={sInst} onChange={(e) => setSInst(e.target.value)} className={INPUT_CLS} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Academic Session</label>
                <input
                  value={sSession}
                  onChange={(e) => setSSession(e.target.value)}
                  placeholder="e.g. 2026/2027"
                  className={`${INPUT_CLS} font-mono`}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Default Semester</label>
                <select
                  value={sSemester}
                  onChange={(e) => setSSemester(e.target.value as Semester)}
                  className={INPUT_CLS}
                >
                  <option value="Harmattan">Harmattan</option>
                  <option value="Rain">Rain</option>
                </select>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={busyId === 'save-settings'}
                className="px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 whitespace-nowrap"
              >
                {busyId === 'save-settings' ? 'Saving…' : 'Save Platform Settings'}
              </button>
            </div>
          </form>

          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Current Live Values
            </h3>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Name</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">{platformSettings.platformName}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Session</dt>
                <dd className="font-mono font-semibold text-amber-700 dark:text-amber-400">{platformSettings.defaultSession}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Semester</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">{platformSettings.defaultSemester}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Database Seeded</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">{platformSettings.seeded ? 'Yes' : 'Not yet'}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}

      {/* TAB: Audit Logs */}
      {tab === 'logs' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          <div className="px-6 py-4 text-xs font-semibold text-slate-900 dark:text-slate-100 bg-slate-50/70 dark:bg-slate-950/40">
            Activity Audit Log ({logs.length})
          </div>
          {logs.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No audit log entries recorded yet.
            </div>
          ) : (
            logs.map((l) => (
              <div key={l.id} className="px-6 py-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="leading-relaxed">
                  <span className="font-mono font-medium text-amber-700 dark:text-amber-400 mr-2.5">{l.action}</span>
                  <span className="text-slate-800 dark:text-slate-200">{l.summary}</span>
                </div>
                <span className="text-slate-500 dark:text-slate-400 font-mono shrink-0">
                  {l.actorName || l.actorId}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
