import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileUp,
  Megaphone,
  Plus,
  Wand2,
} from 'lucide-react';
import { CSV_QUESTION_TEMPLATE, formatBytes } from '../lib/platformConfig';
import {
  createAnnouncement,
  createMaterialRecord,
  saveQuestion,
} from '../lib/firestoreService';
import type { Course, Difficulty, Question, QuestionType } from '../types/academic';

interface LecturerPortalViewProps {
  courses: Course[];
  displayName: string;
  isAdmin: boolean;
  getIdToken: () => Promise<string | null>;
  onDataChanged: () => Promise<void>;
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

const INPUT_CLS =
  'w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-amber-600 dark:focus:border-amber-400 transition-colors';

const LABEL_CLS = 'block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5';

export function LecturerPortalView({
  courses,
  displayName,
  isAdmin,
  getIdToken,
  onDataChanged,
}: LecturerPortalViewProps) {
  const [tab, setTab] = useState<'upload' | 'question' | 'csv' | 'announce'>('upload');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Project-file material upload state
  const [matCourse, setMatCourse] = useState(courses[0]?.id || 'mth-101');
  const [matTitle, setMatTitle] = useState('');
  const [matDesc, setMatDesc] = useState('');
  const [matFile, setMatFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Manual Question Editor
  const [qCourse, setQCourse] = useState(courses[0]?.id || 'mth-101');
  const [qTopic, setQTopic] = useState('');
  const [qDiff, setQDiff] = useState<Difficulty>('intermediate');
  const [qType, setQType] = useState<QuestionType>('mcq_single');
  const [qStem, setQStem] = useState('');
  const [qOpts, setQOpts] = useState(['', '', '', '']);
  const [qCorrect, setQCorrect] = useState('');
  const [qExp, setQExp] = useState('');
  const [qWorked, setQWorked] = useState('');
  const [qFormula, setQFormula] = useState('');
  const [savingQuestion, setSavingQuestion] = useState(false);

  // AI Draft assistant
  const [drafting, setDrafting] = useState(false);

  // CSV Import state
  const [csvText, setCsvText] = useState('');
  const [importing, setImporting] = useState(false);

  // Announcement state
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');
  const [annCourse, setAnnCourse] = useState('');
  const [annPriority, setAnnPriority] = useState<'normal' | 'important' | 'urgent'>('normal');
  const [postingAnn, setPostingAnn] = useState(false);

  const notify = (msg: string) => {
    setErrorMsg(null);
    setStatusMsg(msg);
  };

  const handleUploadMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!matFile || !matTitle.trim()) {
      setErrorMsg('Provide both a title and a file to upload.');
      return;
    }
    const token = await getIdToken();
    if (!token) {
      setErrorMsg('Authentication token unavailable. Please sign in again.');
      return;
    }
    setUploading(true);
    try {
      const course = courses.find((c) => c.id === matCourse);
      const fd = new FormData();
      fd.append('file', matFile);
      fd.append('title', matTitle.trim());
      fd.append('courseCode', course?.code || matCourse);

      const resp = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const uploaded = await resp.json();
      if (!resp.ok) {
        setErrorMsg(uploaded.error || 'Upload failed.');
        return;
      }

      const ext = matFile.name.split('.').pop()?.toLowerCase() || '';
      const materialType =
        ext === 'pdf'
          ? 'pdf'
          : ext === 'ppt' || ext === 'pptx'
            ? 'slides'
            : ['png', 'jpg', 'jpeg', 'webp'].includes(ext)
              ? 'image'
              : 'notes';

      await createMaterialRecord({
        courseId: matCourse,
        title: matTitle.trim(),
        description: matDesc.trim(),
        materialType,
        filePath: uploaded.filePath,
        originalFileName: uploaded.originalFileName,
        mimeType: uploaded.mimeType,
        fileSizeBytes: uploaded.fileSizeBytes,
        downloadable: true,
        offlineEligible: true,
        verificationStatus: isAdmin ? 'verified' : 'pending_review',
        uploadedByName: displayName,
      });
      setMatTitle('');
      setMatDesc('');
      setMatFile(null);
      notify(`Saved "${uploaded.originalFileName}" into ${uploaded.filePath}.`);
      await onDataChanged();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!qTopic.trim() || !qStem.trim() || !qCorrect.trim() || !qExp.trim()) {
      setErrorMsg('Topic, question stem, correct answer, and explanation are required.');
      return;
    }
    setSavingQuestion(true);
    try {
      await saveQuestion({
        courseId: qCourse,
        topicTitle: qTopic.trim(),
        difficulty: qDiff,
        questionType: qType,
        stem: qStem.trim(),
        options:
          qType === 'mcq_single' || qType === 'mcq_multi'
            ? qOpts.map((o) => o.trim()).filter(Boolean)
            : qType === 'true_false'
              ? ['True', 'False']
              : [],
        correctAnswer: qCorrect.trim(),
        explanation: qExp.trim(),
        workedSolution: qWorked.trim() || undefined,
        formula: qFormula.trim() || undefined,
        marks: 1,
        sourceClassification: 'lecturer_provided',
        status: isAdmin ? 'published' : 'pending_review',
        version: 1,
      });
      setQStem('');
      setQOpts(['', '', '', '']);
      setQCorrect('');
      setQExp('');
      setQWorked('');
      setQFormula('');
      notify(isAdmin ? 'Question published to the bank.' : 'Question submitted for Admin verification review.');
      await onDataChanged();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save question.');
    } finally {
      setSavingQuestion(false);
    }
  };

