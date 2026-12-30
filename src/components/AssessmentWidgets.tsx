import { useState } from 'react';
import { Calculator, Delete, X } from 'lucide-react';

/** Standard Nigerian 5-point university grade band derived strictly from percentage */
export function getGradeBand(pct: number): { letter: string; remark: string; tone: string } {
  if (pct >= 70) return { letter: 'A', remark: 'Distinction', tone: 'text-emerald-700 dark:text-emerald-400' };
  if (pct >= 60) return { letter: 'B', remark: 'Very Good', tone: 'text-sky-700 dark:text-sky-400' };
  if (pct >= 50) return { letter: 'C', remark: 'Good', tone: 'text-amber-700 dark:text-amber-400' };
  if (pct >= 45) return { letter: 'D', remark: 'Pass', tone: 'text-amber-700 dark:text-amber-400' };
  if (pct >= 40) return { letter: 'E', remark: 'Marginal Pass', tone: 'text-slate-600 dark:text-slate-400' };
  return { letter: 'F', remark: 'Needs Review', tone: 'text-rose-600 dark:text-rose-400' };
}

/** Safe recursive-descent scientific expression evaluator (no eval / Function) */
export function safeEvaluateExpression(raw: string, angleMode: 'deg' | 'rad' = 'deg'): string {
  const expr = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, 'pi')
    .replace(/√\(/g, 'sqrt(')
    .replace(/√([0-9.]+)/g, 'sqrt($1)')
    .replace(/\s+/g, '')
    .toLowerCase();
  if (!expr) return '';
  if (!/^[a-z0-9+\-*/().^,]+$/.test(expr)) return 'Error';

  const toRad = (v: number) => (angleMode === 'deg' ? (v * Math.PI) / 180 : v);
  const fromRad = (v: number) => (angleMode === 'deg' ? (v * 180) / Math.PI : v);

  let pos = 0;
  const peek = () => expr[pos];
  const consume = () => expr[pos++];

  const parseNumber = (): number => {
    const start = pos;
    while (pos < expr.length && /[0-9.]/.test(expr[pos])) pos++;
    if (start === pos) throw new Error('num');
    const num = Number(expr.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('bad');
    return num;
  };

  const parseIdentifier = (): string => {
    const start = pos;
    while (pos < expr.length && /[a-z]/.test(expr[pos])) pos++;
    return expr.slice(start, pos);
  };

  const applyFunction = (fn: string, arg: number): number => {
    switch (fn) {
      case 'sin':
        return Math.sin(toRad(arg));
      case 'cos':
        return Math.cos(toRad(arg));
      case 'tan': {
        const rad = toRad(arg);
        if (Math.abs(Math.cos(rad)) < 1e-12) throw new Error('undef');
        return Math.tan(rad);
      }
      case 'asin':
        if (arg < -1 || arg > 1) throw new Error('domain');
        return fromRad(Math.asin(arg));
      case 'acos':
        if (arg < -1 || arg > 1) throw new Error('domain');
        return fromRad(Math.acos(arg));
      case 'atan':
        return fromRad(Math.atan(arg));
      case 'log':
        if (arg <= 0) throw new Error('domain');
        return Math.log10(arg);
      case 'ln':
        if (arg <= 0) throw new Error('domain');
        return Math.log(arg);
      case 'sqrt':
        if (arg < 0) throw new Error('domain');
        return Math.sqrt(arg);
      case 'abs':
        return Math.abs(arg);
      case 'exp':
        return Math.exp(arg);
      default:
        throw new Error('fn');
    }
  };

  const parsePrimary = (): number => {
    if (peek() === '+') {
      consume();
      return parsePrimary();
    }
    if (peek() === '-') {
      consume();
      return -parsePrimary();
    }
    if (peek() === '(') {
      consume();
      const val = parseAddSub();
      if (consume() !== ')') throw new Error('paren');
      return val;
    }
    if (/[a-z]/.test(peek() || '')) {
      const id = parseIdentifier();
      if (id === 'pi') return Math.PI;
      if (id === 'e') return Math.E;
      if (peek() === '(') {
        consume();
        const arg = parseAddSub();
        if (consume() !== ')') throw new Error('paren');
        return applyFunction(id, arg);
      }
      throw new Error('id');
    }
    return parseNumber();
  };

  const parsePower = (): number => {
    let base = parsePrimary();
    if (peek() === '^') {
      consume();
      base = Math.pow(base, parsePower());
    }
    return base;
  };

  const parseMulDiv = (): number => {
    let val = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parsePower();
      if (op === '/') {
        if (right === 0) throw new Error('div0');
        val /= right;
      } else {
        val *= right;
      }
    }
    return val;
  };

  const parseAddSub = (): number => {
    let val = parseMulDiv();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseMulDiv();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  };

  try {
    const res = parseAddSub();
    if (pos !== expr.length || !Number.isFinite(res)) return 'Error';
    if (Math.abs(res) < 1e-12) return '0';
    return String(Number(res.toPrecision(10)));
  } catch {
    return 'Error';
  }
}

