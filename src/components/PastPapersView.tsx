import { useMemo, useState } from 'react';
import { Download, FileArchive, ShieldAlert } from 'lucide-react';
import type { Course, PastPaper, PastPaperStatus } from '../types/academic';

interface PastPapersViewProps {
  courses: Course[];
  pastPapers: PastPaper[];
  initialCourseId?: string;
}

const STATUS_LABELS: Record<PastPaperStatus, string> = {
  verified: 'Verified authentic copy',
  unverified: 'Unverified submission',
  scanned_partial: 'Scanned / partial copy',
  awaiting_upload: 'Awaiting official upload',
};

export function PastPapersView({ courses, pastPapers, initialCourseId }: PastPapersViewProps) {
  const [courseFilter, setCourseFilter] = useState(initialCourseId || 'all');
  const [sessionFilter, setSessionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<PastPaperStatus | 'all'>('all');

  const sessions = useMemo(
    () => Array.from(new Set(pastPapers.map((p) => p.session))).sort().reverse(),
    [pastPapers]
  );

  const filtered = useMemo(() => {
    return pastPapers.filter((p) => {
      if (courseFilter !== 'all' && p.courseId !== courseFilter) return false;
      if (sessionFilter !== 'all' && p.session !== sessionFilter) return false;
      if (statusFilter !== 'all' && p.verificationStatus !== statusFilter) return false;
      return true;
    });
  }, [pastPapers, courseFilter, sessionFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Authentic Past-Question Archive
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Organized by Institution · Faculty · Department · Level · Semester · Course · Session · Exam Type. Strictly separated from original practice questions.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
          Academic Integrity Policy: Jimskay Academic Hub never invents or reconstructs fake past examination papers or answer keys. Slots marked "Awaiting official upload" remain empty until an authorized lecturer or administrator uploads a genuine scanned paper.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
        >
          <option value="all">All courses</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.code}
            </option>
          ))}
        </select>

        <select
          value={sessionFilter}
          onChange={(e) => setSessionFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
        >
          <option value="all">All sessions</option>
          {sessions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as PastPaperStatus | 'all')}
          className="px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg"
        >
          <option value="all">All statuses</option>
          <option value="verified">Verified</option>
          <option value="unverified">Unverified</option>
          <option value="scanned_partial">Scanned / Partial</option>
          <option value="awaiting_upload">Awaiting upload</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
          <FileArchive className="w-7 h-7 text-slate-400 mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No archived papers match your filters.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
          {filtered.map((paper) => (
            <div
              key={paper.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {paper.courseCode} · {paper.session} · {paper.semester || 'Harmattan'} · {paper.examType}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {paper.institution} — {paper.department || 'General'} ({paper.level || '100 Level'})
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Status: <span className="font-medium text-slate-900 dark:text-slate-200">{STATUS_LABELS[paper.verificationStatus]}</span> · Answer key: {paper.hasVerifiedAnswerKey ? 'Verified' : 'Not yet verified'}
                </div>
                {paper.notes && (
                  <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">{paper.notes}</p>
                )}
              </div>

              {paper.filePath ? (
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`${paper.filePath}?download=1`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Paper
                  </a>
                </div>
              ) : (
                <span className="text-xs font-mono text-slate-400 whitespace-nowrap shrink-0">
                  No file attached
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
