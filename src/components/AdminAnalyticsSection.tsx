import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TOTAL_BANK_QUESTIONS } from '../data/questionBank';
import type { Course, UserProfile } from '../types/academic';

export function toDateSafe(value: unknown): Date | null {
  if (!value) return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m, d] = value.split('-').map(Number);
      return new Date(y, m - 1, d);
    }
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  if (typeof value === 'object') {
    const obj = value as { toDate?: () => Date; seconds?: number };
    if (typeof obj.toDate === 'function') {
      const d = obj.toDate();
      return d instanceof Date && !Number.isNaN(d.getTime()) ? d : null;
    }
    if (typeof obj.seconds === 'number') {
      const d = new Date(obj.seconds * 1000);
      return Number.isNaN(d.getTime()) ? null : d;
    }
  }
  return null;
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function dayKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function getLastActiveDate(u: UserProfile): Date | null {
  const candidates = [
    toDateSafe(u.lastStudyDate),
    toDateSafe(u.updatedAt),
    toDateSafe(u.createdAt),
  ].filter((d): d is Date => Boolean(d));
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.getTime() - a.getTime());
  return candidates[0];
}

export function formatShortDate(d: Date | null): string {
  if (!d) return '—';
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeDay(d: Date | null): string {
  if (!d) return 'Never';
  const todayMs = startOfDay(new Date()).getTime();
  const targetMs = startOfDay(d).getTime();
  const diffDays = Math.round((todayMs - targetMs) / 86400000);
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 30) return `${diffDays}d ago`;
  return formatShortDate(d);
}

interface AdminAnalyticsSectionProps {
  users: UserProfile[];
  courses: Course[];
  reviewQueueCount: number;
  openReportsCount: number;
  diskFilesCount: number;
  loading: boolean;
  theme: 'light' | 'dark';
}

