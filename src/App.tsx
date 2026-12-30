import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  FileArchive,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  Menu,
  MessageSquare,
  Moon,
  Search,
  Settings,
  Shield,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { WelcomeView } from './components/WelcomeView';
import { AuthModal, type AuthModalMode } from './components/AuthModal';
import { OnboardingFlow } from './components/OnboardingFlow';
import { StudentDashboard } from './components/StudentDashboard';
import { CoursesView } from './components/CoursesView';
import { LibraryReaderView } from './components/LibraryReaderView';
import { PracticeCenterView } from './components/PracticeCenterView';
import { ExamCenterView } from './components/ExamCenterView';
import { PastPapersView } from './components/PastPapersView';
import { RevisionPlannerView } from './components/RevisionPlannerView';
import { AssistantView } from './components/AssistantView';
import { CommunityView, SettingsView } from './components/CommunitySettingsViews';
import { LecturerPortalView } from './components/LecturerPortalView';
import { AdminPortalView } from './components/AdminPortalView';
import { MathText } from './components/MathText';
import { cleanQuestionStem } from './lib/questionFormat';
import { OAU_LOGO_FALLBACK_URL, OAU_LOGO_URL } from './lib/platformConfig';
import {
  createDiscussionPost,
  createFlashcard,
  createPlannerEvent,
  deleteFlashcard,
  fetchAnnouncements,
  fetchCourses,
  fetchDiscussions,
  fetchMaterials,
  fetchMyExamAttempts,
  fetchMyFlashcards,
  fetchMyPracticeRecords,
  fetchMyProgress,
  fetchPastPapers,
  fetchPlannerEvents,
  fetchQuestions,
  fetchTopics,
  flagDiscussionPost,
  reviewFlashcard,
  saveExamAttempt,
  savePracticeRecord,
  submitQuestionReport,
  togglePlannerEvent,
  upsertUserProgress,
} from './lib/firestoreService';
import type {
  Announcement,
  Course,
  DiscussionPost,
  ExamAttempt,
  Flashcard,
  Material,
  NavSection,
  PastPaper,
  PlannerEvent,
  PracticeRecord,
  Question,
  Topic,
  UserProgress,
} from './types/academic';

