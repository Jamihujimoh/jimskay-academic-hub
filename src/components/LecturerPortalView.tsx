import { useState } from 'react';
import { Download, FileUp, Megaphone, Plus, Wand2 } from 'lucide-react';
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
      notify(`Saved "${uploaded.originalFileName}" directly into project files (${uploaded.filePath}) — no Firebase Storage used.`);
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
    try {
      await saveQuestion({
        courseId: qCourse,
        topicTitle: qTopic.trim(),
        difficulty: qDiff,
        questionType: qType,
        stem: qStem.trim(),
        options: qType === 'mcq_single' || qType === 'mcq_multi' ? qOpts.map((o) => o.trim()).filter(Boolean) : qType === 'true_false' ? ['True', 'False'] : [],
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
    }
  };

  const handleDraftWithAi = async () => {
    if (!qTopic.trim()) {
      setErrorMsg('Enter a Topic Title first to draft original practice questions.');
      return;
    }
    const token = await getIdToken();
    if (!token) return;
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
        const [code, topicTitle, subtopic, difficulty, questionType, stem, optA, optB, optC, optD, correctAnswer, explanation, workedSolution, formula] = cols;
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
          difficulty: (['beginner', 'intermediate', 'advanced', 'expert'].includes(difficulty) ? difficulty : 'intermediate') as Difficulty,
          questionType: (['mcq_single', 'mcq_multi', 'numerical', 'true_false', 'short_answer'].includes(questionType) ? questionType : 'mcq_single') as Question['questionType'],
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
    if (!annTitle.trim() || !annBody.trim()) return;
    await createAnnouncement({
      title: annTitle.trim(),
      body: annBody.trim(),
      courseId: annCourse || undefined,
      priority: annPriority,
      authorName: displayName,
    });
    setAnnTitle('');
    setAnnBody('');
    notify('Announcement published.');
    await onDataChanged();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Lecturer & Content-Manager Portal
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Upload downloadable slides directly into project files, author verified practice questions, import CSV templates, and publish course announcements.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-900 rounded-lg overflow-x-auto self-start">
          {[
            { id: 'upload', label: 'Upload Slides' },
            { id: 'question', label: 'Question Editor' },
            { id: 'csv', label: 'CSV Import' },
            { id: 'announce', label: 'Announcements' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as typeof tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
                tab === item.id ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-emerald-800 dark:text-emerald-300">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-xs text-red-700 dark:text-red-300">
          {errorMsg}
        </div>
      )}

      {tab === 'upload' && (
        <form
          onSubmit={(e) => void handleUploadMaterial(e)}
          className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <FileUp className="w-5 h-5 text-amber-700 dark:text-amber-400" />
            <h2 className="text-base font-semibold">Upload Lecture Material to Project Files</h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Files uploaded here are saved inside their course folder (using project files in <code className="font-mono">public/uploads/&lt;COURSE&gt;/</code> locally or Netlify Blobs on Netlify) and indexed in Firestore metadata—Firebase Storage is not used. Permitted types: PDF, PPT/PPTX, DOC/DOCX, TXT, MD, CSV, PNG, JPG, WEBP (max 20 MB locally, 4.5 MB on Netlify).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Course</label>
              <select
                value={matCourse}
                onChange={(e) => setMatCourse(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Material Title</label>
              <input
                value={matTitle}
                onChange={(e) => setMatTitle(e.target.value)}
                placeholder="e.g. Week 1 — Set Theory Slides"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
          </div>

          <textarea
            value={matDesc}
            onChange={(e) => setMatDesc(e.target.value)}
            rows={2}
            placeholder="Brief description or copyright/attribution note..."
            className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />

          <input
            type="file"
            accept=".pdf,.ppt,.pptx,.doc,.docx,.txt,.md,.csv,.png,.jpg,.jpeg,.webp"
            onChange={(e) => setMatFile(e.target.files?.[0] || null)}
            className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-slate-900 file:text-white dark:file:bg-amber-500 dark:file:text-slate-950"
          />
          {matFile && (
            <p className="text-xs font-mono text-slate-500">
              Selected: {matFile.name} ({formatBytes(matFile.size)})
            </p>
          )}

          <button
            disabled={uploading || !matFile}
            type="submit"
            className="px-5 py-2.5 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg hover:opacity-90 disabled:opacity-40"
          >
            {uploading ? 'Saving into Project...' : 'Upload to Project Files'}
          </button>
        </form>
      )}

      {tab === 'question' && (
        <form
          onSubmit={(e) => void handleSaveQuestion(e)}
          className="max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold">Author Practice Question</h2>
            <button
              type="button"
              disabled={drafting}
              onClick={() => void handleDraftWithAi()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-amber-600/60 text-amber-700 dark:text-amber-400 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-500/10"
            >
              <Wand2 className="w-3.5 h-3.5" />
              {drafting ? 'Drafting 3 Questions...' : 'AI Draft 3 Original Questions'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={qCourse}
              onChange={(e) => setQCourse(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}
                </option>
              ))}
            </select>
            <input
              value={qTopic}
              onChange={(e) => setQTopic(e.target.value)}
              placeholder="Topic title"
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
            <select
              value={qDiff}
              onChange={(e) => setQDiff(e.target.value as Difficulty)}
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
            <select
              value={qType}
              onChange={(e) => setQType(e.target.value as QuestionType)}
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            >
              <option value="mcq_single">Single MCQ</option>
              <option value="numerical">Numerical</option>
              <option value="true_false">True / False</option>
              <option value="short_answer">Short Answer</option>
            </select>
          </div>

          <textarea
            value={qStem}
            onChange={(e) => setQStem(e.target.value)}
            rows={3}
            placeholder="Question stem..."
            className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />

          {qType === 'mcq_single' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                  className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
                />
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={qCorrect}
              onChange={(e) => setQCorrect(e.target.value)}
              placeholder="Exact correct answer"
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
            <input
              value={qFormula}
              onChange={(e) => setQFormula(e.target.value)}
              placeholder="Formula (optional)"
              className="px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
          </div>

          <textarea
            value={qExp}
            onChange={(e) => setQExp(e.target.value)}
            rows={2}
            placeholder="Detailed explanation..."
            className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />
          <textarea
            value={qWorked}
            onChange={(e) => setQWorked(e.target.value)}
            rows={2}
            placeholder="Step-by-step worked solution (optional)..."
            className="w-full px-3 py-2 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
          >
            <Plus className="w-4 h-4" />
            {isAdmin ? 'Publish Question' : 'Submit for Review'}
          </button>
        </form>
      )}

      {tab === 'csv' && (
        <div className="max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold">Bulk CSV Question Import</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                All imported rows enter Pending Review for accuracy verification before publication.
              </p>
            </div>
            <button
              onClick={handleDownloadCsvTemplate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg"
            >
              <Download className="w-3.5 h-3.5" />
              Download Template
            </button>
          </div>

          <textarea
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            rows={10}
            placeholder={CSV_QUESTION_TEMPLATE}
            className="w-full p-3 text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />

          <button
            disabled={importing || !csvText.trim()}
            onClick={() => void handleCsvImport()}
            className="px-5 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg disabled:opacity-40"
          >
            {importing ? 'Importing...' : 'Import Questions to Review Queue'}
          </button>
        </div>
      )}

      {tab === 'announce' && (
        <form
          onSubmit={(e) => void handlePostAnnouncement(e)}
          className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-amber-700 dark:text-amber-400" />
            <h2 className="text-base font-semibold">Publish Announcement</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={annCourse}
              onChange={(e) => setAnnCourse(e.target.value)}
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            >
              <option value="">Platform-wide</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}
                </option>
              ))}
            </select>
            <select
              value={annPriority}
              onChange={(e) => setAnnPriority(e.target.value as typeof annPriority)}
              className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            >
              <option value="normal">Normal</option>
              <option value="important">Important</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          <input
            value={annTitle}
            onChange={(e) => setAnnTitle(e.target.value)}
            placeholder="Announcement headline..."
            className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />
          <textarea
            value={annBody}
            onChange={(e) => setAnnBody(e.target.value)}
            rows={4}
            placeholder="Details, deadlines, or instructions..."
            className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
          />
          <button
            type="submit"
            className="px-5 py-2 text-sm font-medium bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg"
          >
            Publish Announcement
          </button>
        </form>
      )}
    </div>
  );
}