  const handleDraftWithAi = async () => {
    if (!qTopic.trim()) {
      setErrorMsg('Enter a Topic Title first to draft original practice questions.');
      return;
    }
    const token = await getIdToken();
    if (!token) {
      setErrorMsg('Please sign in again before drafting.');
      return;
    }
    setDrafting(true);
    setErrorMsg(null);
    try {
      const course = courses.find((c) => c.id === qCourse);
      const resp = await fetch('/api/assistant/draft-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          courseCode: course?.code || qCourse.toUpperCase(),
          topicTitle: qTopic.trim(),
          difficulty: qDiff,
          count: 3,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setErrorMsg(data.error || 'Could not draft questions.');
        return;
      }
      const list = Array.isArray(data.questions) ? data.questions : [];
      for (const item of list) {
        await saveQuestion({
          courseId: qCourse,
          topicTitle: qTopic.trim(),
          difficulty: qDiff,
          questionType: 'mcq_single',
          stem: item.stem,
          options: Array.isArray(item.options) ? item.options : [],
          correctAnswer: item.correctAnswer,
          explanation: item.explanation,
          workedSolution: item.workedSolution,
          formula: item.formula,
          marks: 1,
          sourceClassification: 'original',
          status: 'draft',
          version: 1,
        });
      }
      notify(`Saved ${list.length} original draft question(s) for human review before publishing.`);
      await onDataChanged();
    } catch {
      setErrorMsg('Failed to contact drafting assistant.');
    } finally {
      setDrafting(false);
    }
  };