export function AdminAnalyticsSection({
  users,
  courses,
  reviewQueueCount,
  openReportsCount,
  diskFilesCount,
  loading,
  theme,
}: AdminAnalyticsSectionProps) {
  const stats = useMemo(() => {
    const today = startOfDay(new Date());
    const todayMs = today.getTime();
    const dayMs = 86400000;

    let regToday = 0;
    let regYesterday = 0;
    let reg3DaysAgoExact = 0;
    let regLast3Days = 0;
    let regThisWeek = 0; // last 7 days including today (0..6)
    let regLastWeek = 0; // previous 7 days (7..13)
    let regThisMonth = 0; // last 30 days (0..29)

    let activeToday = 0;
    let active7d = 0;
    let active30d = 0;
    let inactive30d = 0;

    let students = 0;
    let lecturers = 0;
    let admins = 0;
    let onboarded = 0;
    let totalStudyMinutes = 0;
    let totalCourseRegs = 0;

    const dailyMap = new Map<string, { label: string; dateKey: string; registrations: number; active: number }>();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(todayMs - i * dayMs);
      const k = dayKey(d);
      const label = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      dailyMap.set(k, { label, dateKey: k, registrations: 0, active: 0 });
    }

    const courseCountMap = new Map<string, number>();
    const facultyCountMap = new Map<string, number>();

    for (const u of users) {
      if (u.role === 'admin') admins++;
      else if (u.role === 'lecturer') lecturers++;
      else students++;

      if (u.onboardingCompleted) onboarded++;
      totalStudyMinutes += Number(u.studyTimeMinutes || 0);

      const regs = Array.isArray(u.registeredCourses) ? u.registeredCourses : [];
      totalCourseRegs += regs.length;
      for (const cid of regs) {
        courseCountMap.set(cid, (courseCountMap.get(cid) || 0) + 1);
      }

      const fac = (u.faculty || 'Unassigned').trim() || 'Unassigned';
      facultyCountMap.set(fac, (facultyCountMap.get(fac) || 0) + 1);

      const created = toDateSafe(u.createdAt);
      if (created) {
        const diffDays = Math.floor((todayMs - startOfDay(created).getTime()) / dayMs);
        if (diffDays === 0) regToday++;
        if (diffDays === 1) regYesterday++;
        if (diffDays === 3) reg3DaysAgoExact++;
        if (diffDays >= 0 && diffDays <= 2) regLast3Days++;
        if (diffDays >= 0 && diffDays <= 6) regThisWeek++;
        if (diffDays >= 7 && diffDays <= 13) regLastWeek++;
        if (diffDays >= 0 && diffDays <= 29) regThisMonth++;
        const bucket = dailyMap.get(dayKey(created));
        if (bucket) bucket.registrations += 1;
      }

      const lastActive = getLastActiveDate(u);
      if (lastActive) {
        const activeDiff = Math.floor((todayMs - startOfDay(lastActive).getTime()) / dayMs);
        if (activeDiff <= 0) activeToday++;
        if (activeDiff <= 6) active7d++;
        if (activeDiff <= 29) active30d++;
        else inactive30d++;
        const bucket = dailyMap.get(dayKey(lastActive));
        if (bucket) bucket.active += 1;
      } else {
        inactive30d++;
      }
    }

    const courseById = new Map(courses.map((c) => [c.id, c]));
    const topCourses = Array.from(courseCountMap.entries())
      .map(([cid, count]) => ({
        id: cid,
        code: courseById.get(cid)?.code || cid.toUpperCase(),
        title: courseById.get(cid)?.title || cid,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const topFaculties = Array.from(facultyCountMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return {
      total: users.length,
      regToday,
      regYesterday,
      reg3DaysAgoExact,
      regLast3Days,
      regThisWeek,
      regLastWeek,
      regThisMonth,
      activeToday,
      active7d,
      active30d,
      inactive30d,
      students,
      lecturers,
      admins,
      onboarded,
      pendingOnboarding: Math.max(0, users.length - onboarded),
      avgCoursesPerUser: users.length > 0 ? (totalCourseRegs / users.length).toFixed(1) : '0.0',
      totalStudyHours: (totalStudyMinutes / 60).toFixed(1),
      dailySeries: Array.from(dailyMap.values()),
      topCourses,
      topFaculties,
    };
  }, [users, courses]);

  const showVal = (val: number | string) => (loading ? '—' : val);
  const maxCourseCount = Math.max(1, stats.topCourses[0]?.count || 1);
  const maxFacCount = Math.max(1, stats.topFaculties[0]?.count || 1);

  const axisColor = theme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = theme === 'dark' ? '#1e293b' : '#e2e8f0';
  const tooltipBg = theme === 'dark' ? '#0f172a' : '#ffffff';
  const tooltipBorder = theme === 'dark' ? '#334155' : '#e2e8f0';

  const kpiItems = [
    {
      label: 'Total Registered Users',
      value: showVal(stats.total.toLocaleString()),
      meta: `${stats.students} students · ${stats.lecturers} lecturers · ${stats.admins} admins`,
    },
    {
      label: 'Registered Today',
      value: showVal(stats.regToday.toLocaleString()),
      meta: `${stats.regYesterday} yesterday`,
    },
    {
      label: 'Registered 3 Days Ago',
      value: showVal(stats.reg3DaysAgoExact.toLocaleString()),
      meta: `${stats.regLast3Days} across last 3 days`,
    },
    {
      label: 'Registered Last Week',
      value: showVal(stats.regLastWeek.toLocaleString()),
      meta: `${stats.regThisWeek} in past 7 days · ${stats.regThisMonth} in 30d`,
    },
    {
      label: 'Active Users (7d)',
      value: showVal(stats.active7d.toLocaleString()),
      meta: `${stats.activeToday} today · ${stats.active30d} in 30d`,
    },
    {
      label: 'Active Today',
      value: showVal(stats.activeToday.toLocaleString()),
      meta: `${stats.inactive30d} inactive >30d`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Primary User Registration & Activity Strip */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              User Registrations &amp; Activity
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live counts computed from Firestore user records and daily activity timestamps
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {loading ? 'Syncing…' : `Avg ${stats.avgCoursesPerUser} courses/user · ${stats.totalStudyHours} study hrs`}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 divide-x divide-y divide-slate-200/80 dark:divide-slate-800">
          {kpiItems.map((item) => (
            <div key={item.label} className="p-5 sm:p-6">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1.5">
                {item.value}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-snug">
                {loading ? 'Loading records…' : item.meta}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 14-Day Growth Chart + Platform Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                14-Day Registration &amp; Activity Trend
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Daily new sign-ups compared with users active each day
              </p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-amber-600 dark:bg-amber-500" />
                New sign-ups
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-700 dark:bg-slate-400" />
                Active users
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.dailySeries} margin={{ top: 4, right: 6, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: theme === 'dark' ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.04)' }}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                  }}
                />
                <Bar
                  dataKey="registrations"
                  name="New sign-ups"
                  fill={theme === 'dark' ? '#f59e0b' : '#b45309'}
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="active"
                  name="Active users"
                  fill={theme === 'dark' ? '#94a3b8' : '#334155'}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Health & Account Breakdown */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Platform Operations Summary
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-4">
              Live inventory and moderation status
            </p>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {[
                ['Active Courses', courses.length],
                ['Question Bank Size', TOTAL_BANK_QUESTIONS.toLocaleString()],
                ['Pending Review Queue', reviewQueueCount],
                ['Open Issue Reports', openReportsCount],
                ['Stored Project Files', diskFilesCount],
                ['Onboarding Completed', loading ? '—' : `${stats.onboarded} / ${stats.total}`],
                ['Pending Onboarding', loading ? '—' : stats.pendingOnboarding],
                ['Students / Staff', loading ? '—' : `${stats.students} / ${stats.lecturers + stats.admins}`],
              ].map(([label, val]) => (
                <div key={String(label)} className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400">{label}</dt>
                  <dd className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Popular Courses & Top Faculties */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Most Registered Courses
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-4">
            Ranked by how many user profiles include each course
          </p>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-8 rounded bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
              ))}
            </div>
          ) : stats.topCourses.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
              No course registrations recorded yet.
            </p>
          ) : (
            <div className="space-y-3">
              {stats.topCourses.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="truncate text-slate-800 dark:text-slate-200">
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 mr-1.5">
                        {item.code}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">{item.title}</span>
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 shrink-0">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-600 dark:bg-amber-500"
                      style={{ width: `${Math.max(4, Math.round((item.count / maxCourseCount) * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Users by Faculty
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-4">
            Distribution of registered accounts across faculties
          </p>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-8 rounded bg-slate-100 dark:bg-slate-800/70 animate-pulse" />
              ))}
            </div>
          ) : stats.topFaculties.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
              No faculty data available yet.
            </p>
          ) : (
            <div className="space-y-3">
              {stats.topFaculties.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="truncate text-slate-800 dark:text-slate-200">{item.name}</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 shrink-0">
                      {item.count}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-800 dark:bg-slate-400"
                      style={{ width: `${Math.max(4, Math.round((item.count / maxFacCount) * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
