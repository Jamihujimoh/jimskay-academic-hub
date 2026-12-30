import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Calculator,
  Copy,
  Check,
  Delete,
  GripHorizontal,
  History,
  Keyboard,
  NotebookPen,
  Trash2,
  X,
} from 'lucide-react';
import { safeEvaluateExpression } from './AssessmentWidgets';

interface HistoryEntry {
  expr: string;
  result: string;
}

interface FloatingWindowProps {
  title: string;
  icon: React.ReactNode;
  onClose: () => void;
  widthClass?: string;
  children: React.ReactNode;
}

/**
 * Viewport-level draggable pop-up rendered via React portal so ancestor
 * transforms/overflows can never trap it downward inside the page flow.
 */
function FloatingPopupShell({
  title,
  icon,
  onClose,
  widthClass = 'w-[min(94vw,360px)]',
  children,
}: FloatingWindowProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const draggingRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggingRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - draggingRef.current.startX;
    const dy = e.clientY - draggingRef.current.startY;
    const maxX = Math.max(80, window.innerWidth / 2 - 80);
    const maxY = Math.max(80, window.innerHeight / 2 - 60);
    setOffset({
      x: Math.max(-maxX, Math.min(maxX, draggingRef.current.origX + dx)),
      y: Math.max(-maxY, Math.min(maxY, draggingRef.current.origY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if pointer already released
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center pointer-events-none p-4"
      role="dialog"
      aria-modal="false"
      aria-label={title}
    >
      {/* Subtle backdrop click catcher on mobile/small viewports so tapping outside closes */}
      <div
        className="fixed inset-0 bg-slate-950/25 sm:bg-transparent pointer-events-auto sm:pointer-events-none"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative pointer-events-auto ${widthClass} bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]`}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 cursor-grab active:cursor-grabbing select-none shrink-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <GripHorizontal className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
            <span className="shrink-0 text-amber-600 dark:text-amber-400">{icon}</span>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            aria-label={`Close ${title}`}
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body
  );
}

interface ExamCalculatorModalProps {
  onClose: () => void;
  canInsertAnswer?: boolean;
  onInsertAnswer?: (value: string) => void;
}

export function ExamCalculatorModal({
  onClose,
  canInsertAnswer = false,
  onInsertAnswer,
}: ExamCalculatorModalProps) {
  const [display, setDisplay] = useState('');
  const [lastAns, setLastAns] = useState('');
  const [memory, setMemory] = useState<number | null>(null);
  const [mode, setMode] = useState<'standard' | 'scientific'>('scientific');
  const [angleMode, setAngleMode] = useState<'deg' | 'rad'>('deg');
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [copied, setCopied] = useState(false);

  const evaluateNow = useCallback(() => {
    const raw = display.trim();
    if (!raw) return;
    const out = safeEvaluateExpression(raw, angleMode);
    if (out && out !== 'Error') {
      setHistory((prev) => [{ expr: raw, result: out }, ...prev.slice(0, 7)]);
      setLastAns(out);
    }
    setDisplay(out);
  }, [display, angleMode]);

  const press = useCallback(
    (tok: string) => {
      if (tok === 'C') {
        setDisplay('');
        return;
      }
      if (tok === 'DEL') {
        setDisplay((d) => (d === 'Error' ? '' : d.slice(0, -1)));
        return;
      }
      if (tok === 'ANS') {
        if (lastAns && lastAns !== 'Error') setDisplay((d) => (d === 'Error' ? lastAns : d + lastAns));
        return;
      }
      if (tok === 'MC') {
        setMemory(null);
        return;
      }
      if (tok === 'MR') {
        if (memory !== null) {
          const val = String(Number(memory.toPrecision(10)));
          setDisplay((d) => (d === 'Error' ? val : d + val));
        }
        return;
      }
      if (tok === 'M+') {
        const res = safeEvaluateExpression(display || lastAns, angleMode);
        if (res && res !== 'Error') {
          const num = Number(res);
          if (Number.isFinite(num)) setMemory((m) => (m ?? 0) + num);
        }
        return;
      }
      if (tok === 'x²') {
        const evaluated = safeEvaluateExpression(display || lastAns, angleMode);
        if (evaluated && evaluated !== 'Error') {
          const num = Number(evaluated);
          const out = String(Number((num * num).toPrecision(10)));
          setHistory((prev) => [{ expr: `(${display || lastAns})²`, result: out }, ...prev.slice(0, 7)]);
          setDisplay(out);
          setLastAns(out);
        } else {
          setDisplay('Error');
        }
        return;
      }
      if (tok === '1/x') {
        const evaluated = safeEvaluateExpression(display || lastAns, angleMode);
        if (evaluated && evaluated !== 'Error') {
          const num = Number(evaluated);
          if (num === 0) {
            setDisplay('Error');
            return;
          }
          const out = String(Number((1 / num).toPrecision(10)));
          setHistory((prev) => [{ expr: `1/(${display || lastAns})`, result: out }, ...prev.slice(0, 7)]);
          setDisplay(out);
          setLastAns(out);
        } else {
          setDisplay('Error');
        }
        return;
      }
      if (tok === '√') {
        setDisplay((d) => (d === 'Error' ? 'sqrt(' : d + 'sqrt('));
        return;
      }
      if (tok === '=') {
        evaluateNow();
        return;
      }
      setDisplay((d) => (d === 'Error' ? tok : d + tok));
    },
    [angleMode, display, evaluateNow, lastAns, memory]
  );

  // Allow physical keyboard typing while calculator is focused (skip if typing into exam input/textarea)
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      evaluateNow();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const handleCopy = () => {
    if (!display || display === 'Error') return;
    navigator.clipboard?.writeText(display).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    }).catch(() => undefined);
  };

  const handleInsert = () => {
    const val = safeEvaluateExpression(display, angleMode);
    const out = val && val !== 'Error' ? val : display.trim();
    if (!out || out === 'Error' || !onInsertAnswer) return;
    onInsertAnswer(out);
    onClose();
  };

  const sciKeys = [
    'sin(', 'cos(', 'tan(', 'log(', 'ln(',
    'asin(', 'acos(', 'atan(', 'π', 'e',
    'x²', '√', '1/x', '^', 'abs(',
  ];

  const mainKeys = [
    ['(', ')', 'C', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['0', '.', 'ANS', '='],
  ];

  return (
    <FloatingPopupShell
      title="Exam Scientific Calculator"
      icon={<Calculator className="w-4 h-4" />}
      onClose={onClose}
      widthClass={mode === 'scientific' ? 'w-[min(95vw,390px)]' : 'w-[min(94vw,330px)]'}
    >
      <div className="p-4 space-y-3">
        {/* Top Mode & Utility Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 p-0.5 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setMode('standard')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                mode === 'standard'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Standard
            </button>
            <button
              type="button"
              onClick={() => setMode('scientific')}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                mode === 'scientific'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Scientific
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {mode === 'scientific' && (
              <button
                type="button"
                onClick={() => setAngleMode((m) => (m === 'deg' ? 'rad' : 'deg'))}
                className="px-2 py-1 text-[11px] font-mono font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 uppercase"
                title="Toggle degrees or radians"
              >
                {angleMode}
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border transition-colors ${
                showHistory
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Toggle calculation history"
            >
              <History className="w-3 h-3" />
              Tape
            </button>
          </div>
        </div>

        {/* Display + Editable Input */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>
              {memory !== null ? `M: ${Number(memory.toPrecision(6))}` : 'Memory empty'}
              {lastAns ? ` · Ans: ${lastAns}` : ''}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!display || display === 'Error'}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 disabled:opacity-35"
              title="Copy result"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <input
            type="text"
            value={display}
            onChange={(e) => setDisplay(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="0"
            aria-label="Calculator expression"
            className="w-full bg-transparent text-right font-mono tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-50 placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        {/* Optional History Tape */}
        {showHistory && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2.5 max-h-32 overflow-y-auto space-y-1">
            {history.length === 0 ? (
              <p className="text-[11px] text-slate-500 text-center py-2">
                No calculations yet. Press = to record.
              </p>
            ) : (
              history.map((h, i) => (
                <button
                  key={`${h.expr}-${i}`}
                  type="button"
                  onClick={() => setDisplay(h.result)}
                  className="w-full flex items-center justify-between gap-2 px-2 py-1 rounded-md text-xs font-mono hover:bg-white dark:hover:bg-slate-800 transition-colors text-left"
                >
                  <span className="text-slate-500 dark:text-slate-400 truncate">{h.expr}</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                    = {h.result}
                  </span>
                </button>
              ))
            )}
          </div>
        )}

        {/* Memory & Backspace Row */}
        <div className="grid grid-cols-4 gap-1.5">
          {(['MC', 'MR', 'M+'] as const).map((mk) => (
            <button
              key={mk}
              type="button"
              onClick={() => press(mk)}
              className="h-8 rounded-lg text-[11px] font-mono font-semibold border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mk}
            </button>
          ))}
          <button
            type="button"
            onClick={() => press('DEL')}
            className="h-8 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center"
            aria-label="Backspace"
          >
            <Delete className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scientific Row */}
        {mode === 'scientific' && (
          <div className="grid grid-cols-5 gap-1.5">
            {sciKeys.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => press(k)}
                className="h-9 rounded-lg text-xs font-mono font-medium border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {k.replace('(', '')}
              </button>
            ))}
          </div>
        )}

        {/* Primary Keypad */}
        <div className="grid grid-cols-4 gap-1.5">
          {mainKeys.flat().map((k) => {
            const isOp = ['÷', '×', '−', '+'].includes(k);
            const isEq = k === '=';
            const isClear = k === 'C';
            return (
              <button
                key={k}
                type="button"
                onClick={() => press(k)}
                className={`h-10 rounded-lg text-sm font-mono font-semibold border transition-colors ${
                  isEq
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500 hover:opacity-90'
                    : isClear
                      ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/60'
                      : isOp
                        ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-amber-700 dark:text-amber-400 hover:bg-slate-200/80 dark:hover:bg-slate-700'
                        : k === 'ANS'
                          ? 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs hover:bg-slate-50 dark:hover:bg-slate-800'
                          : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {k}
              </button>
            );
          })}
        </div>

        {/* One-Click Insert Into Numerical Answer */}
        {canInsertAnswer && onInsertAnswer && (
          <button
            type="button"
            disabled={!display || display === 'Error'}
            onClick={handleInsert}
            className="w-full py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-40 transition-colors"
          >
            Insert Result Into Answer Field
          </button>
        )}

        <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
          Drag header to reposition · Type directly or press Esc to close
        </p>
      </div>
    </FloatingPopupShell>
  );
}

