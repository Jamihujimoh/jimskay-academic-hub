import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Search, Sparkles } from 'lucide-react';
import {
  DEPARTMENTS_BY_FACULTY,
  FACULTIES_BY_COLLEGE,
  FACULTIES_BY_OAU,
  getRecommendedCoursesForDepartment,
  INSTITUTIONS,
  LEVELS,
  OAU_COLLEGES,
  OAU_LOGO_FALLBACK_URL,
  OAU_LOGO_URL,
  PLATFORM_DEFAULTS,
} from '../lib/platformConfig';
import type { Course, Semester, UserProfile } from '../types/academic';

interface OnboardingFlowProps {
  profile: UserProfile;
  courses: Course[];
  platformName: string;
  onComplete: (patch: Partial<UserProfile>) => Promise<void>;
  onSkip: () => void;
}

const CUSTOM_DEPT_VALUE = '__custom__';
const MAX_REGISTERED_COURSES = 30;

function inferInitialCollege(existingCollege?: string, existingFaculty?: string): string {
  if (existingCollege && OAU_COLLEGES.includes(existingCollege)) return existingCollege;
  if (existingFaculty && FACULTIES_BY_COLLEGE['College of Health Sciences'].includes(existingFaculty)) {
    return 'College of Health Sciences';
  }
  return OAU_COLLEGES[0];
}

