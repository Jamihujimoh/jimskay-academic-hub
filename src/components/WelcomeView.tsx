import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  ExternalLink,
  FileText,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import {
  CHEM_COVER_IMAGE,
  HERO_LIBRARY_IMAGE,
  MATH_COVER_IMAGE,
  OAU_LOGO_FALLBACK_URL,
  OAU_LOGO_URL,
  PHY_COVER_IMAGE,
} from '../lib/platformConfig';
import type { Course } from '../types/academic';

interface WelcomeViewProps {
  platformName: string;
  session?: string;
  semester?: string;
  courses: Course[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSignInWithGoogle: () => void;
  googleLoading?: boolean;
  isPopupAuthError?: boolean;
  onSignIn: () => void;
  onRegister: () => void;
  onExplorePreview: (courseId?: string) => void;
  authError: string | null;
}

const DISCIPLINE_SHOWCASE = [
  {
    id: 'math',
    label: 'Mathematics',
    courses: 'MTH 101 · MTH 103',
    title: 'Algebra, Calculus & Vectors',
    summary: 'Step-by-step derivations across sets, real numbers, matrices, differentiation, and vector geometry.',
    image: MATH_COVER_IMAGE,
    alt: 'Handwritten mathematics notebook with brass divider compass and fountain pen on dark slate',
    targetCourseId: 'mth-101',
  },
  {
    id: 'chem',
    label: 'Chemistry',
    courses: 'CHM 101 · CHM 107',
    title: 'General & Practical Chemistry',
    summary: 'Atomic structure, stoichiometry, equilibrium, kinetics, and laboratory volumetric analysis.',
    image: CHEM_COVER_IMAGE,
    alt: 'Volumetric flasks and beaker arranged on a dark slate laboratory bench',
    targetCourseId: 'chm-101',
  },
  {
    id: 'phy',
    label: 'Physics',
    courses: 'PHY 101 · PHY 103 · PHY 107',
    title: 'Mechanics, Thermal & Optics',
    summary: 'Kinematics, dynamics, thermodynamics, wave behavior, and experimental measurement.',
    image: PHY_COVER_IMAGE,
    alt: 'Glass optical prism refracting a spectrum of light across a dark slate surface',
    targetCourseId: 'phy-101',
  },
];

const PLATFORM_PILLARS = [
  {
    num: '01.',
    icon: BookOpen,
    title: 'Structured Course Workspaces',
    description:
      'Every course is organized into clear syllabus topics with learning objectives, core definitions, step-by-step worked examples, common exam pitfalls, and revision takeaways.',
    meta: '13 Harmattan Courses · Expanded Notes & Worked Solutions',
    wide: true,
  },
  {
    num: '02.',
    icon: Clock,
    title: 'Standardized CBT Exam Engine',
    description:
      'Fixed 40-question, 30-minute timed mock examinations with server-enforced deadlines, autosaved answers, built-in calculator, and per-topic accuracy breakdowns.',
    meta: 'Intermediate default · Anti-duplicate selection',
    wide: false,
  },
  {
    num: '03.',
    icon: FileText,
    title: 'Integrated Slide & PDF Reader',
    description:
      'Read lecturer PDFs and digitized slide notes directly in the browser with page navigation, zoom, bookmarks, night-paper mode, and personal annotations.',
    meta: 'PDF & Image Notes · Local archive support',
    wide: false,
  },
  {
    num: '04.',
    icon: ShieldCheck,
    title: 'Verified Content Separation',
    description:
      'Original authored practice questions stay cleanly separated from scanned past examination papers, with draft, review, approve, and publish workflows for staff.',
    meta: 'Student, Lecturer & Admin Portals',
    wide: true,
  },
];

export function WelcomeView({
  platformName,
  session,
  semester,
  courses,
  theme,
  onToggleTheme,
  onSignInWithGoogle,
  googleLoading = false,
  isPopupAuthError = false,
  onSignIn,
  onRegister,
  onExplorePreview,
  authError,
}: WelcomeViewProps) {
  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#080D16] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#080D16]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-6 sm:gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            <img
              src={OAU_LOGO_URL}
              alt="Obafemi Awolowo University Crest"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = OAU_LOGO_FALLBACK_URL;
              }}
              className="w-8 h-8 rounded-md bg-white p-0.5 border border-slate-200 dark:border-slate-700 object-contain shrink-0"
            />
            <span>{platformName}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a
              href="#disciplines"
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Disciplines
            </a>
            <a
              href="#structure"
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#catalogue"
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Courses
            </a>
            <button
              type="button"
              onClick={() => onExplorePreview()}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Browse Hub
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
            <button
              type="button"
              onClick={onSignIn}
              className="px-4 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Split */}
        <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-10 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <img
                  src={OAU_LOGO_URL}
                  alt="Obafemi Awolowo University Crest"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = OAU_LOGO_FALLBACK_URL;
                  }}
                  className="w-6 h-6 rounded bg-white p-0.5 border border-slate-200 dark:border-slate-700 object-contain shrink-0"
                />
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400 tracking-wide">
                  Obafemi Awolowo University · {session || '2025/2026'} {semester || 'Harmattan'}
                </p>
              </div>

              <h1
                className="font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.08] mb-5 max-w-2xl"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.45rem)' }}
              >
                University study, worked derivations, and realistic CBT exams.
              </h1>

              <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mb-8">
                A focused academic hub built for OAU 100-level Harmattan courses—combining clear lecture notes, slide readers, diverse practice banks, timed computer-based exams, and an interactive study assistant.
              </p>

              {authError && (
                <div className="mb-6 p-3.5 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-sm text-red-700 dark:text-red-300 space-y-2.5">
                  <p>{authError}</p>
                  {isPopupAuthError && (
                    <a
                      href={typeof window !== 'undefined' ? window.location.href : '/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open in New Tab to Sign in with Google
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onRegister}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  Create Student Account
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onSignInWithGoogle}
                  disabled={googleLoading}
                  className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  {googleLoading ? 'Opening Google...' : 'Continue with Google'}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => onExplorePreview()}
                  className="font-medium text-slate-800 dark:text-slate-200 hover:text-amber-700 dark:hover:text-amber-400 underline underline-offset-4 transition-colors"
                >
                  Explore courses as guest
                </button>
                <span aria-hidden="true">·</span>
                <span>Auto-matches your department courses on signup</span>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 min-h-[300px] lg:min-h-[460px]">
              <img
                src={HERO_LIBRARY_IMAGE}
                alt="Sunlit modern university library atrium with students studying"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white max-w-md">
                  <p className="text-xs font-mono text-amber-300 tabular-nums">
                    Great Ife Study Ecosystem · 100 Level
                  </p>
                  <p className="text-lg sm:text-xl font-semibold leading-snug mt-1.5">
                    One calm workspace for reading, active recall, and examination readiness.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column editorial strip */}
          <div className="mt-14 py-7 border-y border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                12
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Core OAU 100-level Harmattan courses
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                197
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Structured topics with worked derivations
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                40Q / 30m
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Standardized server-timed CBT exams
              </p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                3 Portals
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Student, Lecturer, and Administrator access
              </p>
            </div>
          </div>
        </section>

        {/* Visual Discipline Showcase */}
        <section id="disciplines" className="max-w-7xl mx-auto px-5 sm:px-6 py-12 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                Core Foundations
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Built around high-rigor science &amp; engineering study
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onExplorePreview()}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
            >
              Open full library
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DISCIPLINE_SHOWCASE.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onExplorePreview(item.targetCourseId)}
                className="group text-left rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-600/50 dark:hover:border-amber-500/50 transition-colors flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-xs font-mono text-amber-200">
                    {item.courses}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span>Explore {item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Asymmetric Capabilities Grid */}
        <section
          id="structure"
          className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                How It Works
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Engineered for serious, distraction-free revision
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                Every workspace connects syllabus clarity, clean mathematical typesetting, active practice, and reliable examination timing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {PLATFORM_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className={`${
                      pillar.wide ? 'md:col-span-7' : 'md:col-span-5'
                    } rounded-2xl p-6 sm:p-7 bg-[#F7F8FA] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-6`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="font-mono text-sm font-medium text-amber-700 dark:text-amber-400 tabular-nums">
                          {pillar.num}
                        </span>
                        <Icon className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-2 max-w-xl">
                        {pillar.description}
                      </p>
                    </div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200/70 dark:border-slate-800">
                      {pillar.meta}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Complete 12-Course Catalogue */}
        <section id="catalogue" className="max-w-7xl mx-auto px-5 sm:px-6 py-16 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                Full Starter Curriculum
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                All {courses.length || 12} OAU 100-Level Harmattan Courses
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
                Select any course below to browse topics, notes, worked examples, and practice questions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onExplorePreview()}
              className="text-sm font-medium text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
            >
              Open full workspace
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-slate-200 dark:border-slate-800">
            {courses.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => onExplorePreview(course.id)}
                className="group text-left py-6 border-b border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3 hover:bg-white/60 dark:hover:bg-slate-900/40 px-2 -mx-2 rounded-lg transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono font-medium text-amber-700 dark:text-amber-400">
                      {course.code} · {course.units ?? 0} units · {course.semester}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors shrink-0" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-slate-900 dark:text-slate-100 mt-1.5 leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-500 font-mono tabular-nums">
                  {course.faculty}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Academic Integrity & CTA Band */}
        <section
          id="integrity"
          className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1220] py-16"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                Academic Integrity
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Practice banks stay strictly separate from official past papers
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {platformName} never fabricates official past examination papers, dates, or citations. Authored practice questions live inside the Practice Bank, while verified institutional past papers stay in their own clearly labeled archive.
              </p>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-3">
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">Private by design:</span>{' '}
                  Student email addresses stay isolated from public views; discussion boards show only display names and roles.
                </p>
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">Flexible structure:</span>{' '}
                  Administrators can add faculties, departments, levels, and courses as the platform grows without rewriting code.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onRegister}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onSignIn}
                  className="px-5 py-2.5 text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 bg-[#F7F8FA] dark:bg-[#080D16]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <img
              src={OAU_LOGO_URL}
              alt="OAU Crest"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = OAU_LOGO_FALLBACK_URL;
              }}
              className="w-5 h-5 rounded bg-white p-0.5 border border-slate-200 dark:border-slate-700 object-contain shrink-0"
            />
            {platformName} · Obafemi Awolowo University, Ile-Ife
          </span>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