  const handleDownloadCsvTemplate = () => {
    const blob = new Blob([CSV_QUESTION_TEMPLATE], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jimskay-question-import-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCsvImport = async () => {
    setErrorMsg(null);
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      setErrorMsg('Paste CSV content including the header row and at least one data row.');
      return;
    }
    setImporting(true);
    let imported = 0;
    const errors: string[] = [];
    try {
      for (let i = 1; i < lines.length; i++) {
        const cols = parseCsvLine(lines[i]);
        const [
          code,
          topicTitle,
          subtopic,
          difficulty,
          questionType,
          stem,
          optA,
          optB,
          optC,
          optD,
          correctAnswer,
          explanation,
          workedSolution,
          formula,
        ] = cols;
        const matched = courses.find(
          (c) => c.code.replace(/\s+/g, '').toLowerCase() === (code || '').replace(/\s+/g, '').toLowerCase()
        );
        if (!matched || !topicTitle || !stem || !correctAnswer || !explanation) {
          errors.push(`Row ${i + 1}: Missing required fields or unknown course code "${code}".`);
          continue;
        }
        const options = [optA, optB, optC, optD].filter(Boolean);
        await saveQuestion({
          courseId: matched.id,
          topicTitle,
          subtopic,
          difficulty: (['beginner', 'intermediate', 'advanced', 'expert'].includes(difficulty)
            ? difficulty
            : 'intermediate') as Difficulty,
          questionType: (['mcq_single', 'mcq_multi', 'numerical', 'true_false', 'short_answer'].includes(questionType)
            ? questionType
            : 'mcq_single') as Question['questionType'],
          stem,
          options,
          correctAnswer,
          explanation,
          workedSolution,
          formula,
          marks: 1,
          sourceClassification: 'original',
          status: 'pending_review',
          version: 1,
        });
        imported += 1;
      }
      notify(`Imported ${imported} question(s) into Pending Review.${errors.length ? ` ${errors.length} row(s) skipped.` : ''}`);
      if (errors.length) setErrorMsg(errors.join(' '));
      await onDataChanged();
    } finally {
      setImporting(false);
    }
  };

  const handlePostAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) {
      setErrorMsg('Enter both a headline and announcement details.');
      return;
    }
    setPostingAnn(true);
    setErrorMsg(null);
    try {
      await createAnnouncement({
        title: annTitle.trim(),
        body: annBody.trim(),
        courseId: annCourse || undefined,
        priority: annPriority,
        authorName: displayName,
      });
      setAnnTitle('');
      setAnnBody('');
      notify('Announcement published to students.');
      await onDataChanged();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to publish announcement.');
    } finally {
      setPostingAnn(false);
    }
  };

  const selectedUploadCourse = courses.find((c) => c.id === matCourse);

  return (
    <div className="space-y-6 text-slate-900 dark:text-slate-100">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAdmin ? 'Administrator' : 'Lecturer'} · {displayName} · {courses.length} courses available
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
            Lecturer &amp; Content Portal
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Upload lecture slides and PDFs, author verified practice questions, import bulk CSV banks, and send course announcements.
          </p>
        </div>
      </div>

      {/* Segmented Navigation Bar */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-lg overflow-x-auto w-fit max-w-full">
        {[
          { id: 'upload', label: 'Upload Materials' },
          { id: 'question', label: 'Question Editor' },
          { id: 'csv', label: 'CSV Import' },
          { id: 'announce', label: 'Announcements' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id as typeof tab);
              setStatusMsg(null);
              setErrorMsg(null);
            }}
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
      {statusMsg && (
        <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span className="leading-relaxed">{errorMsg}</span>
        </div>
      )}

      {/* TAB: Upload Materials */}
      {tab === 'upload' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={(e) => void handleUploadMaterial(e)}
            className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-start gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <FileUp className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Upload Lecture Material
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  Files are organised automatically inside the selected course folder and indexed for the Slide &amp; PDF Reader.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Course</label>
                <select value={matCourse} onChange={(e) => setMatCourse(e.target.value)} className={INPUT_CLS}>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Material Title</label>
                <input
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder="e.g. Week 1 — Introduction Slides"
                  className={INPUT_CLS}
                />
              </div>
            </div>

            <div>
              <label className={LABEL_CLS}>Description or Attribution Note (Optional)</label>
              <textarea
                value={matDesc}
                onChange={(e) => setMatDesc(e.target.value)}
                rows={3}
                placeholder="Brief summary of topics covered or source attribution…"
                className={INPUT_CLS}
              />
            </div>

            <div>
              <label className={LABEL_CLS}>Select File</label>
              <div className="p-4 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 space-y-2.5">
                <input
                  type="file"
                  accept=".pdf,.ppt,.pptx,.doc,.docx,.txt,.md,.csv,.png,.jpg,.jpeg,.webp"
                  onChange={(e) => setMatFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-slate-600 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-slate-900 file:text-white dark:file:bg-amber-500 dark:file:text-slate-950 file:cursor-pointer hover:file:opacity-90"
                />
                {matFile ? (
                  <p className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    Selected: {matFile.name} · {formatBytes(matFile.size)}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    PDF, PPT/PPTX, DOC/DOCX, TXT, MD, CSV, PNG, JPG, or WEBP.
                  </p>
                )}
              </div>
            </div>

            <button
              disabled={uploading || !matFile}
              type="submit"
              className="px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 whitespace-nowrap transition-opacity"
            >
              {uploading ? 'Uploading Material…' : 'Upload to Course Library'}
            </button>
          </form>

          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Upload Guidelines
            </h3>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Target Folder</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {(selectedUploadCourse?.code || 'COURSE').replace(/\s+/g, '')}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Max Size (Local)</dt>
                <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100">20 MB</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Max Size (Netlify)</dt>
                <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100">4.5 MB</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Initial Status</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">
                  {isAdmin ? 'Verified' : 'Pending review'}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Local dev writes to <code className="font-mono text-[11px] text-slate-700 dark:text-slate-300">public/uploads/&lt;COURSE&gt;/</code>; deployed Netlify builds persist uploads in Netlify Blobs without Firebase Storage charges.
            </p>
          </aside>
        </div>
      )}

      {/* TAB: Question Editor */}
      {tab === 'question' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={(e) => void handleSaveQuestion(e)}
            className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Author Practice Question
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Create verified original questions with full worked solutions.
                </p>
              </div>
              <button
                type="button"
                disabled={drafting}
                onClick={() => void handleDraftWithAi()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-amber-600/60 dark:border-amber-500/60 text-amber-800 dark:text-amber-300 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-500/10 disabled:opacity-50 whitespace-nowrap"
              >
                <Wand2 className="w-3.5 h-3.5" />
                {drafting ? 'Drafting 3 Questions…' : 'Draft 3 Questions'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className={LABEL_CLS}>Course</label>
                <select value={qCourse} onChange={(e) => setQCourse(e.target.value)} className={INPUT_CLS}>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Topic Title</label>
                <input
                  value={qTopic}
                  onChange={(e) => setQTopic(e.target.value)}
                  placeholder="e.g. Surveying"
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Difficulty</label>
                <select value={qDiff} onChange={(e) => setQDiff(e.target.value as Difficulty)} className={INPUT_CLS}>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Question Type</label>
                <select value={qType} onChange={(e) => setQType(e.target.value as QuestionType)} className={INPUT_CLS}>
                  <option value="mcq_single">Single MCQ</option>
                  <option value="numerical">Numerical</option>
                  <option value="true_false">True / False</option>
                  <option value="short_answer">Short Answer</option>
                </select>
              </div>
            </div>

            <div>
              <label className={LABEL_CLS}>Question Stem</label>
              <textarea
                value={qStem}
                onChange={(e) => setQStem(e.target.value)}
                rows={3}
                placeholder="Write the full question clearly (LaTeX like $x^2$ is supported)…"
                className={INPUT_CLS}
              />
            </div>

            {qType === 'mcq_single' && (
              <div className="space-y-2">
                <label className={LABEL_CLS}>Answer Options</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {qOpts.map((opt, idx) => (
                    <input
                      key={idx}
                      value={opt}
                      onChange={(e) => {
                        const next = [...qOpts];
                        next[idx] = e.target.value;
                        setQOpts(next);
                      }}
                      placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                      className={INPUT_CLS}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Exact Correct Answer</label>
                <input
                  value={qCorrect}
                  onChange={(e) => setQCorrect(e.target.value)}
                  placeholder="Must match one option verbatim for MCQs"
                  className={INPUT_CLS}
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Formula (Optional)</label>
                <input
                  value={qFormula}
                  onChange={(e) => setQFormula(e.target.value)}
                  placeholder="e.g. σ = F / A"
                  className={`${INPUT_CLS} font-mono`}
                />
              </div>
            </div>

            <div>
              <label className={LABEL_CLS}>Explanation</label>
              <textarea
                value={qExp}
                onChange={(e) => setQExp(e.target.value)}
                rows={2}
                placeholder="Why is this answer correct?"
                className={INPUT_CLS}
              />
            </div>

            <div>
              <label className={LABEL_CLS}>Step-by-Step Worked Solution (Optional)</label>
              <textarea
                value={qWorked}
                onChange={(e) => setQWorked(e.target.value)}
                rows={2}
                placeholder="Show intermediate substitutions and units…"
                className={`${INPUT_CLS} font-mono text-xs`}
              />
            </div>

            <button
              type="submit"
              disabled={savingQuestion}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              {savingQuestion ? 'Saving…' : isAdmin ? 'Publish Question' : 'Submit for Review'}
            </button>
          </form>

          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Authoring Checklist
            </h3>
            <ul className="space-y-2 list-disc pl-4">
              <li>For MCQs, paste the exact matching option text into <strong className="text-slate-800 dark:text-slate-200">Correct Answer</strong>.</li>
              <li>Use clear units and explicit assumptions in numerical questions.</li>
              <li>Drafted questions save as <span className="font-mono text-slate-800 dark:text-slate-200">draft</span> so an admin can review them inside Moderation Queue before students see them.</li>
              <li>Original questions stay separated from scanned past examination papers.</li>
            </ul>
          </aside>
        </div>
      )}

      {/* TAB: CSV Import */}
      {tab === 'csv' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Bulk CSV Question Import
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                All imported rows enter Pending Review for verification prior to publication.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadCsvTemplate}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Download Template
            </button>
          </div>

          <div>
            <label className={LABEL_CLS}>Paste CSV Rows (Header + Data)</label>
            <textarea
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              rows={11}
              placeholder={CSV_QUESTION_TEMPLATE}
              className={`${INPUT_CLS} font-mono text-xs leading-relaxed`}
            />
          </div>

          <button
            type="button"
            disabled={importing || !csvText.trim()}
            onClick={() => void handleCsvImport()}
            className="px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 whitespace-nowrap"
          >
            {importing ? 'Importing Rows…' : 'Import Questions to Review Queue'}
          </button>
        </div>
      )}

      {/* TAB: Announcements */}
      {tab === 'announce' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={(e) => void handlePostAnnouncement(e)}
            className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-start gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <Megaphone className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Publish Announcement
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Send updates, test dates, or slide notices to students immediately.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={LABEL_CLS}>Audience</label>
                <select value={annCourse} onChange={(e) => setAnnCourse(e.target.value)} className={INPUT_CLS}>
                  <option value="">Platform-wide (All students)</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Priority</label>
                <select
                  value={annPriority}
                  onChange={(e) => setAnnPriority(e.target.value as typeof annPriority)}
                  className={INPUT_CLS}
                >
                  <option value="normal">Normal</option>
                  <option value="important">Important</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div>
              <label className={LABEL_CLS}>Headline</label>
              <input
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="e.g. CEE 101 Lecture Notes Now Available"
                className={INPUT_CLS}
              />
            </div>

            <div>
              <label className={LABEL_CLS}>Message Details</label>
              <textarea
                value={annBody}
                onChange={(e) => setAnnBody(e.target.value)}
                rows={4}
                placeholder="Share deadlines, exam instructions, or material updates…"
                className={INPUT_CLS}
              />
            </div>

            <button
              type="submit"
              disabled={postingAnn}
              className="px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40 whitespace-nowrap"
            >
              {postingAnn ? 'Publishing…' : 'Publish Announcement'}
            </button>
          </form>

          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Visibility Note
            </h3>
            <p>
              Course-specific announcements appear only on dashboards of students registered for that course. Platform-wide notices appear for everyone.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