export function ScoreRing({ percentage, subtitle }: { percentage: number; subtitle?: string }) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const r = 44;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);
  const stroke = clamped >= 70 ? '#059669' : clamped >= 50 ? '#d97706' : '#e11d48';

  return (
    <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
      <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-slate-100 dark:text-slate-800"
        />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-50 leading-none">
          {Math.round(clamped)}%
        </span>
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1">
          {subtitle || `Grade ${getGradeBand(clamped).letter}`}
        </span>
      </div>
    </div>
  );
}

export function MiniCalculator({ onClose, title = 'Calculator' }: { onClose: () => void; title?: string }) {
  const [display, setDisplay] = useState('');
  const [lastAns, setLastAns] = useState('');

  const press = (tok: string) => {
    if (tok === 'C') {
      setDisplay('');
      return;
    }
    if (tok === 'DEL') {
      setDisplay((d) => d.slice(0, -1));
      return;
    }
    if (tok === 'ANS') {
      if (lastAns && lastAns !== 'Error') setDisplay((d) => d + lastAns);
      return;
    }
    if (tok === '√') {
      const evaluated = safeEvaluateExpression(display || lastAns);
      if (evaluated && evaluated !== 'Error') {
        const num = Number(evaluated);
        if (num >= 0) {
          const out = String(Number(Math.sqrt(num).toPrecision(10)));
          setDisplay(out);
          setLastAns(out);
          return;
        }
      }
      setDisplay('Error');
      return;
    }
    if (tok === '=') {
      const out = safeEvaluateExpression(display);
      setDisplay(out);
      if (out && out !== 'Error') setLastAns(out);
      return;
    }
    setDisplay((d) => (d === 'Error' ? tok : d + tok));
  };

  const keys = [
    ['(', ')', '^', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['0', '.', '√', 'C'],
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg overflow-hidden w-full">
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          {title}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded"
          aria-label="Close calculator"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="p-3 space-y-2.5">
        <div className="px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-right font-mono tabular-nums text-base text-slate-900 dark:text-slate-100 min-h-[42px] overflow-x-auto whitespace-nowrap">
          {display || '0'}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {keys.flat().map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => press(k)}
              className={`h-9 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                ['÷', '×', '−', '+', '^', '√'].includes(k)
                  ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-amber-700 dark:text-amber-400 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                  : k === 'C'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/60'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          <button
            type="button"
            onClick={() => press('DEL')}
            className="h-9 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center"
            aria-label="Backspace"
          >
            <Delete className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => press('ANS')}
            disabled={!lastAns}
            className="h-9 rounded-lg text-xs font-mono font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
          >
            ANS
          </button>
          <button
            type="button"
            onClick={() => press('=')}
            className="col-span-2 h-9 rounded-lg text-sm font-mono font-bold bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}
