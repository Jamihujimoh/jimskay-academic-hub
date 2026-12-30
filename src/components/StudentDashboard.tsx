import { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { ArrowRight, BookOpen, Clock, FileArchive, Target, Zap } from 'lucide-react';
import { STARTER_WEEKLY_ACTIVITY } from '../data/starterCatalogue';
import { OAU_LOGO_FALLBACK_URL, OAU_LOGO_URL } from '../lib/platformConfig';
import type {
  Announcement,
  Course,
  ExamAttempt,
  NavSection,
  PlannerEvent,
  PracticeRecord,
  Topic,
  UserProfile,
  UserProgress,
} from '../types/academic';

interface StudentDashboardProps {
  profile: UserProfile | null;
  defaultSession?: string;
  defaultSemester?: string;
  courses: Course[];
  topics: Topic[];
  progress: UserProgress[];
  practiceRecords: PracticeRecord[];
  examAttempts: ExamAttempt[];
  announcements: Announcement[];
  plannerEvents: PlannerEvent[];
  theme?: 'light' | 'dark';
  onNavigate: (section: NavSection, courseId?: string) => void;
  onSignInPrompt: () => void;
}

export function StudentDashboard({
  profile,
  defaultSession,
  defaultSemester,
  courses,
  topics,
  progress,
  practiceRecords,
  examAttempts,
  announcements,
  plannerEvents,
  theme = 'dark',
  onNavigate,
  onSignInPrompt,
}: StudentDashboardProps) {
  const registeredIds = useMemo(
    () =>
      profile?.registeredCourses && profile.registeredCourses.length > 0
        ? profile.registeredCourses
        : ['mth-101', 'phy-101', 'chm-101', 'gst-111'],
    [profile]
  );

  const registeredCourses = useMemo(
    () => courses.filter((c) => registeredIds.includes(c.id)),
    [courses, registeredIds]
  );

  const completedTopicsCount = useMemo(
    () => progress.filter((p) => p.itemType === 'topic' && p.completed).length,
    [progress]
  );

  const attemptedCount = practiceRecords.length;
  const accuracyPercent = useMemo(() => {
    if (practiceRecords.length === 0) return 0;
    const correct = practiceRecords.filter((r) => r.isCorrect).length;
    return Math.round((correct / practiceRecords.length) * 100);
  }, [practiceRecords]);

  // Weak topic recommendations (honest threshold: requires >= 2 attempts)
  const weakTopics = useMemo(() => {
    const map = new Map<string, { courseId: string; correct: number; total: number }>();
    for (const r of practiceRecords) {
      const entry = map.get(r.topicTitle) || { courseId: r.courseId, correct: 0, total: 0 };
      entry.total += 1;
      if (r.isCorrect) entry.correct += 1;
      map.set(r.topicTitle, entry);
    }
    return Array.from(map.entries())
      .filter(([, s]) => s.total >= 2 && s.correct / s.total < 0.7)
      .map(([topic, s]) => ({
        topic,
        courseId: s.courseId,
        accuracy: Math.round((s.correct / s.total) * 100),
        total: s.total,
      }))
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 4);
  }, [practiceRecords]);

  const weeklyData = useMemo(() => {
    if (practiceRecords.length === 0 && examAttempts.length === 0) {
      return STARTER_WEEKLY_ACTIVITY;
    }
    const base = STARTER_WEEKLY_ACTIVITY.map((d) => ({ ...d }));
    const todayIdx = (new Date().getDay() + 6) % 7;
    base[todayIdx].questions += practiceRecords.length;
    base[todayIdx].minutes += Math.max(5, Math.round(practiceRecords.length * 1.5 + examAttempts.length * 15));
    return base;
  }, [practiceRecords, examAttempts]);

  const upcomingEvents = useMemo(
    () => plannerEvents.filter((e) => !e.completed).slice(0, 4),
    [plannerEvents]
  );

  const firstCourse = registeredCourses[0] || courses[0];

  return (
    <div className="space-y-8">
      {/* Header Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-3.5 min-w-0">
          <img
            src={OAU_LOGO_URL}
            alt="Obafemi Awolowo University Crest"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = OAU_LOGO_FALLBACK_URL;
            }}
            className="w-11 h-11 rounded-xl bg-white p-0.5 border border-slate-200 dark:border-slate-700 object-contain shrink-0 mt-0.5"
          />
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {profile?.institution || 'Obafemi Awolowo University (OAU)'}
              {profile?.college ? ` · ${profile.college}` : ''}
              {profile?.faculty ? ` · ${profile.faculty}` : ''}
              {' · '}
              {profile?.department || '100-Level Foundation'} · {profile?.level || '100 Level'} · {defaultSemester || profile?.semester || 'Harmattan'} · {defaultSession || profile?.session || '2025/2026'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
              {profile ? `Welcome back, ${profile.displayName.split(' ')[0]}` : 'Student Academic Control Centre'}
            </h1>
          </div>
        </div>
        {!profile && (
          <button
            onClick={onSignInPrompt}
            className="px-4 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap self-start md:self-auto"
          >
            Sign in to save progress
          </button>
        )}
      </div>

      {/* Editorial Hairline KPI Strip */}
      <div className="py-5 border-b border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-5">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Registered Courses</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {registeredCourses.length}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Topics Completed</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {completedTopicsCount} / {topics.length}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Questions Attempted</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {attemptedCount}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Practice Accuracy</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {attemptedCount > 0 ? `${accuracyPercent}%` : '—'}
          </div>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <div className="text-xs text-slate-500 dark:text-slate-400">Study Time</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100 mt-1">
            {profile?.studyTimeMinutes ? `${profile.studyTimeMinutes}m` : `${Math.round(attemptedCount * 1.5)}m`}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigate('practice', firstCourse?.id)}
          className="flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-xl hover:opacity-90 transition-opacity"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Zap className="w-4 h-4 shrink-0" />
            Start Practice
          </span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
        <button
          onClick={() => onNavigate('exams', firstCourse?.id)}
          className="flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Clock className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
            Take Mock Exam
          </span>
          <ArrowRight className="w-4 h-4 shrink-0 text-slate-400" />
        </button>
        <button
          onClick={() => onNavigate('past-papers', firstCourse?.id)}
          className="flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <FileArchive className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
            Past Questions
          </span>
          <ArrowRight className="w-4 h-4 shrink-0 text-slate-400" />
        </button>
        <button
          onClick={() => onNavigate('courses', firstCourse?.id)}
          className="flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <BookOpen className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
            Continue Lesson
          </span>
          <ArrowRight className="w-4 h-4 shrink-0 text-slate-400" />
        </button>
      </div>

      {/* Main 2-column workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Course Progress + Activity Chart */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Registered Courses
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  OAU 100-level Harmattan outlines · select any course to open its workspace
                </p>
              </div>
              <button
                onClick={() => onNavigate('courses')}
                className="text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap shrink-0"
              >
                + Register / Manage Courses
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-slate-100 dark:border-slate-800">
              {registeredCourses.slice(0, 6).map((course) => {
                const courseTopics = topics.filter((t) => t.courseId === course.id);
                const done = courseTopics.filter((t) =>
                  progress.some((p) => p.itemType === 'topic' && p.itemId === t.id && p.completed)
                ).length;
                const pct = courseTopics.length > 0 ? Math.round((done / courseTopics.length) * 100) : 0;
                return (
                  <button
                    key={course.id}
                    onClick={() => onNavigate('courses', course.id)}
                    className="group text-left py-4 px-2 -mx-2 rounded-lg border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                        <span className="text-amber-700 dark:text-amber-400 font-medium">{course.code}</span>
                        <span className="tabular-nums">{pct}%</span>
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors mt-1 line-clamp-1">
                        {course.title}
                      </h3>
                    </div>
                    <div className="mt-3">
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-slate-900 dark:bg-amber-500 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 tabular-nums">
                        {done} of {courseTopics.length} topics completed
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Weekly Study Activity
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Questions answered per day across practice and mock exams
                </p>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                Goal: {profile?.weeklyStudyGoalMinutes || 300} min/wk
              </span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={theme === 'dark' ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 12, fill: theme === 'dark' ? '#94a3b8' : '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{
                      fill: theme === 'dark' ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.04)',
                    }}
                    contentStyle={{
                      backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                      border: theme === 'dark' ? '1px solid #1e293b' : '1px solid #e2e8f0',
                      borderRadius: '8px',
                      color: theme === 'dark' ? '#f8fafc' : '#0f172a',
                      fontSize: '12px',
                      boxShadow: '0 4px 16px rgba(15,23,42,0.08)',
                    }}
                  />
                  <Bar
                    dataKey="questions"
                    name="Questions"
                    fill={theme === 'dark' ? '#f59e0b' : '#b45309'}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right: Weak Topics, Recent Results, Upcoming, Announcements */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Recommended Revision Topics
              </h2>
            </div>
            {weakTopics.length > 0 ? (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {weakTopics.map((wt) => (
                  <button
                    key={wt.topic}
                    onClick={() => onNavigate('practice', wt.courseId)}
                    className="w-full py-2.5 text-left flex items-center justify-between gap-2 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                  >
                    <span className="text-xs font-medium truncate">{wt.topic}</span>
                    <span className="text-xs font-mono tabular-nums text-red-600 dark:text-red-400 shrink-0">
                      {wt.accuracy}% ({wt.total})
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Attempt at least two questions per topic in the Practice Centre to unlock data-backed revision recommendations.
              </p>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Recent Exam Results
              </h2>
              <button
                onClick={() => onNavigate('exams')}
                className="text-xs text-amber-700 dark:text-amber-400 hover:underline"
              >
                All attempts
              </button>
            </div>
            {examAttempts.length > 0 ? (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {examAttempts.slice(0, 4).map((att) => (
                  <div key={att.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                        {att.courseCode}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {att.correctCount}/{att.totalQuestions} correct
                      </div>
                    </div>
                    <div className="text-sm font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {att.percentage}%
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                No completed mock exams yet. Start a timed CBT session to track official server-scored results.
              </p>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Upcoming Schedule
              </h2>
              <button
                onClick={() => onNavigate('revision')}
                className="text-xs text-amber-700 dark:text-amber-400 hover:underline"
              >
                Planner
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {upcomingEvents.map((ev) => (
                <div key={ev.id} className="py-2.5">
                  <div className="text-xs font-medium text-slate-900 dark:text-slate-100">
                    {ev.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
                    {ev.date} · {ev.sourceLabel}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              Announcements
            </h2>
            <div className="space-y-3">
              {announcements.slice(0, 2).map((a) => (
                <div key={a.id} className="text-xs leading-relaxed">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">{a.title}</div>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">{a.body}</p>
                  <div className="text-slate-400 dark:text-slate-500 mt-1">{a.authorName}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