function AppShell() {
  const {
    authReady,
    user,
    profile,
    role,
    platformSettings,
    refreshPlatformSettings,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    sendPasswordReset,
    signOut,
    updateProfileFields,
    deleteAccountData,
    theme,
    toggleTheme,
    authError,
    isPopupAuthError,
    googleLoading,
    clearAuthError,
    getIdToken,
  } = useAuth();

  const [previewMode, setPreviewMode] = useState(false);
  const [skipOnboarding, setSkipOnboarding] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('login');
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [focusCourseId, setFocusCourseId] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');

  const openAuthModal = useCallback((mode: AuthModalMode = 'login') => {
    clearAuthError();
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, [clearAuthError]);

  // Shared domain data
  const [courses, setCourses] = useState<Course[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [pastPapers, setPastPapers] = useState<PastPaper[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [discussions, setDiscussions] = useState<DiscussionPost[]>([]);
  const [plannerEvents, setPlannerEvents] = useState<PlannerEvent[]>([]);
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [practiceRecords, setPracticeRecords] = useState<PracticeRecord[]>([]);
  const [examAttempts, setExamAttempts] = useState<ExamAttempt[]>([]);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);

  const isStaff = role === 'lecturer' || role === 'admin';

  const loadAcademicData = useCallback(async () => {
    const [c, t, m, q, pp, ann, disc, ev] = await Promise.all([
      fetchCourses(isStaff),
      fetchTopics(undefined, isStaff),
      fetchMaterials(undefined, isStaff),
      fetchQuestions(undefined, isStaff),
      fetchPastPapers(),
      fetchAnnouncements(),
      fetchDiscussions(),
      fetchPlannerEvents(),
    ]);
    setCourses(c);
    setTopics(t);
    setMaterials(m);
    setQuestions(q);
    setPastPapers(pp);
    setAnnouncements(ann);
    setDiscussions(disc);
    setPlannerEvents(ev);

    if (user) {
      const [prog, pr, ea, fc] = await Promise.all([
        fetchMyProgress().catch(() => []),
        fetchMyPracticeRecords().catch(() => []),
        fetchMyExamAttempts().catch(() => []),
        fetchMyFlashcards().catch(() => []),
      ]);
      setProgress(prog);
      setPracticeRecords(pr);
      setExamAttempts(ea);
      setFlashcards(fc);
    } else {
      setProgress([]);
      setPracticeRecords([]);
      setExamAttempts([]);
      setFlashcards([]);
    }
  }, [user, isStaff]);

  useEffect(() => {
    if (!authReady) return;
    void loadAcademicData();
  }, [authReady, loadAcademicData]);

  const navigate = useCallback((section: NavSection, courseId?: string) => {
    setActiveSection(section);
    setFocusCourseId(courseId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const registeredCourseIds = useMemo(
    () =>
      profile?.registeredCourses && profile.registeredCourses.length > 0
        ? profile.registeredCourses
        : ['mth-101', 'phy-101', 'chm-101', 'gst-111'],
    [profile]
  );

  const registeredCourseSet = useMemo(
    () => new Set(registeredCourseIds),
    [registeredCourseIds]
  );

  const registeredCourses = useMemo(
    () => courses.filter((c) => registeredCourseSet.has(c.id)),
    [courses, registeredCourseSet]
  );

  const registeredCourseCodes = useMemo(
    () => new Set(registeredCourses.map((c) => c.code.replace(/\s+/g, '').toUpperCase())),
    [registeredCourses]
  );

  const registeredPublishedTopics = useMemo(
    () => topics.filter((t) => t.status === 'published' && registeredCourseSet.has(t.courseId)),
    [topics, registeredCourseSet]
  );

  const registeredPublishedQuestions = useMemo(
    () => questions.filter((q) => q.status === 'published' && registeredCourseSet.has(q.courseId)),
    [questions, registeredCourseSet]
  );

  const registeredMaterials = useMemo(
    () => materials.filter((m) => registeredCourseSet.has(m.courseId)),
    [materials, registeredCourseSet]
  );

  const registeredPastPapers = useMemo(
    () => pastPapers.filter((p) => registeredCourseSet.has(p.courseId)),
    [pastPapers, registeredCourseSet]
  );

  const registeredPracticeRecords = useMemo(
    () => practiceRecords.filter((r) => registeredCourseSet.has(r.courseId)),
    [practiceRecords, registeredCourseSet]
  );

  const registeredExamAttempts = useMemo(
    () => examAttempts.filter((a) => registeredCourseSet.has(a.courseId)),
    [examAttempts, registeredCourseSet]
  );

  const registeredFlashcards = useMemo(
    () => flashcards.filter((f) => registeredCourseSet.has(f.courseId)),
    [flashcards, registeredCourseSet]
  );

  const registeredPlannerEvents = useMemo(
    () =>
      plannerEvents.filter(
        (e) =>
          !e.courseCode ||
          registeredCourseCodes.has(e.courseCode.replace(/\s+/g, '').toUpperCase())
      ),
    [plannerEvents, registeredCourseCodes]
  );

  const registeredAnnouncements = useMemo(
    () => announcements.filter((a) => !a.courseId || registeredCourseSet.has(a.courseId)),
    [announcements, registeredCourseSet]
  );

  const registeredDiscussions = useMemo(
    () => discussions.filter((d) => registeredCourseSet.has(d.courseId)),
    [discussions, registeredCourseSet]
  );

  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return { courses: [], topics: [], questions: [], papers: [] };
    return {
      courses: registeredCourses.filter(
        (c) => c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)
      ).slice(0, 5),
      topics: registeredPublishedTopics.filter(
        (t) => t.title.toLowerCase().includes(q) || (t.subtopic || '').toLowerCase().includes(q)
      ).slice(0, 5),
      questions: registeredPublishedQuestions.filter(
        (item) => item.stem.toLowerCase().includes(q) || item.topicTitle.toLowerCase().includes(q)
      ).slice(0, 5),
      papers: registeredPastPapers.filter(
        (p) => p.courseCode.toLowerCase().includes(q) || p.session.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [globalQuery, registeredCourses, registeredPublishedTopics, registeredPublishedQuestions, registeredPastPapers]);

  // Loading gate
  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA] dark:bg-[#080D16]">
        <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
          Loading {platformSettings.platformName}...
        </div>
      </div>
    );
  }

  // Welcome landing view when not signed in and not exploring preview
  if (!user && !previewMode) {
    return (
      <>
        <WelcomeView
          platformName={platformSettings.platformName}
          session={platformSettings.defaultSession}
          semester={platformSettings.defaultSemester}
          courses={courses}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSignInWithGoogle={() => void signInWithGoogle()}
          googleLoading={googleLoading}
          isPopupAuthError={isPopupAuthError}
          onSignIn={() => openAuthModal('login')}
          onRegister={() => openAuthModal('register')}
          onExplorePreview={(courseId) => {
            setPreviewMode(true);
            if (courseId) {
              navigate('courses', courseId);
            }
          }}
          authError={authError}
        />
        <AuthModal
          open={authModalOpen}
          initialMode={authModalMode}
          key={authModalOpen ? authModalMode : 'closed'}
          platformName={platformSettings.platformName}
          onClose={() => setAuthModalOpen(false)}
          onSignInWithGoogle={signInWithGoogle}
          onSignIn={signInWithEmail}
          onRegister={registerWithEmail}
          onResetPassword={sendPasswordReset}
          authError={authError}
          isPopupAuthError={isPopupAuthError}
          clearAuthError={clearAuthError}
        />
      </>
    );
  }

  // First-time student onboarding
  if (user && profile && !profile.onboardingCompleted && !skipOnboarding && role === 'student') {
    return (
      <OnboardingFlow
        profile={profile}
        courses={courses}
        platformName={platformSettings.platformName}
        onComplete={updateProfileFields}
        onSkip={() => setSkipOnboarding(true)}
      />
    );
  }

  const navItems: Array<{ id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'library', label: 'Slides & Reader', icon: FileText },
    { id: 'practice', label: 'Practice Bank', icon: Zap },
    { id: 'exams', label: 'CBT Exams', icon: Clock },
    { id: 'past-papers', label: 'Past Papers', icon: FileArchive },
    { id: 'revision', label: 'Revision & Planner', icon: Calendar },
    { id: 'assistant', label: 'Study Assistant', icon: Sparkles },
    { id: 'community', label: 'Community', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const publishedQuestions = questions.filter((q) => q.status === 'published');
  const publishedTopics = topics.filter((t) => t.status === 'published');

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#080D16] text-slate-900 dark:text-slate-100 flex transition-colors duration-200">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0B1220] sticky top-0 h-screen">
        <div className="h-16 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <button
            onClick={() => navigate('dashboard')}
            className="flex items-center gap-2.5 min-w-0 font-display font-bold text-sm tracking-tight text-left"
          >
            <img
              src={OAU_LOGO_URL}
              alt="Obafemi Awolowo University Crest"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = OAU_LOGO_FALLBACK_URL;
              }}
              className="w-8 h-8 rounded-lg bg-white p-0.5 border border-slate-200 dark:border-slate-700 object-contain shrink-0"
            />
            <span className="truncate">{platformSettings.platformName}</span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          {isStaff && (
            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 space-y-0.5">
              <div className="px-3 pb-1 text-xs font-medium text-slate-400">
                Staff Workspaces
              </div>
              <button
                onClick={() => navigate('lecturer-home')}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors whitespace-nowrap ${
                  activeSection === 'lecturer-home'
                    ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                Lecturer Portal
              </button>
              {role === 'admin' && (
                <button
                  onClick={() => navigate('admin-home')}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors whitespace-nowrap ${
                    activeSection === 'admin-home'
                      ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 font-medium'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <Shield className="w-4 h-4 shrink-0" />
                  Admin Console
                </button>
              )}
            </div>
          )}
        </nav>

        <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          {user && profile ? (
            <div className="min-w-0">
              <div className="text-xs font-semibold truncate">{profile.displayName}</div>
              <div className="text-xs text-slate-500 capitalize">{role}</div>
            </div>
          ) : (
            <button
              onClick={() => openAuthModal('login')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </button>
          )}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Top Bar */}
        <header className="sticky top-0 z-20 h-14 bg-white/90 dark:bg-[#080D16]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <img
              src={OAU_LOGO_URL}
              alt="OAU Crest"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = OAU_LOGO_FALLBACK_URL;
              }}
              className="lg:hidden w-7 h-7 rounded-md bg-white p-0.5 border border-slate-200 dark:border-slate-700 object-contain shrink-0"
            />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400 truncate">
              {activeSection === 'lecturer-home'
                ? 'Lecturer Portal'
                : activeSection === 'admin-home'
                  ? 'Administrator Console'
                  : navItems.find((n) => n.id === activeSection)?.label || 'Dashboard'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-slate-500 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search hub...</span>
            </button>
            <button
              onClick={toggleTheme}
              className="lg:hidden p-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-3 grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-3 py-2 text-xs text-left rounded-lg ${
                  activeSection === item.id
                    ? 'bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 font-medium'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            {isStaff && (
              <button
                onClick={() => navigate('lecturer-home')}
                className="px-3 py-2 text-xs text-left rounded-lg text-amber-700 dark:text-amber-400 font-medium"
              >
                Lecturer Portal
              </button>
            )}
            {role === 'admin' && (
              <button
                onClick={() => navigate('admin-home')}
                className="px-3 py-2 text-xs text-left rounded-lg text-amber-700 dark:text-amber-400 font-medium"
              >
                Admin Console
              </button>
            )}
          </div>
        )}

        {/* Active Page Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-20 lg:pb-10">
          {activeSection === 'dashboard' && (
            <StudentDashboard
              profile={profile}
              defaultSession={platformSettings.defaultSession}
              defaultSemester={platformSettings.defaultSemester}
              courses={registeredCourses}
              topics={registeredPublishedTopics}
              progress={progress}
              practiceRecords={registeredPracticeRecords}
              examAttempts={registeredExamAttempts}
              announcements={registeredAnnouncements}
              plannerEvents={registeredPlannerEvents}
              theme={theme}
              onNavigate={navigate}
              onSignInPrompt={() => openAuthModal('login')}
            />
          )}

          {activeSection === 'courses' && (
            <CoursesView
              courses={courses}
              topics={publishedTopics}
              materials={materials}
              questions={publishedQuestions}
              pastPapers={pastPapers}
              progress={progress}
              registeredCourseIds={registeredCourseIds}
              initialCourseId={focusCourseId}
              onToggleRegister={async (courseId) => {
                if (!user) {
                  openAuthModal('login');
                  return;
                }
                const next = registeredCourseIds.includes(courseId)
                  ? registeredCourseIds.filter((id) => id !== courseId)
                  : [...registeredCourseIds, courseId];
                await updateProfileFields({ registeredCourses: next });
              }}
              onToggleTopicComplete={async (topic) => {
                if (!user) {
                  openAuthModal('login');
                  return;
                }
                const existing = progress.find((p) => p.itemType === 'topic' && p.itemId === topic.id);
                await upsertUserProgress('topic', topic.id, topic.courseId, {
                  completed: !existing?.completed,
                });
                setProgress(await fetchMyProgress());
              }}
              onToggleBookmark={async (itemType, itemId, courseId) => {
                if (!user) {
                  openAuthModal('login');
                  return;
                }
                const existing = progress.find((p) => p.itemType === itemType && p.itemId === itemId);
                await upsertUserProgress(itemType, itemId, courseId, {
                  bookmarked: !existing?.bookmarked,
                });
                setProgress(await fetchMyProgress());
              }}
              onSignInPrompt={() => openAuthModal('login')}
              onNavigate={navigate}
            />
          )}

          {activeSection === 'library' && (
            <LibraryReaderView
              courses={registeredCourses}
              materials={registeredMaterials}
              progress={progress}
              initialCourseId={focusCourseId && registeredCourseSet.has(focusCourseId) ? focusCourseId : undefined}
              onSaveReaderState={async (material, lastPage, annotation) => {
                if (!user) {
                  openAuthModal('login');
                  return;
                }
                await upsertUserProgress('material', material.id, material.courseId, {
                  lastPage,
                  annotation,
                });
                setProgress(await fetchMyProgress());
              }}
              onToggleBookmark={async (material) => {
                if (!user) {
                  openAuthModal('login');
                  return;
                }
                const existing = progress.find((p) => p.itemType === 'material' && p.itemId === material.id);
                await upsertUserProgress('material', material.id, material.courseId, {
                  bookmarked: !existing?.bookmarked,
                });
                setProgress(await fetchMyProgress());
              }}
              onSignInPrompt={() => openAuthModal('login')}
              onNavigate={navigate}
            />
          )}

          {activeSection === 'practice' && (
            <PracticeCenterView
              courses={registeredCourses}
              questions={registeredPublishedQuestions}
              practiceRecords={registeredPracticeRecords}
              initialCourseId={focusCourseId && registeredCourseSet.has(focusCourseId) ? focusCourseId : undefined}
              isSignedIn={Boolean(user)}
              onRecordPractice={async (q, selectedAnswer, isCorrect, bookmarked) => {
                await savePracticeRecord({
                  courseId: q.courseId,
                  questionId: q.id,
                  topicTitle: q.topicTitle,
                  difficulty: q.difficulty,
                  selectedAnswer,
                  isCorrect,
                  bookmarked,
                  timeSpentSeconds: 30,
                });
                setPracticeRecords(await fetchMyPracticeRecords());
              }}
              onReportQuestion={submitQuestionReport}
              onSignInPrompt={() => openAuthModal('login')}
            />
          )}

          {activeSection === 'exams' && (
            <ExamCenterView
              courses={registeredCourses}
              questions={registeredPublishedQuestions}
              examAttempts={registeredExamAttempts}
              initialCourseId={focusCourseId && registeredCourseSet.has(focusCourseId) ? focusCourseId : undefined}
              isSignedIn={Boolean(user)}
              getIdToken={getIdToken}
              onSaveAttempt={async (att) => {
                await saveExamAttempt(att);
                setExamAttempts(await fetchMyExamAttempts());
              }}
              onSignInPrompt={() => openAuthModal('login')}
            />
          )}

          {activeSection === 'past-papers' && (
            <PastPapersView
              courses={registeredCourses}
              pastPapers={registeredPastPapers}
              initialCourseId={focusCourseId && registeredCourseSet.has(focusCourseId) ? focusCourseId : undefined}
            />
          )}

          {activeSection === 'revision' && (
            <RevisionPlannerView
              courses={registeredCourses}
              flashcards={registeredFlashcards}
              plannerEvents={registeredPlannerEvents}
              isSignedIn={Boolean(user)}
              onCreateFlashcard={async (cId, front, back) => {
                await createFlashcard(cId, front, back);
                setFlashcards(await fetchMyFlashcards());
              }}
              onReviewFlashcard={async (card, quality) => {
                await reviewFlashcard(card, quality);
                setFlashcards(await fetchMyFlashcards());
              }}
              onDeleteFlashcard={async (cardId) => {
                await deleteFlashcard(cardId);
                setFlashcards(await fetchMyFlashcards());
              }}
              onCreateEvent={async (evt) => {
                await createPlannerEvent(evt);
                setPlannerEvents(await fetchPlannerEvents());
              }}
              onToggleEvent={async (evt) => {
                await togglePlannerEvent(evt);
                setPlannerEvents(await fetchPlannerEvents());
              }}
              onSignInPrompt={() => openAuthModal('login')}
            />
          )}

          {activeSection === 'assistant' && (
            <AssistantView
              courses={registeredCourses}
              isSignedIn={Boolean(user)}
              getIdToken={getIdToken}
              onSignInPrompt={() => openAuthModal('login')}
            />
          )}

          {activeSection === 'community' && (
            <CommunityView
              courses={registeredCourses}
              announcements={registeredAnnouncements}
              discussions={registeredDiscussions}
              isSignedIn={Boolean(user)}
              displayName={profile?.displayName || 'Student'}
              role={role}
              onCreatePost={async (cId, title, body, authorName, authorRole) => {
                await createDiscussionPost(cId, title, body, authorName, authorRole);
                setDiscussions(await fetchDiscussions());
              }}
              onFlagPost={async (postId) => {
                await flagDiscussionPost(postId);
                setDiscussions(await fetchDiscussions());
              }}
              onSignInPrompt={() => openAuthModal('login')}
            />
          )}

          {activeSection === 'settings' && (
            <SettingsView
              profile={profile}
              courses={courses}
              registeredCourseIds={registeredCourseIds}
              onToggleRegister={async (courseId) => {
                if (!user) {
                  openAuthModal('login');
                  return;
                }
                const next = registeredCourseIds.includes(courseId)
                  ? registeredCourseIds.filter((id) => id !== courseId)
                  : [...registeredCourseIds, courseId];
                await updateProfileFields({ registeredCourses: next });
              }}
              theme={theme}
              onToggleTheme={toggleTheme}
              onUpdateProfile={updateProfileFields}
              onDeleteAccount={deleteAccountData}
              onSignOut={() => void signOut()}
              onSignInPrompt={() => openAuthModal('login')}
            />
          )}

          {activeSection === 'lecturer-home' && isStaff && (
            <LecturerPortalView
              courses={courses}
              displayName={profile?.displayName || 'Lecturer'}
              isAdmin={role === 'admin'}
              getIdToken={getIdToken}
              onDataChanged={loadAcademicData}
            />
          )}

          {activeSection === 'admin-home' && role === 'admin' && (
            <AdminPortalView
              courses={courses}
              questions={questions}
              platformSettings={platformSettings}
              getIdToken={getIdToken}
              onDataChanged={async () => {
                await refreshPlatformSettings();
                await loadAcademicData();
              }}
            />
          )}
        </main>

        {/* Compact Mobile Bottom Nav */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 h-14 bg-white/95 dark:bg-[#080D16]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-5 z-20 no-print">
          {[
            { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
            { id: 'courses', label: 'Courses', icon: BookOpen },
            { id: 'practice', label: 'Practice', icon: Zap },
            { id: 'exams', label: 'Exams', icon: Clock },
            { id: 'library', label: 'Slides', icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id as NavSection)}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
                  active ? 'text-amber-700 dark:text-amber-400' : 'text-slate-500'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                autoFocus
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Search courses, topics, practice questions, or past papers..."
                className="flex-1 text-sm bg-transparent outline-none"
              />
              <button onClick={() => setSearchOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 max-h-96 overflow-y-auto space-y-4 text-xs">
              {!globalQuery.trim() ? (
                <p className="text-slate-500 text-center py-6">
                  Start typing a course code (e.g. MTH 101), topic, or concept...
                </p>
              ) : (
                <>
                  {searchResults.courses.length > 0 && (
                    <div>
                      <div className="font-semibold text-slate-400 mb-1.5">Courses</div>
                      {searchResults.courses.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setSearchOpen(false);
                            navigate('courses', c.id);
                          }}
                          className="w-full text-left py-2 px-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 flex justify-between"
                        >
                          <span className="font-medium">{c.title}</span>
                          <span className="font-mono text-slate-500">{c.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.topics.length > 0 && (
                    <div>
                      <div className="font-semibold text-slate-400 mb-1.5">Topics</div>
                      {searchResults.topics.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => {
                            setSearchOpen(false);
                            navigate('courses', t.courseId);
                          }}
                          className="w-full text-left py-2 px-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          {t.title}
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.questions.length > 0 && (
                    <div>
                      <div className="font-semibold text-slate-400 mb-1.5">Practice Questions</div>
                      {searchResults.questions.map((q) => (
                        <button
                          key={q.id}
                          onClick={() => {
                            setSearchOpen(false);
                            navigate('practice', q.courseId);
                          }}
                          className="w-full text-left py-2 px-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 truncate"
                        >
                          <MathText text={cleanQuestionStem(q.stem)} richInline />
                        </button>
                      ))}
                    </div>
                  )}
                  {searchResults.papers.length > 0 && (
                    <div>
                      <div className="font-semibold text-slate-400 mb-1.5">Past Papers Archive</div>
                      {searchResults.papers.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setSearchOpen(false);
                            navigate('past-papers', p.courseId);
                          }}
                          className="w-full text-left py-2 px-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          {p.courseCode} · {p.session} · {p.examType}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <AuthModal
        open={authModalOpen}
        initialMode={authModalMode}
        key={authModalOpen ? authModalMode : 'closed'}
        platformName={platformSettings.platformName}
        onClose={() => setAuthModalOpen(false)}
        onSignInWithGoogle={signInWithGoogle}
        onSignIn={signInWithEmail}
        onRegister={registerWithEmail}
        onResetPassword={sendPasswordReset}
        authError={authError}
        isPopupAuthError={isPopupAuthError}
        clearAuthError={clearAuthError}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