export function OnboardingFlow({ profile, courses, platformName, onComplete, onSkip }: OnboardingFlowProps) {
  const initialCollege = inferInitialCollege(profile.college, profile.faculty);
  const initialFaculties = FACULTIES_BY_COLLEGE[initialCollege] || FACULTIES_BY_OAU;
  const initialFaculty =
    profile.faculty && initialFaculties.includes(profile.faculty)
      ? profile.faculty
      : initialFaculties[0] || 'Faculty of Technology';
  const initialDepts = DEPARTMENTS_BY_FACULTY[initialFaculty] || [];
  const initialDept =
    profile.department && initialDepts.includes(profile.department)
      ? profile.department
      : initialDepts[0] || 'Mechanical Engineering';

  const [step, setStep] = useState(0);
  const [displayName, setDisplayName] = useState(profile.displayName || '');
  const [institution, setInstitution] = useState(profile.institution || PLATFORM_DEFAULTS.defaultInstitution);
  const [college, setCollege] = useState(initialCollege);
  const [faculty, setFaculty] = useState(initialFaculty);
  const [department, setDepartment] = useState(
    profile.department && !initialDepts.includes(profile.department)
      ? profile.department
      : initialDept
  );
  const [useCustomDept, setUseCustomDept] = useState(
    Boolean(profile.department && !initialDepts.includes(profile.department))
  );
  const [level, setLevel] = useState(profile.level || '100 Level');
  const [semester, setSemester] = useState<Semester>(profile.semester || 'Harmattan');
  const [session, setSession] = useState(profile.session || PLATFORM_DEFAULTS.defaultSession);
  const [autoMode, setAutoMode] = useState(true);
  const [courseSearch, setCourseSearch] = useState('');
  const [limitNotice, setLimitNotice] = useState(false);
  const [consent, setConsent] = useState(true);
  const [saving, setSaving] = useState(false);

  const courseIds = useMemo(() => courses.map((c) => c.id), [courses]);

  const detectedCourseIds = useMemo(
    () => getRecommendedCoursesForDepartment(department, faculty, courseIds),
    [department, faculty, courseIds]
  );

  const [selectedCourses, setSelectedCourses] = useState<string[]>(() =>
    profile.registeredCourses && profile.registeredCourses.length > 0
      ? profile.registeredCourses
      : getRecommendedCoursesForDepartment(
          initialDept,
          initialFaculty,
          courses.map((c) => c.id)
        )
  );

  useEffect(() => {
    if (autoMode && courseIds.length > 0) {
      setSelectedCourses(detectedCourseIds);
    }
  }, [autoMode, detectedCourseIds, courseIds]);

  const availableFaculties = useMemo(
    () => FACULTIES_BY_COLLEGE[college] || FACULTIES_BY_OAU,
    [college]
  );

  const facultyDepartments = useMemo(
    () => DEPARTMENTS_BY_FACULTY[faculty] || [],
    [faculty]
  );

  const handleCollegeChange = (nextCollege: string) => {
    setCollege(nextCollege);
    const nextFacs = FACULTIES_BY_COLLEGE[nextCollege] || FACULTIES_BY_OAU;
    const nextFac = nextFacs.includes(faculty) ? faculty : nextFacs[0];
    setFaculty(nextFac);
    const nextDepts = DEPARTMENTS_BY_FACULTY[nextFac] || [];
    if (nextDepts.length > 0 && !nextDepts.includes(department)) {
      setDepartment(nextDepts[0]);
      setUseCustomDept(false);
    }
    setAutoMode(true);
  };

  const handleFacultyChange = (nextFaculty: string) => {
    setFaculty(nextFaculty);
    const list = DEPARTMENTS_BY_FACULTY[nextFaculty] || [];
    if (list.length > 0) {
      if (!list.includes(department)) {
        setDepartment(list[0]);
      }
      setUseCustomDept(false);
    } else {
      setUseCustomDept(true);
    }
    setAutoMode(true);
  };

  const handleDepartmentSelect = (val: string) => {
    if (val === CUSTOM_DEPT_VALUE) {
      setUseCustomDept(true);
      setDepartment('');
    } else {
      setUseCustomDept(false);
      setDepartment(val);
    }
    setAutoMode(true);
  };

  const toggleCourse = (courseId: string) => {
    setAutoMode(false);
    setSelectedCourses((prev) => {
      if (prev.includes(courseId)) {
        setLimitNotice(false);
        return prev.filter((id) => id !== courseId);
      }
      if (prev.length >= MAX_REGISTERED_COURSES) {
        setLimitNotice(true);
        return prev;
      }
      setLimitNotice(false);
      return [...prev, courseId];
    });
  };

  const applyAutoDetect = () => {
    setAutoMode(true);
    setLimitNotice(false);
    setSelectedCourses(detectedCourseIds.slice(0, MAX_REGISTERED_COURSES));
  };

  const clearSelectedCourses = () => {
    setAutoMode(false);
    setLimitNotice(false);
    setSelectedCourses([]);
  };

  const visibleCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    const matched = q
      ? courses.filter(
          (c) =>
            c.code.toLowerCase().includes(q) ||
            c.title.toLowerCase().includes(q) ||
            (c.faculty || '').toLowerCase().includes(q) ||
            (c.department || '').toLowerCase().includes(q)
        )
      : courses;
    const recSet = new Set(detectedCourseIds);
    return [...matched].sort((a, b) => {
      const aRec = recSet.has(a.id) ? 0 : 1;
      const bRec = recSet.has(b.id) ? 0 : 1;
      if (aRec !== bRec) return aRec - bRec;
      return a.code.localeCompare(b.code);
    });
  }, [courses, courseSearch, detectedCourseIds]);

  const handleFinish = async () => {
    setSaving(true);
    try {
      const finalCourses = selectedCourses.length > 0 ? selectedCourses : detectedCourseIds;
      await onComplete({
        displayName: displayName.trim() || profile.displayName || 'Student',
        institution,
        college: college === 'None (Direct Faculty)' ? '' : college,
        faculty,
        department: department.trim() || 'General',
        level,
        semester,
        session: session.trim() || PLATFORM_DEFAULTS.defaultSession,
        registeredCourses: finalCourses,
        consentAccepted: consent,
        onboardingCompleted: true,
      });
    } finally {
      setSaving(false);
    }
  };

  const steps = ['College, Faculty & Department', 'Confirm Registered Courses'];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-start gap-3.5 min-w-0">
            <img
              src={OAU_LOGO_URL}
              alt="Obafemi Awolowo University Crest"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = OAU_LOGO_FALLBACK_URL;
              }}
              className="w-12 h-12 rounded-xl bg-white p-1 border border-slate-200 dark:border-slate-700 object-contain shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 tracking-wide">
                {platformName}
              </p>
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                Complete Your Academic Profile
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Select your OAU college, faculty, and department so we can match your courses automatically.
              </p>
            </div>
          </div>
          <button
            onClick={onSkip}
            className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            Set up later
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-6 py-4 text-xs border-b border-slate-100 dark:border-slate-800/70">
          {steps.map((label, idx) => (
            <button
              key={label}
              onClick={() => idx < step && setStep(idx)}
              className={`font-medium transition-colors whitespace-nowrap ${
                idx === step
                  ? 'text-slate-900 dark:text-slate-100'
                  : idx < step
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-400 dark:text-slate-600'
              }`}
            >
              {idx + 1}. {label}
            </button>
          ))}
        </div>

        <div className="py-6 space-y-5">
          {step === 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    College
                  </label>
                  <select
                    value={college}
                    onChange={(e) => handleCollegeChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    {OAU_COLLEGES.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Faculty
                  </label>
                  <select
                    value={faculty}
                    onChange={(e) => handleFacultyChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    {availableFaculties.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Department
                  </label>
                  <select
                    value={useCustomDept ? CUSTOM_DEPT_VALUE : department}
                    onChange={(e) => handleDepartmentSelect(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    {facultyDepartments.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                    <option value={CUSTOM_DEPT_VALUE}>Other / Enter manually...</option>
                  </select>
                  {useCustomDept && (
                    <input
                      value={department}
                      onChange={(e) => {
                        setDepartment(e.target.value);
                        setAutoMode(true);
                      }}
                      placeholder="Type your department name"
                      className="w-full mt-2 px-3.5 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Institution
                  </label>
                  <select
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    {INSTITUTIONS.map((inst) => (
                      <option key={inst} value={inst}>
                        {inst}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Level
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                  >
                    {LEVELS.map((lv) => (
                      <option key={lv} value={lv}>
                        {lv}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Semester · Session
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value as Semester)}
                      className="w-1/2 px-2 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                    >
                      <option value="Harmattan">Harmattan</option>
                      <option value="Rain">Rain</option>
                    </select>
                    <input
                      value={session}
                      onChange={(e) => setSession(e.target.value)}
                      className="w-1/2 px-2 py-2 text-xs font-mono tabular-nums bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {detectedCourseIds.length} of {courses.length} courses auto-detected
                  </span>{' '}
                  for{' '}
                  <span className="font-medium">
                    {department || faculty}
                    {college !== 'None (Direct Faculty)' ? ` (${college})` : ''}
                  </span>
                  . You can review, add, or remove any course on the next step.
                </div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Registered Courses ({selectedCourses.length} / {MAX_REGISTERED_COURSES} max)
                  </label>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {autoMode
                      ? `Auto-selected for ${department || faculty}. Matched courses appear first.`
                      : 'Custom course selection active.'}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={applyAutoDetect}
                    className="px-2.5 py-1 rounded-md border border-amber-600/40 text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10"
                  >
                    Auto-Detect ({detectedCourseIds.length})
                  </button>
                  <button
                    type="button"
                    onClick={clearSelectedCourses}
                    className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  placeholder={`Search all ${courses.length} OAU courses by code, title, or faculty...`}
                  className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100"
                />
              </div>

              {limitNotice && (
                <p className="text-xs text-amber-700 dark:text-amber-400">
                  You can register up to {MAX_REGISTERED_COURSES} courses at a time. Remove one to add another.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                {visibleCourses.map((course) => {
                  const active = selectedCourses.includes(course.id);
                  const recommended = detectedCourseIds.includes(course.id);
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => toggleCourse(course.id)}
                      className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-start justify-between gap-2 ${
                        active
                          ? 'border-amber-600 bg-amber-50/70 dark:border-amber-500 dark:bg-amber-500/10'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {course.code}
                          {recommended && (
                            <span className="ml-2 font-sans font-normal text-[11px] text-amber-700 dark:text-amber-400">
                              · Dept match
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 truncate mt-0.5">
                          {course.title}
                        </div>
                      </div>
                      {active && <Check className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
                {visibleCourses.length === 0 && (
                  <div className="sm:col-span-2 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                    No courses match “{courseSearch}”.
                  </div>
                )}
              </div>

              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-amber-600"
                />
                <span className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  I agree to the terms of use, privacy policy, and academic conduct guidelines. My email stays private, and original practice questions remain separate from verified past papers.
                </span>
              </label>
            </>
          )}
        </div>

        <div className="flex items-center justify-between pt-5 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 disabled:opacity-30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {step === 0 ? (
            <button
              type="button"
              disabled={!displayName.trim() || !department.trim()}
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              Review Auto-Registered Courses
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!consent || selectedCourses.length === 0 || saving}
              onClick={() => void handleFinish()}
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              {saving ? 'Registering Courses...' : 'Confirm & Enter Hub'}
              <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
