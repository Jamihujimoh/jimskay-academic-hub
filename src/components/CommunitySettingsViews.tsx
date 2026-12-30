import { useState } from 'react';
import { Download, Flag, MessageSquare, Moon, Sun, Trash2 } from 'lucide-react';
import type { Announcement, Course, DiscussionPost, UserProfile, UserRole } from '../types/academic';
import {
  DEPARTMENTS_BY_FACULTY,
  FACULTIES_BY_COLLEGE,
  FACULTIES_BY_OAU,
  OAU_COLLEGES,
} from '../lib/platformConfig';

interface CommunityViewProps {
  courses: Course[];
  announcements: Announcement[];
  discussions: DiscussionPost[];
  isSignedIn: boolean;
  displayName: string;
  role: UserRole;
  onCreatePost: (courseId: string, title: string, body: string, authorName: string, role: UserRole) => Promise<void>;
  onFlagPost: (postId: string) => Promise<void>;
  onSignInPrompt: () => void;
}

export function CommunityView({
  courses,
  announcements,
  discussions,
  isSignedIn,
  displayName,
  role,
  onCreatePost,
  onFlagPost,
  onSignInPrompt,
}: CommunityViewProps) {
  const [courseId, setCourseId] = useState(courses[0]?.id || 'mth-101');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignedIn) {
      onSignInPrompt();
      return;
    }
    if (!title.trim() || !body.trim()) return;
    await onCreatePost(courseId, title.trim(), body.trim(), displayName, role);
    setTitle('');
    setBody('');
  };

  const visiblePosts = discussions.filter(
    (p) => filterCourse === 'all' || p.courseId === filterCourse
  );

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Community & Announcements
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Course discussions display only public names and roles—student email addresses remain strictly private.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold">Start a Course Discussion</h2>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Discussion topic title..."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              placeholder="Share a clear academic question, study insight, or worked derivation..."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
              >
                Post Discussion
              </button>
            </div>
          </form>

          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Recent Threads</h2>
            <select
              value={filterCourse}
              onChange={(e) => setFilterCourse(e.target.value)}
              className="px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
            >
              <option value="all">All courses</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            {visiblePosts.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500">
                <MessageSquare className="w-6 h-6 mx-auto mb-2 text-slate-400" />
                No discussion threads yet. Start the first conversation above.
              </div>
            ) : (
              visiblePosts.map((post) => {
                const c = courses.find((x) => x.id === post.courseId);
                return (
                  <div
                    key={post.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                      <span>
                        {c?.code || post.courseId.toUpperCase()} · {post.authorName} ({post.authorRole})
                      </span>
                      {isSignedIn && (
                        <button
                          onClick={() => void onFlagPost(post.id)}
                          className="text-slate-400 hover:text-red-600"
                          title="Report post for moderation"
                        >
                          <Flag className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{post.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{post.body}</p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold">Official Announcements</h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {announcements.map((a) => (
              <div key={a.id} className="py-3 space-y-1">
                <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
                  {a.priority} · {a.authorName}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{a.title}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

interface SettingsViewProps {
  profile: UserProfile | null;
  courses?: Course[];
  registeredCourseIds?: string[];
  onToggleRegister?: (courseId: string) => Promise<void>;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onUpdateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  onDeleteAccount: () => Promise<void>;
  onSignOut: () => void;
  onSignInPrompt: () => void;
}

export function SettingsView({
  profile,
  courses = [],
  registeredCourseIds = [],
  onToggleRegister,
  theme,
  onToggleTheme,
  onUpdateProfile,
  onDeleteAccount,
  onSignOut,
  onSignInPrompt,
}: SettingsViewProps) {
  const initialCol =
    profile?.college && OAU_COLLEGES.includes(profile.college)
      ? profile.college
      : profile?.faculty && FACULTIES_BY_COLLEGE['College of Health Sciences'].includes(profile.faculty)
        ? 'College of Health Sciences'
        : OAU_COLLEGES[0];

  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [college, setCollege] = useState(initialCol);
  const [faculty, setFaculty] = useState(profile?.faculty || FACULTIES_BY_COLLEGE[initialCol]?.[0] || FACULTIES_BY_OAU[0]);
  const [department, setDepartment] = useState(profile?.department || '');
  const [goal, setGoal] = useState(profile?.weeklyStudyGoalMinutes || 300);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const availableFaculties = FACULTIES_BY_COLLEGE[college] || FACULTIES_BY_OAU;
  const availableDepts = DEPARTMENTS_BY_FACULTY[faculty] || [];

  const handleCollegeChange = (nextCollege: string) => {
    setCollege(nextCollege);
    const nextFacs = FACULTIES_BY_COLLEGE[nextCollege] || FACULTIES_BY_OAU;
    const nextFac = nextFacs.includes(faculty) ? faculty : nextFacs[0];
    setFaculty(nextFac);
    const nextDepts = DEPARTMENTS_BY_FACULTY[nextFac] || [];
    if (nextDepts.length > 0 && !nextDepts.includes(department)) {
      setDepartment(nextDepts[0]);
    }
  };

  const handleFacultyChange = (nextFaculty: string) => {
    setFaculty(nextFaculty);
    const nextDepts = DEPARTMENTS_BY_FACULTY[nextFaculty] || [];
    if (nextDepts.length > 0 && !nextDepts.includes(department)) {
      setDepartment(nextDepts[0]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    await onUpdateProfile({
      displayName: displayName.trim() || profile.displayName,
      college: college === 'None (Direct Faculty)' ? '' : college,
      faculty,
      department: department.trim(),
      weeklyStudyGoalMinutes: Math.max(30, Math.min(4000, Number(goal) || 300)),
      themePreference: theme,
    });
    setSavedMsg('Preferences saved.');
    setTimeout(() => setSavedMsg(null), 3000);
  };

  const exportProfileJson = () => {
    if (!profile) return;
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jimskay-profile-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="pb-5 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Account, Theme & Privacy Settings
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Manage your appearance preferences, academic details, data export, and account controls.
        </p>
      </div>

      {/* Theme Appearance */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold">Theme & Appearance</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Currently using {theme === 'dark' ? 'Dark' : 'Light'} mode across all portals.
          </p>
        </div>
        <button
          onClick={onToggleTheme}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          Switch to {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>

      {!profile ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Sign in to edit your profile, set weekly study goals, and export account data.
          </p>
          <button
            onClick={onSignInPrompt}
            className="px-4 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
          >
            Sign In with Email
          </button>
        </div>
      ) : (
        <>
          <form
            onSubmit={(e) => void handleSave(e)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
          >
            <h2 className="text-sm font-semibold">Academic Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Display Name</label>
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">College</label>
                <select
                  value={college}
                  onChange={(e) => handleCollegeChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                >
                  {OAU_COLLEGES.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Faculty</label>
                <select
                  value={faculty}
                  onChange={(e) => handleFacultyChange(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                >
                  {availableFaculties.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Department</label>
                <input
                  list="settings-dept-list"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Select or enter department"
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
                <datalist id="settings-dept-list">
                  {availableDepts.map((d) => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Weekly Study Goal (minutes)</label>
                <input
                  type="number"
                  min={30}
                  max={4000}
                  value={goal}
                  onChange={(e) => setGoal(Number(e.target.value) || 300)}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Private Email</label>
                <input
                  disabled
                  value={profile.email || '—'}
                  className="w-full px-3 py-2 text-sm bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500"
                />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-emerald-700 dark:text-emerald-400">{savedMsg || ''}</span>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
              >
                Save Changes
              </button>
            </div>
          </form>

          {courses.length > 0 && onToggleRegister && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Registered Courses ({registeredCourseIds.length} of {courses.length})
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Select any course below to immediately add or remove it from your dashboard, practice center, and exams.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {courses.map((course) => {
                  const isReg = registeredCourseIds.includes(course.id);
                  return (
                    <label
                      key={course.id}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        isReg
                          ? 'border-amber-500/70 bg-amber-50/70 dark:bg-amber-500/10'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isReg}
                        onChange={() => void onToggleRegister(course.id)}
                        className="mt-0.5 accent-amber-600 rounded"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {course.code}
                        </span>
                        <span className="block text-xs text-slate-600 dark:text-slate-400 truncate">
                          {course.title}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="text-sm font-semibold">Privacy & Data Controls</h2>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={exportProfileJson}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Download className="w-3.5 h-3.5" />
                Export My Data (JSON)
              </button>
              <button
                onClick={onSignOut}
                className="px-3.5 py-2 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Sign Out
              </button>
              <button
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-red-200 dark:border-red-900 text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Account Data
              </button>
            </div>
            {confirmDelete && (
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 space-y-2">
                <p className="text-xs text-red-700 dark:text-red-300">
                  This permanently deletes your profile document and signs you out. This cannot be undone.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => void onDeleteAccount()}
                    className="px-3 py-1.5 text-xs font-medium bg-red-600 text-white rounded"
                  >
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