interface ExamScratchpadModalProps {
  value: string;
  onChange: (next: string) => void;
  onClose: () => void;
  courseCode: string;
}

export function ExamScratchpadModal({
  value,
  onChange,
  onClose,
  courseCode,
}: ExamScratchpadModalProps) {
  return (
    <FloatingPopupShell
      title={`${courseCode} Rough Work Pad`}
      icon={<NotebookPen className="w-4 h-4" />}
      onClose={onClose}
      widthClass="w-[min(95vw,420px)]"
    >
      <div className="p-4 space-y-3">
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Use this scratchpad for equations, intermediate values, and unit conversions. Notes stay saved for this exam session.
        </p>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={9}
          placeholder={`Write rough work for ${courseCode} here...\ne.g. F = ma, Δx = ut + ½at²`}
          className="w-full px-3.5 py-3 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 resize-y"
        />
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="tabular-nums">{value.length} characters</span>
          <button
            type="button"
            disabled={!value}
            onClick={() => onChange('')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Notes
          </button>
        </div>
      </div>
    </FloatingPopupShell>
  );
}

export function ExamShortcutsModal({ onClose }: { onClose: () => void }) {
  const shortcuts = [
    { keys: '← / →', desc: 'Move to previous or next question' },
    { keys: 'A – D', desc: 'Select multiple-choice option' },
    { keys: 'T', desc: 'Select True on True/False questions' },
    { keys: 'F', desc: 'Flag or unflag current question for review' },
    { keys: 'Alt + C', desc: 'Open or close Scientific Calculator pop-up' },
    { keys: 'Alt + N', desc: 'Open or close Rough Work Scratchpad' },
    { keys: 'Esc', desc: 'Close any open pop-up window' },
  ];

  return (
    <FloatingPopupShell
      title="Exam Keyboard Shortcuts"
      icon={<Keyboard className="w-4 h-4" />}
      onClose={onClose}
      widthClass="w-[min(94vw,380px)]"
    >
      <div className="p-4 divide-y divide-slate-100 dark:divide-slate-800">
        {shortcuts.map((s) => (
          <div key={s.keys} className="py-2.5 flex items-center justify-between gap-4 text-xs">
            <span className="text-slate-600 dark:text-slate-300">{s.desc}</span>
            <kbd className="px-2 py-1 rounded-md font-mono font-semibold text-[11px] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 whitespace-nowrap shrink-0">
              {s.keys}
            </kbd>
          </div>
        ))}
      </div>
    </FloatingPopupShell>
  );
}
