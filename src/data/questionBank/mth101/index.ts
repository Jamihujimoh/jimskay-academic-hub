import type { Question } from '../../../types/academic';
import {
  addUniqueQ,
  buildCourseBank,
  buildNumericOptions,
  buildOptions,
  fmt,
  gcd,
  makeCourseMcq,
  makeCourseNum,
  makeCourseTF,
  nCr,
  nPr,
  pick,
  type CourseCtx,
  type TopicSpec,
} from '../shared';

const TOPICS: TopicSpec[] = [
  { id: 'mth101-t01', title: 'Set Theory' },
  { id: 'mth101-t02', title: 'Real Number System' },
  { id: 'mth101-t03', title: 'Algebraic Expressions' },
  { id: 'mth101-t04', title: 'Indices and Logarithms' },
  { id: 'mth101-t05', title: 'Surds' },
  { id: 'mth101-t06', title: 'Algebraic Equations' },
  { id: 'mth101-t07', title: 'Inequalities' },
  { id: 'mth101-t08', title: 'Functions and Relations' },
  { id: 'mth101-t09', title: 'Coordinate Geometry' },
  { id: 'mth101-t10', title: 'Quadratic Equations' },
  { id: 'mth101-t11', title: 'Polynomials' },
  { id: 'mth101-t12', title: 'Partial Fractions' },
  { id: 'mth101-t13', title: 'Binomial Theorem' },
  { id: 'mth101-t14', title: 'Mathematical Induction' },
  { id: 'mth101-t15', title: 'Permutations and Combinations' },
  { id: 'mth101-t16', title: 'Sequences and Series' },
  { id: 'mth101-t17', title: 'Trigonometry' },
  { id: 'mth101-t18', title: 'Complex Numbers' },
  { id: 'mth101-t19', title: 'Matrices and Determinants' },
];

function fmtLead(coef: number, variable: string): string {
  if (coef === 1) return variable;
  if (coef === -1) return `-${variable}`;
  return `${coef}${variable}`;
}

function fmtMid(coef: number, variable: string): string {
  if (coef === 0) return '';
  if (coef === 1) return `+ ${variable}`;
  if (coef === -1) return `- ${variable}`;
  return coef > 0 ? `+ ${coef}${variable}` : `- ${-coef}${variable}`;
}

function fmtConst(c: number): string {
  if (c === 0) return '';
  return c > 0 ? `+ ${c}` : `- ${-c}`;
}

function fmtPolyQuad(b: number, c: number, v = 'x'): string {
  return [ `${v}^2`, fmtMid(b, v), fmtConst(c) ].filter(Boolean).join(' ') + ' = 0';
}

function fmtLinFactor(r: number): string {
  if (r === 0) return 'x';
  return r > 0 ? `(x - ${r})` : `(x + ${-r})`;
}

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  const out: Question[] = [];
  let k = 0;

  while (out.length < target && k < target * 10) {
    const m = k % 5;
    let q: Question;

    switch (tIdx) {
      case 0: { // Set Theory
        const a = 24 + (k % 31);
        const b = 20 + (Math.floor(k / 2) % 29);
        const c = 18 + (Math.floor(k / 3) % 25);
        const ab = 6 + (k % 9);
        const bc = 5 + ((k + 2) % 8);
        const ac = 4 + ((k + 4) % 7);
        const abc = 2 + (k % 4);
        if (m === 0) {
          const union = a + b + c - ab - bc - ac + abc;
          const { options, correctAnswer } = buildNumericOptions(union, [a + b + c - ab - bc - ac, a + b + c, union + abc, union - abc], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: '3-Set Inclusion–Exclusion', difficulty: 'advanced', stem: `In a survey of engineering freshmen, $n(A)=${a}$, $n(B)=${b}$, $n(C)=${c}$, $n(A\\cap B)=${ab}$, $n(B\\cap C)=${bc}$, $n(A\\cap C)=${ac}$, and $n(A\\cap B\\cap C)=${abc}$. Find $n(A\\cup B\\cup C)$.`, options, correctAnswer, explanation: `$n(A\\cup B\\cup C)=${a}+${b}+${c}-${ab}-${bc}-${ac}+${abc}=${union}$.`, formula: 'n(A\\cup B\\cup C)=\\sum n(A)-\\sum n(A\\cap B)+n(A\\cap B\\cap C)' });
        } else if (m === 1) {
          const onlyA = a - ab - ac + abc;
          q = makeCourseNum(ctx, { subtopic: 'Region Cardinality (Only A)', difficulty: 'intermediate', stem: `Given $n(A)=${a}$, $n(A\\cap B)=${ab}$, $n(A\\cap C)=${ac}$, and $n(A\\cap B\\cap C)=${abc}$, how many elements belong to **$A$ only** (i.e. $n(A\\setminus(B\\cup C))$)? (Integer only.)`, correctAnswer: String(onlyA), explanation: `$n(A\\setminus(B\\cup C)) = ${a} - ${ab} - ${ac} + ${abc} = ${onlyA}$ (adding back the triple intersection avoids double subtraction).` });
        } else if (m === 2) {
          const n = 3 + (k % 7);
          const proper = Math.pow(2, n) - 2;
          const setNote = k >= 10 ? ` [Set #${k + 1}]` : '';
          const { options, correctAnswer } = buildNumericOptions(proper, [Math.pow(2, n), Math.pow(2, n) - 1, n * n, proper + 1], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Power Sets & Proper Subsets', difficulty: 'intermediate', stem: `A finite set $S$ has cardinality $n(S)=${n}$${setNote}. How many **non-empty proper subsets** does $S$ possess?`, options, correctAnswer, explanation: `Total subsets $=2^{${n}}=${Math.pow(2, n)}$. Excluding $\\emptyset$ and $S$ itself gives $2^{${n}}-2=${proper}$.`, formula: '2^{n(S)} - 2' });
        } else if (m === 3) {
          const nA = 3 + (k % 12);
          const nB = 4 + (Math.floor(k / 3) % 10);
          const val = nA * nB;
          const { options, correctAnswer } = buildNumericOptions(val, [nA + nB, Math.pow(2, nA + nB), val + nA, Math.abs(nA * nB - nB)], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Cartesian Product Cardinality', difficulty: 'intermediate', stem: `If $n(A)=${nA}$ and $n(B)=${nB}$ (Case #${k + 1}), compute $n(A\\times B)$ (the number of ordered pairs $(x,y)$ with $x\\in A, y\\in B$).`, options, correctAnswer, explanation: `By the multiplication principle, $n(A\\times B) = n(A)\\cdot n(B) = ${nA}\\times${nB} = ${val}$.` });
        } else {
          const laws = [
            { s: 'For any sets $A,B\\subseteq U$, $(A\\cup B)^c = A^c \\cap B^c$.', t: true, w: 'De Morgan’s First Law swaps union for intersection under complementation.' },
            { s: 'Set difference is commutative: $A\\setminus B = B\\setminus A$ for all sets.', t: false, w: 'Counterexample: $\\{1,2\\}\\setminus\\{2\\}=\\{1\\}\\neq\\emptyset=\\{2\\}\\setminus\\{1,2\\}$.' },
            { s: 'For every set $A$, $\\emptyset \\subseteq A$ and $\\emptyset \\in \\mathcal{P}(A)$.', t: true, w: 'The empty set is vacuously a subset of every set, hence an element of every power set.' },
            { s: 'Symmetric difference satisfies $A\\triangle A = A$.', t: false, w: '$A\\triangle A = (A\\setminus A)\\cup(A\\setminus A) = \\emptyset$.' },
          ];
          const l = pick(laws, k);
          q = makeCourseTF(ctx, { subtopic: 'Set Algebra Identities', difficulty: 'advanced', stem: `True or False (Set #${Math.floor(k / 4) + 1}): ${l.s}`, isTrue: l.t, explanation: l.w });
        }
        break;
      }
      case 1: { // Real Number System
        const p = 2 + (k % 17);
        const qn = 1 + (Math.floor(k / 2) % 13);
        if (m === 0) {
          // |ax - b| = c sum of solutions
          const av = 2 + (k % 7);
          const bv = 3 + (Math.floor(k / 3) % 11);
          const cv = 5 + (Math.floor(k / 2) % 13);
          const sum = (2 * bv) / av;
          const { options, correctAnswer } = buildNumericOptions(sum, [bv / av, (2 * cv) / av, sum * 2, (bv + cv) / av], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Absolute Value Equations', difficulty: 'advanced', stem: `Find the **sum of all real solutions** to $|${av}x - ${bv}| = ${cv}$.`, options, correctAnswer, explanation: `The two roots are $x_1 = (${bv}+${cv})/${av}$ and $x_2 = (${bv}-${cv})/${av}$. Their sum is $\\frac{2(${bv})}{${av}} = ${fmt(sum, 2)}$.`, formula: 'x_1+x_2 = \\frac{2b}{a}' });
        } else if (m === 1) {
          // Repeating decimal p/q
          const d1 = 1 + (k % 8);
          const d2 = 2 + (Math.floor(k / 4) % 7);
          const num = d1 * 10 + d2;
          const g = gcd(num, 99);
          const ans = `${num / g}/${99 / g}`;
          const opts = buildOptions(ans, [`${num}/100`, `${num / g}/${90 / (gcd(num, 90)) || 90}`, `${d1 + d2}/9`, `${num}/990`], ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Rational Representation of Recurring Decimals', difficulty: 'intermediate', stem: `Express the recurring decimal $0.\\overline{${d1}${d2}}$ as a fraction in **lowest terms** (Variant #${k + 1}).`, options: opts, correctAnswer: ans, explanation: `Let $x = 0.\\overline{${d1}${d2}}$. Then $100x - x = ${num} \\Rightarrow x = ${num}/99 = ${ans}$.` });
        } else if (m === 2) {
          // Bounded interval supremum/infimum
          const lo = -(4 + (k % 9));
          const hi = 3 + (Math.floor(k / 2) % 14);
          const val = hi - lo;
          q = makeCourseNum(ctx, { subtopic: 'Supremum, Infimum & Interval Length', difficulty: 'advanced', stem: `For the half-open interval $I = (${lo},\\; ${hi}] \\subset \\mathbb{R}$, evaluate $\\sup(I) - \\inf(I)$. (Integer only.)`, correctAnswer: String(val), explanation: `Even though $${lo} \\notin I$, its greatest lower bound is $\\inf(I) = ${lo}$ and $\\sup(I) = ${hi}$, so $\\sup(I) - \\inf(I) = ${hi} - (${lo}) = ${val}$.` });
        } else if (m === 3) {
          const props = [
            { s: 'The set of irrational numbers $\\mathbb{R}\\setminus\\mathbb{Q}$ is closed under multiplication.', t: false, w: 'Counterexample: $\\sqrt{2}\\times\\sqrt{2}=2\\in\\mathbb{Q}$.' },
            { s: 'Between any two distinct real numbers lies infinitely many rational and irrational numbers.', t: true, w: 'Both $\\mathbb{Q}$ and $\\mathbb{R}\\setminus\\mathbb{Q}$ are dense in $\\mathbb{R}$.' },
            { s: 'Every non-empty subset of $\\mathbb{R}$ bounded above has a least upper bound (supremum) in $\\mathbb{R}$.', t: true, w: 'This is the Completeness Axiom distinguishing $\\mathbb{R}$ from $\\mathbb{Q}$.' },
            { s: 'The set of integers $\\mathbb{Z}$ satisfies the multiplicative inverse axiom.', t: false, w: '$2\\in\\mathbb{Z}$ has inverse $1/2\\notin\\mathbb{Z}$.' },
          ];
          const pr = pick(props, k);
          q = makeCourseTF(ctx, { subtopic: 'Field & Completeness Axioms', difficulty: 'advanced', stem: `True or False (Check #${k + 1}): ${pr.s}`, isTrue: pr.t, explanation: pr.w });
        } else {
          const val = (p * p + qn * qn) / (p + qn);
          const { options, correctAnswer } = buildNumericOptions(Math.abs(p - qn), [p + qn, Math.sqrt(p * qn), p * qn, val], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Triangle Inequality & Bounds', difficulty: 'expert', stem: `Let $x = ${p}$ and $y = -${qn}$. What is the exact **sharp lower bound** on $|x + y|$ given by $\\bigl|\\,|x| - |y|\\,\\bigr|$?`, options, correctAnswer, explanation: `$\\bigl|\\,|${p}| - |-${qn}|\\,\\bigr| = |${p} - ${qn}| = ${Math.abs(p - qn)}$.`, formula: '\\bigl|\\,|x|-|y|\\,\\bigr| \\le |x+y| \\le |x|+|y|' });
        }
        break;
      }
      case 2: { // Algebraic Expressions
        const a = 2 + (k % 9);
        const b = 1 + (Math.floor(k / 3) % 8);
        const s = a + b;
        const p = a * b;
        if (m === 0) {
          // Given x + 1/x = k, find x^3 + 1/x^3
          const t = 3 + (k % 12);
          const ans = t * t * t - 3 * t;
          const { options, correctAnswer } = buildNumericOptions(ans, [t * t * t, t * t * t + 3 * t, t * t - 2, ans + 6], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Symmetric Algebraic Identities', difficulty: 'expert', stem: `If $x + \\frac{1}{x} = ${t}$ (Case #${k + 1}), compute the exact value of $x^3 + \\frac{1}{x^3}$.`, options, correctAnswer, explanation: `$(x + x^{-1})^3 = x^3 + x^{-3} + 3(x + x^{-1}) \\Rightarrow x^3 + x^{-3} = ${t}^3 - 3(${t}) = ${ans}$.`, formula: 'x^3 + x^{-3} = (x+x^{-1})^3 - 3(x+x^{-1})' });
        } else if (m === 1) {
          const t = 4 + (k % 15);
          const ans = Math.pow(t * t - 2, 2) - 2;
          q = makeCourseNum(ctx, { subtopic: 'Iterated Square Identities', difficulty: 'expert', stem: `Given $x + \\frac{1}{x} = ${t}$, evaluate $x^4 + \\frac{1}{x^4}$ (integer only).`, correctAnswer: String(ans), explanation: `First $x^2+x^{-2}=${t}^2-2=${t * t - 2}$. Squaring again: $x^4+x^{-4}=(${t * t - 2})^2-2=${ans}$.` });
        } else if (m === 2) {
          const c = 1 + (k % 6);
          const ans = a * a + b * b + c * c;
          const sum = a + b + c;
          const pair = a * b + b * c + a * c;
          const { options, correctAnswer } = buildNumericOptions(ans, [sum * sum, sum * sum - pair, sum * sum + 2 * pair, ans + 4], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Trinomial Expansion Identities', difficulty: 'advanced', stem: `If $x+y+z=${sum}$ and $xy+yz+zx=${pair}$, find $x^2+y^2+z^2$ (Problem #${k + 1}).`, options, correctAnswer, explanation: `$x^2+y^2+z^2 = (x+y+z)^2 - 2(xy+yz+zx) = ${sum * sum} - 2(${pair}) = ${ans}$.` });
        } else if (m === 3) {
          const coeff = a * a - b * b;
          const { options, correctAnswer } = buildNumericOptions(coeff, [a * a + b * b, (a - b) * (a - b), 2 * a * b, coeff + 2], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Difference of Squares Evaluation', difficulty: 'intermediate', stem: `Without expanding directly, evaluate $(${a}t + ${b})(${a}t - ${b})$ at $t = 1$ (Run #${k + 1}).`, options, correctAnswer, explanation: `$(${a}t)^2 - ${b}^2 = ${a * a}t^2 - ${b * b}$. At $t=1$, value $= ${coeff}$.` });
        } else {
          const num = (a * a * a + b * b * b) / (a + b);
          q = makeCourseNum(ctx, { subtopic: 'Sum/Difference of Cubes Simplification', difficulty: 'advanced', stem: `Simplify $\\frac{${a}^3 + ${b}^3}{${a} + ${b}}$ exactly using the cubic factorization identity (sum $a+b=${s},\\; ab=${p}$). Integer only.`, correctAnswer: String(Math.round(num)), explanation: `$\\frac{a^3+b^3}{a+b} = a^2 - ab + b^2 = ${a * a} - ${p} + ${b * b} = ${Math.round(num)}$.` });
        }
        break;
      }
      case 3: { // Indices and Logarithms
        const base = pick([2, 3, 5, 10], k);
        if (m === 0) {
          const e1 = 2 + (k % 6);
          const e2 = 1 + (Math.floor(k / 3) % 5);
          const xVal = (e1 + e2) / 2;
          const { options, correctAnswer } = buildNumericOptions(xVal, [e1 + e2, e1 - e2, (e1 * e2) / 2, xVal + 1], 1, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Exponential Equations (Common Base)', difficulty: 'intermediate', stem: `Solve for $x$: $${base}^{2x - ${e2}} = ${base}^{${e1}}$ (Item #${k + 1}).`, options, correctAnswer, explanation: `Equating exponents: $2x - ${e2} = ${e1} \\Rightarrow x = \\frac{${e1 + e2}}{2} = ${fmt(xVal, 1)}$.` });
        } else if (m === 1) {
          // log_b(x) + log_b(x - d) = c => find positive x
          const d = 1 + (k % 7);
          const r = d + 1 + (Math.floor(k / 4) % 6);
          const prod = r * (r - d);
          const c = Math.log(prod) / Math.log(base);
          q = makeCourseNum(ctx, { subtopic: 'Logarithmic Equation with Domain Check', difficulty: 'expert', stem: `Find the **positive real solution** $x$ to $\\log_{${base}}(x) + \\log_{${base}}(x - ${d}) = ${fmt(c, 4)}$ (exact integer).`, correctAnswer: String(r), explanation: `Combining gives $x(x-${d}) = ${base}^{${fmt(c, 4)}} \\approx ${prod}$. Factoring $(x-${r})(x+${r - d})=0$; domain $x>${d}$ keeps only $x=${r}$.` });
        } else if (m === 2) {
          const n = 2 + (k % 5);
          const a = 3 + (k % 9);
          const ans = n * a;
          const { options, correctAnswer } = buildNumericOptions(ans, [a + n, Math.pow(a, n), ans / 2, ans + 3], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Change-of-Base Product Identity', difficulty: 'advanced', stem: `Evaluate $\\log_{${base}}(${Math.pow(base, n)}) \\cdot \\log_{2}(${Math.pow(2, a)})$ exactly (Set #${k + 1}).`, options, correctAnswer, explanation: `$\\log_{${base}}(${Math.pow(base, n)}) = ${n}$ and $\\log_{2}(${Math.pow(2, a)}) = ${a}$; product $= ${ans}$.` });
        } else if (m === 3) {
          const p = 1 + (k % 6);
          const qv = 2 + (Math.floor(k / 2) % 5);
          const ans = Math.pow(base, p - qv);
          const { options, correctAnswer } = buildNumericOptions(ans, [Math.pow(base, p + qv), Math.pow(base, qv - p), p - qv, ans * base], ans < 1 ? 4 : 1, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Laws of Indices (Quotient Rule)', difficulty: 'intermediate', stem: `Compute the exact numerical value of $\\frac{${base}^{${p + 2}} \\cdot ${base}^{${1}}}{${base}^{${qv + 3}}}$.`, options, correctAnswer, explanation: `Simplify exponent: $(${p + 2} + 1) - (${qv + 3}) = ${p - qv}$, giving $${base}^{${p - qv}} = ${fmt(ans, ans < 1 ? 4 : 1)}$.` });
        } else {
          const x = 1 + (k % 8);
          const ans = Math.log2(Math.pow(2, x) * 4);
          q = makeCourseNum(ctx, { subtopic: 'Nested Logarithms', difficulty: 'advanced', stem: `Evaluate $\\log_2\\!\\left(4 \\cdot 2^{${x}}\\right)$ exactly (integer only).`, correctAnswer: String(Math.round(ans)), explanation: `$4 \\cdot 2^{${x}} = 2^{${x + 2}}$, so $\\log_2(2^{${x + 2}}) = ${x + 2}$.` });
        }
        break;
      }
      case 4: { // Surds
        const a = 2 + (k % 9);
        const b = 1 + (Math.floor(k / 2) % 7);
        const sq = pick([2, 3, 5, 6, 7], k);
        if (m === 0) {
          const denom = a * a - sq * b * b;
          const safeDen = denom === 0 ? 1 : denom;
          const numA = a;
          const val = (numA + b * Math.sqrt(sq)) / safeDen;
          const { options, correctAnswer } = buildNumericOptions(val, [(numA - b * Math.sqrt(sq)) / safeDen, val * 2, val * 0.5, (a + b) / Math.abs(safeDen)], 3, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Rationalizing Binomial Denominators', difficulty: 'advanced', stem: `Rationalize $\\frac{1}{${a} - ${b}\\sqrt{${sq}}}$ and give its numerical value to $3$ d.p. (Case #${k + 1}).`, options, correctAnswer, explanation: `Multiply top and bottom by $${a}+${b}\\sqrt{${sq}}$: $\\frac{${a}+${b}\\sqrt{${sq}}}{${a * a}-${sq * b * b}} = ${fmt(val, 3)}$.` });
        } else if (m === 1) {
          // Nested surd sqrt(u + v + 2 sqrt(uv)) = sqrt(u) + sqrt(v)
          const u = 3 + (k % 12);
          const v = 2 + (Math.floor(k / 3) % 10);
          const ans = Math.sqrt(u) + Math.sqrt(v);
          const { options, correctAnswer } = buildNumericOptions(ans, [Math.abs(Math.sqrt(u) - Math.sqrt(v)), Math.sqrt(u + v), ans + 1, ans * 0.8], 3, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Denesting Radical Expressions', difficulty: 'expert', stem: `Denest $\\sqrt{${u + v} + 2\\sqrt{${u * v}}}$ into $\\sqrt{u} + \\sqrt{v}$ and compute its decimal value to $3$ d.p.`, options, correctAnswer, explanation: `Since $u+v=${u + v}$ and $uv=${u * v}$, $\\sqrt{${u + v}+2\\sqrt{${u * v}}}=\\sqrt{${u}}+\\sqrt{${v}}=${fmt(ans, 3)}$.` });
        } else if (m === 2) {
          const c1 = 2 + (k % 10);
          const c2 = 1 + (Math.floor(k / 2) % 8);
          const rad = (c1 + c2) * Math.sqrt(sq);
          const { options, correctAnswer } = buildNumericOptions(rad, [(c1 - c2) * Math.sqrt(sq), (c1 * c2) * Math.sqrt(sq), rad + Math.sqrt(sq), rad * 0.5], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Combining Like Surds', difficulty: 'intermediate', stem: `Evaluate $\\sqrt{${c1 * c1 * sq}} + \\sqrt{${c2 * c2 * sq}}$ to $2$ d.p.`, options, correctAnswer, explanation: `$${c1}\\sqrt{${sq}} + ${c2}\\sqrt{${sq}} = ${c1 + c2}\\sqrt{${sq}} = ${fmt(rad, 2)}$.` });
        } else if (m === 3) {
          const val = (a + b) * (a + b) * sq;
          q = makeCourseNum(ctx, { subtopic: 'Squaring Surd Binomials', difficulty: 'intermediate', stem: `Find the integer result of $\\left(${a}\\sqrt{${sq}} + ${b}\\sqrt{${sq}}\\right)^2$. (Integer only.)`, correctAnswer: String(val), explanation: `$\\left(${a + b}\\sqrt{${sq}}\\right)^2 = ${((a + b) ** 2)}\\times${sq} = ${val}$.` });
        } else {
          const prod = (a * a - sq) * (b * b - sq);
          const { options, correctAnswer } = buildNumericOptions(prod, [a * a * b * b - sq, a * a - sq, prod + sq, prod * -1], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Conjugate Surd Products', difficulty: 'advanced', stem: `Evaluate $(${a}+\\sqrt{${sq}})(${a}-\\sqrt{${sq}})(${b}+\\sqrt{${sq}})(${b}-\\sqrt{${sq}})$ exactly.`, options, correctAnswer, explanation: `$(a^2-${sq})(b^2-${sq}) = (${a * a - sq})(${b * b - sq}) = ${prod}$.` });
        }
        break;
      }
      case 5: { // Algebraic Equations (systems, linear, rational)
        const x = 1 + (k % 12);
        const y = 2 + (Math.floor(k / 3) % 10);
        const a1 = 2 + (k % 5);
        const b1 = 1 + (k % 4);
        const a2 = 1 + ((k + 1) % 4);
        const b2 = 3 + (k % 5);
        const c1 = a1 * x + b1 * y;
        const c2 = a2 * x + b2 * y;
        if (m === 0) {
          q = makeCourseNum(ctx, { subtopic: 'Simultaneous Linear Systems', difficulty: 'intermediate', stem: `Solve the system $${fmtLead(a1, 'x')} ${fmtMid(b1, 'y')} = ${c1}$ and $${fmtLead(a2, 'x')} ${fmtMid(b2, 'y')} = ${c2}$. Enter the value of **$x + y$** (integer only).`, correctAnswer: String(x + y), explanation: `Elimination gives $x = ${x}$ and $y = ${y}$, so $x + y = ${x + y}$.` });
        } else if (m === 1) {
          const det = a1 * b2 - a2 * b1;
          const kCrit = (a1 * b2) / b1;
          const { options, correctAnswer } = buildNumericOptions(kCrit, [a1 + b2, (a1 * b1) / b2, kCrit + 2, -kCrit], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Consistency & No-Solution Condition', difficulty: 'expert', stem: `For what value of $p$ does the linear system $${fmtLead(a1, 'x')} ${fmtMid(b1, 'y')} = 7$, $px ${fmtMid(b2, 'y')} = 19$ have **no solution** (parallel distinct lines; baseline $\\Delta=${det}$)?`, options, correctAnswer, explanation: `Lines are parallel when $\\frac{${a1}}{p} = \\frac{${b1}}{${b2}} \\Rightarrow p = \\frac{${a1 * b2}}{${b1}} = ${fmt(kCrit, 2)}$.` });
        } else if (m === 2) {
          const target = x;
          const s = 2 + (k % 7);
          const rhs = (target + s) / (target + 1);
          const { options, correctAnswer } = buildNumericOptions(target, [target + 1, target - 1, s, target + s], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Rational Linear Equations', difficulty: 'advanced', stem: `Solve $\\frac{x + ${s}}{x + 1} = ${fmt(rhs, 4)}$ for $x$ (exact integer; $x \\neq -1$).`, options, correctAnswer, explanation: `Cross-multiplying gives $x+${s} = ${fmt(rhs, 4)}(x+1)$, which yields $x = ${target}$.` });
        } else if (m === 3) {
          const r = 2 + (k % 10);
          const qv = 1 + (Math.floor(k / 2) % 8);
          q = makeCourseNum(ctx, { subtopic: 'Radical Equations & Extraneous Roots', difficulty: 'expert', stem: `Find the valid real solution $x$ to $\\sqrt{x + ${qv}} = ${r}$ (integer only).`, correctAnswer: String(r * r - qv), explanation: `Squaring both sides yields $x + ${qv} = ${r * r} \\Rightarrow x = ${r * r - qv}$, which satisfies the non-negative principal root check.` });
        } else {
          const { options, correctAnswer } = buildNumericOptions(x, [y, x + y, Math.abs(x - y), x + 2], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Parameter Substitution Systems', difficulty: 'advanced', stem: `If $u = ${fmtLead(a1, 'x')} + y = ${a1 * x + y}$ and $y = ${y}$, determine $x$ (Run #${k + 1}).`, options, correctAnswer, explanation: `$${fmtLead(a1, 'x')} = ${a1 * x + y} - ${y} = ${a1 * x} \\Rightarrow x = ${x}$.` });
        }
        break;
      }
      case 6: { // Inequalities
        const r1 = -(2 + (k % 7));
        const r2 = 2 + (Math.floor(k / 2) % 9);
        const span = r2 - r1;
        if (m === 0) {
          const b = -(r1 + r2);
          const c = r1 * r2;
          const ans = `$[${r1}, ${r2}]$`;
          const opts = buildOptions(
            ans,
            [
              `$(-\\infty, ${r1}] \\cup [${r2}, \\infty)$`,
              `$(${r1}, ${r2})$`,
              `$[${-r2}, ${-r1}]$`,
              `$[${r1 - 1}, ${r2 + 1}]$`,
            ],
            ctx.rng,
            (n) => `$[${r1 - n}, ${r2 + n}]$`
          );
          q = makeCourseMcq(ctx, { subtopic: 'Quadratic Inequalities (Sign Table)', difficulty: 'advanced', stem: `Solve the quadratic inequality $${fmtPolyQuad(b, c).replace(' = 0', '')} \\le 0$.`, options: opts, correctAnswer: ans, explanation: `Factoring gives $${fmtLinFactor(r1)}${fmtLinFactor(r2)} \\le 0$. Since the parabola opens upward, it is non-positive between its roots: ${ans}.` });
        } else if (m === 1) {
          const cnt = span - 1;
          q = makeCourseNum(ctx, { subtopic: 'Integer Solutions to Strict Inequalities', difficulty: 'intermediate', stem: `How many **integers** strictly satisfy $${fmtLinFactor(r1)}${fmtLinFactor(r2)} < 0$? (Integer only.)`, correctAnswer: String(cnt), explanation: `The open solution interval is $(${r1}, ${r2})$, containing $${r2} - (${r1}) - 1 = ${cnt}$ integers.` });
        } else if (m === 2) {
          const a = 2 + (k % 5);
          const b = 1 + (Math.floor(k / 3) % 6);
          const c = 4 + (Math.floor(k / 2) % 10);
          const width = (2 * c) / a;
          const { options, correctAnswer } = buildNumericOptions(width, [c / a, width * 2, (b + c) / a, width + 1], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Absolute Value Inequality Width', difficulty: 'advanced', stem: `Compute the total **interval length** of the solution set to $|${fmtLead(a, 'x')} - ${b}| \\le ${c}$.`, options, correctAnswer, explanation: `$-${c} \\le ${fmtLead(a, 'x')}-${b} \\le ${c} \\Rightarrow$ length $= \\frac{2(${c})}{${a}} = ${fmt(width, 2)}$.` });
        } else if (m === 3) {
          const p = 2 + (k % 8);
          const qv = 3 + (Math.floor(k / 2) % 9);
          const ans = 2 * Math.sqrt(p * qv);
          const { options, correctAnswer } = buildNumericOptions(ans, [p + qv, Math.sqrt(p * qv), p * qv, ans + 2], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'AM–GM Inequality Optimization', difficulty: 'expert', stem: `For $x > 0$, find the **minimum possible value** of $${fmtLead(p, 'x')} + \\frac{${qv}}{x}$ using the AM–GM inequality.`, options, correctAnswer, explanation: `By AM–GM: $\\frac{${fmtLead(p, 'x')} + ${qv}/x}{2} \\ge \\sqrt{${p * qv}} \\Rightarrow \\min = 2\\sqrt{${p * qv}} = ${fmt(ans, 2)}$.`, formula: '\\frac{u+v}{2} \\ge \\sqrt{uv}' });
        } else {
          const ans = `$x < ${r1}$ or $x > ${r2}$`;
          const opts = buildOptions(
            ans,
            [
              `$${r1} < x < ${r2}$`,
              `$${r1} \\le x \\le ${r2}$`,
              `$x \\le ${r1}$ and $x \\ge ${r2}$`,
              `$x < ${r1 - 1}$ or $x > ${r2 + 1}$`,
            ],
            ctx.rng,
            (n) => `$x < ${r1 - n}$ or $x > ${r2 + n}$`
          );
          q = makeCourseMcq(ctx, { subtopic: 'Rational Sign-Chart Inequalities', difficulty: 'expert', stem: `Solve the strict rational inequality $\\frac{x - ${r2}}{${r1 < 0 ? `x + ${-r1}` : `x - ${r1}`}} > 0$ (Case #${k + 1}).`, options: opts, correctAnswer: ans, explanation: `Both numerator and denominator share the same sign outside the critical values $x=${r1}$ and $x=${r2}$.` });
        }
        break;
      }
      case 7: { // Functions and Relations
        const a = 2 + (k % 6);
        const b = 1 + (Math.floor(k / 2) % 9);
        const c = 1 + (Math.floor(k / 3) % 7);
        const x0 = 1 + (k % 8);
        if (m === 0) {
          const gx = x0 * x0 + c;
          const fgx = a * gx + b;
          const { options, correctAnswer } = buildNumericOptions(fgx, [Math.pow(a * x0 + b, 2) + c, a * x0 + b + c, fgx + a, fgx - b], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Composite Functions f(g(x))', difficulty: 'intermediate', stem: `Let $f(x)=${a}x+${b}$ and $g(x)=x^2+${c}$. Evaluate $(f\\circ g)(${x0})$.`, options, correctAnswer, explanation: `$g(${x0})=${x0}^2+${c}=${gx}$; then $f(${gx})=${a}(${gx})+${b}=${fgx}$.` });
        } else if (m === 1) {
          const y0 = 2 + (k % 10);
          const ans = (y0 - b) / a;
          q = makeCourseNum(ctx, { subtopic: 'Inverse Function Evaluation', difficulty: 'intermediate', stem: `Given the bijection $f(x) = ${a}x + ${b}$, evaluate $f^{-1}(${y0})$ to $2$ d.p. (number only).`, correctAnswer: fmt(ans, 2), explanation: `$f^{-1}(y) = \\frac{y-${b}}{${a}} \\Rightarrow f^{-1}(${y0}) = ${fmt(ans, 2)}$.` });
        } else if (m === 2) {
          const d = 2 + (k % 12);
          const ans = `$x \\ge ${d}$`;
          const opts = buildOptions(ans, [`$x > ${d}$`, `$x \\le ${d}$`, `$x \\in \\mathbb{R} \\setminus \\{${d}\\}$`], ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Domain Restrictions', difficulty: 'intermediate', stem: `State the maximal real domain of $h(x) = \\sqrt{${a}x - ${a * d}}$ (Item #${k + 1}).`, options: opts, correctAnswer: ans, explanation: `Radicand must be non-negative: $${a}x - ${a * d} \\ge 0 \\Rightarrow x \\ge ${d}$.` });
        } else if (m === 3) {
          const ex = a * (x0 * x0) + c;
          const { options, correctAnswer } = buildNumericOptions(ex, [-ex, 0, ex + 2, 2 * a * x0], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Even & Odd Function Parity', difficulty: 'advanced', stem: `If $f(x) = ${a}x^2 + ${c}$ is **even** and $f(${x0}) = ${ex}$, what is $f(-${x0})$?`, options, correctAnswer, explanation: `Even functions satisfy $f(-x) = f(x)$, so $f(-${x0}) = ${ex}$.` });
        } else {
          const s = (a * x0 + b) / (x0 + c);
          const { options, correctAnswer } = buildNumericOptions((b - c * s) / (s - a), [x0 + 1, x0 - 1, -x0, x0 * 2], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Homographic Inverse', difficulty: 'expert', stem: `Given $f(x) = \\frac{${a}x + ${b}}{x + ${c}}$, evaluate $f^{-1}(${fmt(s, 4)})$ to $2$ d.p.`, options, correctAnswer, explanation: `By definition $f(f^{-1}(y))=y$, and solving $\\frac{${a}x+${b}}{x+${c}}=${fmt(s, 4)}$ gives $x = ${x0}$.` });
        }
        break;
      }
      case 8: { // Coordinate Geometry (MTH 101 overview)
        const x1 = -4 + (k % 10);
        const y1 = -3 + (Math.floor(k / 2) % 9);
        const x2 = 2 + (Math.floor(k / 3) % 10);
        const y2 = 1 + (Math.floor(k / 4) % 9);
        if (m === 0) {
          const dist = Math.hypot(x2 - x1, y2 - y1);
          const { options, correctAnswer } = buildNumericOptions(dist, [Math.abs(x2 - x1) + Math.abs(y2 - y1), dist * dist, Math.hypot(x2 + x1, y2 + y1), dist * 0.5], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Euclidean Distance', difficulty: 'intermediate', stem: `Find the Euclidean distance between $P(${x1}, ${y1})$ and $Q(${x2}, ${y2})$ to $2$ d.p.`, options, correctAnswer, explanation: `$d = \\sqrt{(${x2}-(${x1}))^2 + (${y2}-(${y1}))^2} = ${fmt(dist, 2)}$.`, formula: 'd=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}' });
        } else if (m === 1) {
          const rx = (2 * x2 + 3 * x1) / 5;
          q = makeCourseNum(ctx, { subtopic: 'Internal Section Formula (2:3)', difficulty: 'advanced', stem: `A point $R$ divides segment $PQ$ internally in ratio $2:3$ from $P(${x1},${y1})$ to $Q(${x2},${y2})$. Compute the **$x$-coordinate** of $R$ (1 d.p., number only).`, correctAnswer: fmt(rx, 1), explanation: `$x_R = \\frac{3(${x1})+2(${x2})}{2+3} = ${fmt(rx, 1)}$.`, formula: 'x_R = \\frac{nx_1+mx_2}{m+n}' });
        } else if (m === 2) {
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          const ans = `(${fmt(mx, 1)}, ${fmt(my, 1)})`;
          const opts = buildOptions(
            ans,
            [
              `(${fmt(my, 1)}, ${fmt(mx, 1)})`,
              `(${fmt(x2 - x1, 1)}, ${fmt(y2 - y1, 1)})`,
              `(${fmt(x2 + x1, 1)}, ${fmt(y2 + y1, 1)})`,
              `(${fmt(mx + 1, 1)}, ${fmt(my - 1, 1)})`,
              `(${fmt(mx - 1, 1)}, ${fmt(my + 1, 1)})`,
            ],
            ctx.rng,
            (n) => `(${fmt(mx + n, 1)}, ${fmt(my + n, 1)})`
          );
          q = makeCourseMcq(ctx, { subtopic: 'Midpoint Formula', difficulty: 'intermediate', stem: `Determine the midpoint of segment joining $(${x1}, ${y1})$ and $(${x2}, ${y2})$.`, options: opts, correctAnswer: ans, explanation: `$M = \\left(\\frac{${x1}+${x2}}{2}, \\frac{${y1}+${y2}}{2}\\right) = ${ans}$.` });
        } else if (m === 3) {
          const dx = x2 - x1 || 1;
          const slope = (y2 - y1) / dx;
          const { options, correctAnswer } = buildNumericOptions(slope, [-slope, dx / ((y2 - y1) || 1), slope + 1, slope * 2], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Line Gradient', difficulty: 'intermediate', stem: `Compute the gradient of the straight line passing through $(${x1}, ${y1})$ and $(${x1 + dx}, ${y2})$.`, options, correctAnswer, explanation: `$m = \\frac{${y2}-(${y1})}{${dx}} = ${fmt(slope, 2)}$.` });
        } else {
          const perp = -1 / (1 + (k % 6));
          q = makeCourseNum(ctx, { subtopic: 'Perpendicular Line Slope', difficulty: 'advanced', stem: `A line has gradient $m_1 = ${1 + (k % 6)}$ (Line #${k + 1}). What is the gradient $m_2$ of any line perpendicular to it? (3 d.p., number only.)`, correctAnswer: fmt(perp, 3), explanation: `Perpendicular lines obey $m_1 m_2 = -1 \\Rightarrow m_2 = -1/${1 + (k % 6)} = ${fmt(perp, 3)}$.` });
        }
        break;
      }
      case 9: { // Quadratic Equations (Vieta, discriminant)
        const r1 = -3 + (k % 9);
        const r2 = 1 + (Math.floor(k / 3) % 10);
        const sum = r1 + r2;
        const prod = r1 * r2;
        const a = 1 + (k % 4);
        if (m === 0) {
          const val = sum * sum - 2 * prod;
          const { options, correctAnswer } = buildNumericOptions(val, [sum * sum, sum * sum + 2 * prod, sum * sum - prod, val + 3], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: "Vieta's Formulas (α² + β²)", difficulty: 'advanced', stem: `If $\\alpha, \\beta$ are roots of $${fmtPolyQuad(-sum, prod)}$, compute $\\alpha^2 + \\beta^2$.`, options, correctAnswer, explanation: `$\\alpha+\\beta=${sum},\\; \\alpha\\beta=${prod}$. So $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta = ${sum * sum} - 2(${prod}) = ${val}$.` });
        } else if (m === 1) {
          const val = sum * sum * sum - 3 * prod * sum;
          q = makeCourseNum(ctx, { subtopic: "Vieta's Formulas (α³ + β³)", difficulty: 'expert', stem: `For roots $\\alpha, \\beta$ of $${fmtPolyQuad(-sum, prod)}$, compute $\\alpha^3 + \\beta^3$ (integer only).`, correctAnswer: String(val), explanation: `$\\alpha^3+\\beta^3 = (\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta) = (${sum})^3 - 3(${prod})(${sum}) = ${val}$.` });
        } else if (m === 2) {
          const cVal = 2 + (k % 11);
          const p = 2 * Math.sqrt(a * cVal);
          const { options, correctAnswer } = buildNumericOptions(p, [Math.sqrt(a * cVal), a * cVal, 4 * a * cVal, p + 1], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Discriminant (Equal Roots)', difficulty: 'advanced', stem: `Find the **positive** value of $k$ so that $${fmtLead(a, 'x^2')} + kx + ${cVal} = 0$ has exactly one repeated real root.`, options, correctAnswer, explanation: `Setting $\\Delta = k^2 - 4(${a})(${cVal}) = 0$ yields $k = 2\\sqrt{${a * cVal}} = ${fmt(p, 2)}$.` });
        } else if (m === 3) {
          const newSum = 2 * sum;
          const newProd = 4 * prod;
          const ans = `$${fmtPolyQuad(-newSum, newProd)}$`;
          const opts = buildOptions(
            ans,
            [
              `$${fmtPolyQuad(-sum, newProd)}$`,
              `$${fmtPolyQuad(-newSum, prod)}$`,
              `$${fmtPolyQuad(newSum, newProd)}$`,
              `$${fmtPolyQuad(-newSum, newProd + 4)}$`,
              `$${fmtPolyQuad(-(newSum + 2), newProd)}$`,
            ],
            ctx.rng,
            (n) => `$${fmtPolyQuad(-(newSum + n), newProd + 2 * n)}$`
          );
          q = makeCourseMcq(ctx, { subtopic: 'Constructing Equations with Transformed Roots', difficulty: 'expert', stem: `If $\\alpha, \\beta$ satisfy $${fmtPolyQuad(-sum, prod)}$, which monic quadratic has roots $2\\alpha$ and $2\\beta$?`, options: opts, correctAnswer: ans, explanation: `New sum $= 2(${sum})=${newSum}$; new product $= 4(${prod})=${newProd}$.` });
        } else {
          const vX = -(sum / 2);
          q = makeCourseNum(ctx, { subtopic: 'Vertex Axis of Symmetry', difficulty: 'intermediate', stem: `What is the $x$-coordinate of the turning point of $y = ${fmtLead(a, 'x^2')} - ${2 * a * (k % 11 + 1)}x + ${cValSafe(k)}$? (Integer only.)`, correctAnswer: String(k % 11 + 1), explanation: `Axis of symmetry $x = -b/(2a) = ${2 * a * (k % 11 + 1)}/(2\\cdot${a}) = ${k % 11 + 1}$ (independent of $c$; baseline $x_v=${fmt(vX, 1)}$).` });
        }
        break;
      }
      case 10: { // Polynomials (Remainder & Factor theorems)
        const r = -3 + (k % 8);
        const c3 = 1 + (k % 4);
        const c2 = -(2 + (k % 6));
        const c1 = 1 + (Math.floor(k / 3) % 7);
        const c0 = -4 + (Math.floor(k / 2) % 9);
        const val = c3 * r ** 3 + c2 * r ** 2 + c1 * r + c0;
        const cubicStr = `${fmtLead(c3, 'x^3')} ${fmtMid(c2, 'x^2')} ${fmtMid(c1, 'x')} ${fmtConst(c0)}`.replace(/\s+/g, ' ').trim();
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(val, [-val, val + 2, val - 3, c3 * (-r) ** 3 + c2 * r ** 2 - c1 * r + c0], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Remainder Theorem', difficulty: 'intermediate', stem: `Find the remainder when $P(x) = ${cubicStr}$ is divided by $${fmtLinFactor(r)}$.`, options, correctAnswer, explanation: `By the Remainder Theorem, $R = P(${r}) = ${val}$.` });
        } else if (m === 1) {
          const r2 = 1 + (k % 5);
          const pNeed = -(c3 * r2 ** 3 + c2 * r2 ** 2 + c0) / r2;
          const polyP = `${fmtLead(c3, 'x^3')} ${fmtMid(c2, 'x^2')} + px ${fmtConst(c0)}`.replace(/\s+/g, ' ').trim();
          q = makeCourseNum(ctx, { subtopic: 'Factor Theorem (Unknown Coefficient)', difficulty: 'advanced', stem: `If $(x - ${r2})$ is an exact factor of $P(x) = ${polyP}$, find $p$ (2 d.p., number only).`, correctAnswer: fmt(pNeed, 2), explanation: `Setting $P(${r2}) = 0$ gives $${c3 * r2 ** 3 + c2 * r2 ** 2 + c0} + ${r2}p = 0 \\Rightarrow p = ${fmt(pNeed, 2)}$.` });
        } else if (m === 2) {
          const prod = -(c0 / c3);
          const { options, correctAnswer } = buildNumericOptions(prod, [c0 / c3, -c2 / c3, c1 / c3, prod + 1], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: "Vieta's Formula for Cubics", difficulty: 'expert', stem: `For $P(x) = ${cubicStr} = 0$, compute the **product of all three roots** $\\alpha\\beta\\gamma$.`, options, correctAnswer, explanation: `For a cubic $ax^3+bx^2+cx+d=0$, $\\alpha\\beta\\gamma = -d/a = -(${c0})/${c3} = ${fmt(prod, 2)}$.` });
        } else if (m === 3) {
          const deg = 3 + (k % 6);
          const { options, correctAnswer } = buildNumericOptions(deg - 1, [deg, deg + 1, deg - 2, 1], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, {
            subtopic: 'Polynomial Division Degree',
            difficulty: 'intermediate',
            stem: `When a polynomial $P(x)$ of degree $${deg + 3}$ is divided by a non-zero polynomial $D(x)$ of degree $${deg}$, what is the **maximum possible degree** of the remainder $R(x)$? (Check #${k + 1})`,
            options,
            correctAnswer,
            explanation: `By the Division Algorithm, $\\deg(R) < \\deg(D) = ${deg}$, so the maximum possible degree of $R(x)$ is **${deg - 1}**.`,
          });
        } else {
          const sumR = -c2 / c3;
          q = makeCourseNum(ctx, { subtopic: 'Sum of Cubic Roots', difficulty: 'advanced', stem: `Evaluate $\\alpha + \\beta + \\gamma$ for $${cubicStr} = 0$ (2 d.p., number only).`, correctAnswer: fmt(sumR, 2), explanation: `$\\alpha+\\beta+\\gamma = -b/a = -(${c2})/${c3} = ${fmt(sumR, 2)}$.` });
        }
        break;
      }
      case 11: { // Partial Fractions
        const r1 = 1 + (k % 6);
        const r2 = r1 + 1 + (Math.floor(k / 3) % 6);
        const p = 2 + (k % 7);
        const qv = 1 + (Math.floor(k / 2) % 9);
        const A = (p * r1 + qv) / (r1 - r2);
        const B = (p * r2 + qv) / (r2 - r1);
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(A, [B, -A, A + B, (p * r2 - qv) / (r2 - r1)], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Cover-Up Method (Distinct Linear Factors)', difficulty: 'advanced', stem: `Decompose $\\frac{${p}x + ${qv}}{(x - ${r1})(x - ${r2})} = \\frac{A}{x - ${r1}} + \\frac{B}{x - ${r2}}$. Find the exact value of **$A$**.`, options, correctAnswer, explanation: `Setting $x=${r1}$ in the numerator divided by remaining factor: $A = \\frac{${p}(${r1})+${qv}}{${r1}-${r2}} = ${fmt(A, 2)}$.` });
        } else if (m === 1) {
          q = makeCourseNum(ctx, { subtopic: 'Cover-Up Method (Constant B)', difficulty: 'advanced', stem: `In $\\frac{${p}x + ${qv}}{(x - ${r1})(x - ${r2})} = \\frac{A}{x - ${r1}} + \\frac{B}{x - ${r2}}$, calculate **$B$** to $2$ d.p. (number only).`, correctAnswer: fmt(B, 2), explanation: `Setting $x=${r2}$ gives $B = \\frac{${p}(${r2})+${qv}}{${r2}-${r1}} = ${fmt(B, 2)}$.` });
        } else if (m === 2) {
          const sumAB = A + B;
          const { options, correctAnswer } = buildNumericOptions(sumAB, [A - B, p + qv, sumAB + 1, sumAB - 2], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Equating Coefficients Check', difficulty: 'intermediate', stem: `In $\\frac{${p}x + ${qv}}{(x - ${r1})(x - ${r2})} = \\frac{A}{x - ${r1}} + \\frac{B}{x - ${r2}}$, what must $A + B$ equal identically?`, options, correctAnswer, explanation: `Comparing the $x$-coefficient in $A(x-${r2})+B(x-${r1}) = ${p}x+${qv}$ forces $A+B = ${p}$.` });
        } else if (m === 3) {
          const forms = [
            { f: '\\frac{x^2+1}{(x-1)^2(x+2)}', ans: '\\frac{A}{x-1} + \\frac{B}{(x-1)^2} + \\frac{C}{x+2}' },
            { f: '\\frac{3x+4}{(x-2)(x^2+5)}', ans: '\\frac{A}{x-2} + \\frac{Bx+C}{x^2+5}' },
            { f: '\\frac{x^3}{(x+1)(x-3)}', ans: 'x + 2 + \\frac{A}{x+1} + \\frac{B}{x-3}' },
          ];
          const fr = pick(forms, k);
          const allForms = [
            '\\frac{A}{x-1} + \\frac{B}{(x-1)^2} + \\frac{C}{x+2}',
            '\\frac{A}{x-2} + \\frac{Bx+C}{x^2+5}',
            'x + 2 + \\frac{A}{x+1} + \\frac{B}{x-3}',
            '\\frac{A}{x-1} + \\frac{B}{x+2}',
          ];
          q = makeCourseMcq(ctx, { subtopic: 'Partial Fraction Template Selection', difficulty: 'expert', stem: `Select the correct partial fraction template for $${fr.f}$ (Template #${Math.floor(k / 3) + 1}).`, options: buildOptions(`$${fr.ans}$`, allForms.map((s) => `$${s}$`), ctx.rng), correctAnswer: `$${fr.ans}$`, explanation: `Repeated linear factors need ascending powers, irreducible quadratics need $Bx+C$, and improper fractions require polynomial long division first.` });
        } else {
          const val = (p * r1 + qv);
          q = makeCourseNum(ctx, { subtopic: 'Repeated Linear Factor Top Coefficient', difficulty: 'expert', stem: `For $\\frac{${p}x + ${qv}}{(x - ${r1})^2} = \\frac{A}{x - ${r1}} + \\frac{B}{(x - ${r1})^2}$, compute **$B$** (integer only).`, correctAnswer: String(val), explanation: `Multiplying by $(x-${r1})^2$ and substituting $x=${r1}$ yields $B = ${p}(${r1}) + ${qv} = ${val}$.` });
        }
        break;
      }
      case 12: { // Binomial Theorem
        const n = 5 + (k % 7);
        const r = 1 + (k % Math.min(4, n - 1));
        const a = 1 + (Math.floor(k / 3) % 4);
        const b = 1 + (Math.floor(k / 5) % 3);
        const coeff = nCr(n, r) * Math.pow(a, n - r) * Math.pow(b, r);
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(coeff, [nCr(n, r), coeff * 2, Math.pow(a, n - r) * Math.pow(b, r), coeff / b], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Specific Binomial Term Coefficient', difficulty: 'advanced', stem: `Find the coefficient of $x^{${r}}$ in the expansion of $(${a} + ${b}x)^{${n}}$.`, options, correctAnswer, explanation: `$T_{${r}+1} = \\binom{${n}}{${r}}(${a})^{${n - r}}(${b}x)^{${r}}$, giving coefficient $${nCr(n, r)}\\times${Math.pow(a, n - r)}\\times${Math.pow(b, r)} = ${coeff}$.`, formula: 'T_{r+1} = \\binom{n}{r} a^{n-r} b^r' });
        } else if (m === 1) {
          const sumCoeff = Math.pow(a + b, n);
          q = makeCourseNum(ctx, { subtopic: 'Sum of Expansion Coefficients', difficulty: 'intermediate', stem: `Compute the sum of **all coefficients** in $(${a} + ${b}x)^{${n}}$ by setting $x=1$ (integer only).`, correctAnswer: String(sumCoeff), explanation: `Setting $x=1$ yields $(${a}+${b})^{${n}} = ${sumCoeff}$.` });
        } else if (m === 2) {
          const mHalf = 2 + (k % 4);
          const ind = nCr(2 * mHalf, mHalf) * Math.pow(b, mHalf);
          const { options, correctAnswer } = buildNumericOptions(ind, [nCr(2 * mHalf, mHalf), ind * 2, ind / b, Math.pow(2, 2 * mHalf)], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Term Independent of x', difficulty: 'expert', stem: `Find the **constant term** (independent of $x$) in $\\left(x + \\frac{${b}}{x}\\right)^{${2 * mHalf}}$ (Run #${k + 1}).`, options, correctAnswer, explanation: `Setting $x^{${2 * mHalf}-2r}=1 \\Rightarrow r=${mHalf}$. Constant $= \\binom{${2 * mHalf}}{${mHalf}} (${b})^{${mHalf}} = ${ind}$.` });
        } else if (m === 3) {
          const eps = 0.01 + (k % 9) * 0.005;
          const approx = 1 + n * eps + ((n * (n - 1)) / 2) * eps * eps;
          const { options, correctAnswer } = buildNumericOptions(approx, [1 + n * eps, Math.pow(1 + eps, n) + 0.04, approx * 1.05, 1 + eps], 4, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Quadratic Binomial Approximation', difficulty: 'advanced', stem: `Using the first three terms of the binomial expansion, approximate $(1 + ${eps.toFixed(3)})^{${n}}$ to $4$ d.p.`, options, correctAnswer, explanation: `$1 + ${n}(${eps.toFixed(3)}) + \\frac{${n}(${n - 1})}{2}(${eps.toFixed(3)})^2 = ${fmt(approx, 4)}$.` });
        } else {
          const middleIdx = Math.floor((n + 1) / 2);
          q = makeCourseNum(ctx, { subtopic: 'Number of Terms & Binomial Entry', difficulty: 'intermediate', stem: `How many terms appear in the simplified expansion of $(x + y)^{${n + (k % 20)}}$? (Integer only.)`, correctAnswer: String(n + (k % 20) + 1), explanation: `A binomial raised to non-negative integer $N$ has exactly $N+1$ terms (middle term index $\\approx ${middleIdx}$ for $n=${n}$).` });
        }
        break;
      }
      case 13: { // Mathematical Induction
        const n = 5 + (k % 25);
        if (m === 0) {
          const sum = (n * (n + 1)) / 2;
          const { options, correctAnswer } = buildNumericOptions(sum, [n * n, (n * (n - 1)) / 2, sum + n, sum * 2], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Arithmetic Induction Formula', difficulty: 'intermediate', stem: `Using the formula proved by induction, evaluate $\\sum_{r=1}^{${n}} r = 1 + 2 + \\dots + ${n}$.`, options, correctAnswer, explanation: `$\\sum_{r=1}^n r = \\frac{n(n+1)}{2} = \\frac{${n}\\times${n + 1}}{2} = ${sum}$.` });
        } else if (m === 1) {
          const sumSq = (n * (n + 1) * (2 * n + 1)) / 6;
          q = makeCourseNum(ctx, { subtopic: 'Sum of Squares (Inductive Formula)', difficulty: 'advanced', stem: `Evaluate $\\sum_{r=1}^{${n}} r^2 = \\frac{n(n+1)(2n+1)}{6}$ for $n = ${n}$ (integer only).`, correctAnswer: String(sumSq), explanation: `$\\frac{${n}(${n + 1})(${2 * n + 1})}{6} = ${sumSq}$.` });
        } else if (m === 2) {
          const sumCb = Math.pow((n * (n + 1)) / 2, 2);
          const { options, correctAnswer } = buildNumericOptions(sumCb, [(n * (n + 1) * (2 * n + 1)) / 6, Math.pow(n, 3), sumCb + n * n, sumCb / 2], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Nicomachus Identity (Sum of Cubes)', difficulty: 'expert', stem: `Using the induction identity $\\sum_{r=1}^n r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$, compute $\\sum_{r=1}^{${n}} r^3$ for $n=${n}$.`, options, correctAnswer, explanation: `$\\left(\\frac{${n}(${n + 1})}{2}\\right)^2 = (${(n * (n + 1)) / 2})^2 = ${sumCb}$.` });
        } else if (m === 3) {
          const modBase = pick([3, 4, 5, 6, 7, 8, 9], k);
          const basePow = modBase + 1;
          const p = 1 + (k % 5);
          const val = Math.pow(basePow, p) - 1;
          const { options, correctAnswer } = buildNumericOptions(val / modBase, [val, val / (modBase + 1), Math.pow(basePow, p - 1), val + modBase], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Divisibility by Induction', difficulty: 'expert', stem: `By induction, $${modBase} \\mid (${basePow}^n - 1)$ for all $n \\in \\mathbb{N}$. Evaluate the exact integer quotient $\\frac{${basePow}^{${p}} - 1}{${modBase}}$.`, options, correctAnswer, explanation: `$${basePow}^{${p}} - 1 = ${val}$, divided by $${modBase}$ gives $${val / modBase}$.` });
        } else {
          const facts = [
            { s: 'A valid proof by induction requires BOTH the base case $P(n_0)$ AND the inductive step $P(k) \\Rightarrow P(k+1)$.', t: true, w: 'Omitting the base case allows false proofs such as $n = n+1$.' },
            { s: 'In the inductive step, we assume $P(k)$ is true for ALL positive integers $k$ simultaneously.', t: false, w: 'We assume $P(k)$ for an arbitrary fixed $k$ and deduce $P(k+1)$ — assuming it for all $k$ is circular.' },
            { s: 'Strong induction assumes $P(n_0), P(n_0+1), \\dots, P(k)$ to prove $P(k+1)$.', t: true, w: 'Strong induction is logically equivalent to weak induction and essential for prime factorization proofs.' },
            { s: 'Checking a formula for $n = 1, 2, 3, \\dots, 100$ constitutes a rigorous proof for all $n \\in \\mathbb{N}$.', t: false, w: 'Finite verification cannot rule out counterexamples at larger $n$.' },
          ];
          const f = pick(facts, k);
          q = makeCourseTF(ctx, { subtopic: 'Logic of Mathematical Induction', difficulty: 'advanced', stem: `True or False (Audit #${k + 1}): ${f.s}`, isTrue: f.t, explanation: f.w });
        }
        break;
      }
      case 14: { // Permutations and Combinations
        const n = 6 + (k % 7);
        const r = 2 + (k % 4);
        if (m === 0) {
          const val = nPr(n, r);
          const { options, correctAnswer } = buildNumericOptions(val, [nCr(n, r), Math.pow(n, r), val * 2, Math.max(1, val - n)], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Permutations (Order Matters)', difficulty: 'intermediate', stem: `How many distinct ordered arrangements of **${r}** finalists can be formed from **${n}** engineering candidates?`, options, correctAnswer, explanation: `$^${n}P_${r} = \\frac{${n}!}{(${n}-${r})!} = ${val}$.`, formula: '^nP_r = \\frac{n!}{(n-r)!}' });
        } else if (m === 1) {
          const val = nCr(n, r);
          q = makeCourseNum(ctx, { subtopic: 'Combinations (Unordered Committees)', difficulty: 'intermediate', stem: `How many ways can a committee of **${r}** be selected from **${n}** students if order does not matter? (Integer only.)`, correctAnswer: String(val), explanation: `$\\binom{${n}}{${r}} = \\frac{${n}!}{${r}!(${n - r})!} = ${val}$.`, formula: '^nC_r = \\frac{n!}{r!(n-r)!}' });
        } else if (m === 2) {
          // Circular permutation of (n-1)!
          const mC = 4 + (k % 6);
          const val = Math.round(nPr(mC - 1, mC - 1));
          const { options, correctAnswer } = buildNumericOptions(val, [val * mC, val / 2, val * 2, mC * mC], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Circular Permutations', difficulty: 'advanced', stem: `In how many distinct rotational ways can **${mC}** delegates be seated around a round conference table? (Run #${k + 1})`, options, correctAnswer, explanation: `Fixing one delegate removes rotational duplicates: $(${mC}-1)! = ${val}$.`, formula: '(n-1)!' });
        } else if (m === 3) {
          // Committee with at least 1 woman
          const men = 4 + (k % 4);
          const women = 3 + (Math.floor(k / 3) % 4);
          const size = 3;
          const ans = nCr(men + women, size) - nCr(men, size);
          const { options, correctAnswer } = buildNumericOptions(ans, [nCr(men + women, size), nCr(men, size), ans + women, nCr(women, 1) * nCr(men, 2)], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Complement Counting Principle', difficulty: 'expert', stem: `A panel of **${size}** is formed from **${men} men** and **${women} women**. How many panels include **at least one woman**?`, options, correctAnswer, explanation: `Total $-$ all-men $= \\binom{${men + women}}{${size}} - \\binom{${men}}{${size}} = ${nCr(men + women, size)} - ${nCr(men, size)} = ${ans}$.` });
        } else {
          const d = 1 + (k % 2);
          const val = nPr(n, n) / (d === 2 ? 4 : 2);
          q = makeCourseNum(ctx, { subtopic: 'Permutations with Repeated Elements', difficulty: 'advanced', stem: `How many distinct strings of length **${n}** can be formed using ${d === 2 ? 'two A’s, two B’s' : 'two A’s'} and ${n - (d === 2 ? 4 : 2)} distinct other letters? (Integer only.)`, correctAnswer: String(val), explanation: `Divide by factorials of repeats: $\\frac{${n}!}{${d === 2 ? '2!\\,2!' : '2!'}} = ${val}$.` });
        }
        break;
      }
      case 15: { // Sequences and Series
        const a = 3 + (k % 12);
        const d = 2 + (Math.floor(k / 3) % 7);
        const n = 10 + (k % 18);
        if (m === 0) {
          const sn = (n / 2) * (2 * a + (n - 1) * d);
          const { options, correctAnswer } = buildNumericOptions(sn, [a + (n - 1) * d, n * a + d, sn + n, sn - d], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Arithmetic Series Sum', difficulty: 'intermediate', stem: `Find the sum of the first **${n}** terms of the arithmetic progression with $a = ${a}$ and common difference $d = ${d}$.`, options, correctAnswer, explanation: `$S_{${n}} = \\frac{${n}}{2}[2(${a})+(${n - 1})(${d})] = ${sn}$.`, formula: 'S_n = \\frac{n}{2}[2a+(n-1)d]' });
        } else if (m === 1) {
          const r = 0.25 + (k % 12) * 0.05;
          const sInf = a / (1 - r);
          q = makeCourseNum(ctx, { subtopic: 'Infinite Geometric Series', difficulty: 'advanced', stem: `A geometric series has first term $a = ${a}$ and common ratio $r = ${fmt(r, 2)}$ ($|r|<1$). Calculate its sum to infinity $S_\\infty$ (2 d.p., number only).`, correctAnswer: fmt(sInf, 2), explanation: `$S_\\infty = \\frac{a}{1-r} = \\frac{${a}}{1-${fmt(r, 2)}} = ${fmt(sInf, 2)}$.`, formula: 'S_\\infty = \\frac{a}{1-r}' });
        } else if (m === 2) {
          const tn = a + (n - 1) * d;
          const { options, correctAnswer } = buildNumericOptions(tn, [a + n * d, tn - d, a * n, tn + d], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'AP nth Term', difficulty: 'intermediate', stem: `Calculate the **${n}th term** of the AP starting at $${a}, ${a + d}, ${a + 2 * d}, \\dots$`, options, correctAnswer, explanation: `$T_{${n}} = a + (n-1)d = ${a} + ${n - 1}(${d}) = ${tn}$.` });
        } else if (m === 3) {
          const rG = 2;
          const ng = 5 + (k % 5);
          const sg = a * (Math.pow(rG, ng) - 1);
          const { options, correctAnswer } = buildNumericOptions(sg, [a * Math.pow(rG, ng - 1), a * Math.pow(rG, ng), sg - a, sg + a], 0, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Finite Geometric Series', difficulty: 'advanced', stem: `Evaluate the geometric sum $\\sum_{j=0}^{${ng - 1}} ${a}\\cdot 2^j$ (Run #${k + 1}).`, options, correctAnswer, explanation: `$S_{${ng}} = \\frac{${a}(2^{${ng}}-1)}{2-1} = ${sg}$.` });
        } else {
          const t1 = a;
          const t2 = a + d;
          const t3 = a + 2 * d;
          q = makeCourseNum(ctx, { subtopic: 'Arithmetic Mean Sequence', difficulty: 'intermediate', stem: `Three consecutive terms of an AP are $${t1},\\; x,\\; ${t3}$. Enter the value of $x$ (note $d=${t2 - t1}$). Integer only.`, correctAnswer: String(t2), explanation: `In an AP, the middle term equals the arithmetic mean: $x = \\frac{${t1}+${t3}}{2} = ${t2}$.` });
        }
        break;
      }
      case 16: { // Trigonometry
        const aDeg = 20 + (k % 55);
        const bDeg = 10 + (Math.floor(k / 2) % 35);
        const rad = Math.PI / 180;
        if (m === 0) {
          const ans = Math.sin((aDeg + bDeg) * rad);
          const { options, correctAnswer } = buildNumericOptions(ans, [Math.sin(aDeg * rad) + Math.sin(bDeg * rad), Math.cos((aDeg + bDeg) * rad), Math.sin((aDeg - bDeg) * rad), Math.abs(ans - 0.25)], 3, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Compound Angle Identity', difficulty: 'advanced', stem: `Evaluate $\\sin(${aDeg}^\\circ)\\cos(${bDeg}^\\circ) + \\cos(${aDeg}^\\circ)\\sin(${bDeg}^\\circ)$ to $3$ d.p.`, options, correctAnswer, explanation: `By the angle-addition identity, this equals $\\sin(${aDeg}^\\circ + ${bDeg}^\\circ) = \\sin(${aDeg + bDeg}^\\circ) = ${fmt(ans, 3)}$.` });
        } else if (m === 1) {
          const p = 3 + (k % 6);
          const qv = 4 + (Math.floor(k / 3) % 7);
          const amp = Math.hypot(p, qv);
          q = makeCourseNum(ctx, { subtopic: 'Harmonic R-Form Amplitude', difficulty: 'expert', stem: `Determine the **maximum value** of $f(\\theta) = ${p}\\sin\\theta + ${qv}\\cos\\theta$ (2 d.p., number only).`, correctAnswer: fmt(amp, 2), explanation: `Expressing as $R\\sin(\\theta+\\alpha)$ gives $R_{\\max} = \\sqrt{${p}^2 + ${qv}^2} = ${fmt(amp, 2)}$.`, formula: 'R = \\sqrt{a^2+b^2}' });
        } else if (m === 2) {
          const th = 15 + (k % 65);
          const val = Math.cos(2 * th * rad);
          const { options, correctAnswer } = buildNumericOptions(val, [Math.sin(2 * th * rad), 2 * Math.cos(th * rad), -val, Math.cos(th * rad)], 3, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Double-Angle Cosine Identity', difficulty: 'advanced', stem: `Evaluate $\\cos^2(${th}^\\circ) - \\sin^2(${th}^\\circ)$ to $3$ d.p.`, options, correctAnswer, explanation: `$\\cos^2\\theta - \\sin^2\\theta = \\cos(2\\theta) = \\cos(${2 * th}^\\circ) = ${fmt(val, 3)}$.` });
        } else if (m === 3) {
          const s1 = 5 + (k % 9);
          const s2 = 6 + (Math.floor(k / 2) % 8);
          const ang = 35 + (k % 80);
          const s3 = Math.sqrt(s1 * s1 + s2 * s2 - 2 * s1 * s2 * Math.cos(ang * rad));
          const { options, correctAnswer } = buildNumericOptions(s3, [Math.hypot(s1, s2), s1 + s2, s3 * 1.25, s3 * 0.78], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Law of Cosines', difficulty: 'advanced', stem: `In triangle $ABC$, $a=${s1}$, $b=${s2}$, and included angle $C=${ang}^\\circ$. Calculate side $c$ to $2$ d.p.`, options, correctAnswer, explanation: `$c = \\sqrt{${s1}^2 + ${s2}^2 - 2(${s1})(${s2})\\cos(${ang}^\\circ)} = ${fmt(s3, 2)}$.`, formula: 'c^2=a^2+b^2-2ab\\cos C' });
        } else {
          const val = 1 / Math.cos(aDeg * rad) ** 2 - Math.tan(aDeg * rad) ** 2;
          q = makeCourseNum(ctx, { subtopic: 'Pythagorean Identities', difficulty: 'intermediate', stem: `Evaluate $\\sec^2(${aDeg}^\\circ) - \\tan^2(${aDeg}^\\circ)$ exactly (integer only).`, correctAnswer: String(Math.round(val)), explanation: `Since $1+\\tan^2\\theta = \\sec^2\\theta$, the difference is identically **1** for every defined angle.` });
        }
        break;
      }
      case 17: { // Complex Numbers
        const a = -5 + (k % 11);
        const b = 1 + (Math.floor(k / 3) % 9);
        const c = 1 + (Math.floor(k / 2) % 6);
        const d = -4 + (Math.floor(k / 4) % 9);
        if (m === 0) {
          const mod = Math.hypot(a, b);
          const { options, correctAnswer } = buildNumericOptions(mod, [a * a + b * b, Math.abs(a) + Math.abs(b), mod + 1.5, Math.abs(a - b)], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Modulus of a Complex Number', difficulty: 'intermediate', stem: `Compute the modulus $|z|$ of $z = ${a} + ${b}i$ to $2$ d.p.`, options, correctAnswer, explanation: `$|z| = \\sqrt{(${a})^2 + ${b}^2} = ${fmt(mod, 2)}$.`, formula: '|a+bi|=\\sqrt{a^2+b^2}' });
        } else if (m === 1) {
          const den = c * c + d * d;
          const re = (a * c + b * d) / den;
          q = makeCourseNum(ctx, { subtopic: 'Complex Division (Real Part)', difficulty: 'expert', stem: `Calculate the **real part** $\\operatorname{Re}\\!\\left(\\frac{${a} + ${b}i}{${c} ${d >= 0 ? `+ ${d}` : `- ${-d}`}i}\\right)$ to $3$ d.p. (number only).`, correctAnswer: fmt(re, 3), explanation: `Multiply by conjugate $\\bar{w}=${c}${d >= 0 ? `-${d}` : `+${-d}`}i$: $\\operatorname{Re} = \\frac{ac+bd}{c^2+d^2} = \\frac{${a * c + b * d}}{${den}} = ${fmt(re, 3)}$.` });
        } else if (m === 2) {
          const pwr = 3 + (k % 5);
          const mag = Math.pow(Math.hypot(1 + (k % 3), 1), pwr);
          const { options, correctAnswer } = buildNumericOptions(mag, [Math.hypot(1 + (k % 3), 1) * pwr, mag * 2, mag / 2, pwr * pwr], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "De Moivre's Theorem (Modulus)", difficulty: 'advanced', stem: `Using De Moivre’s theorem, find $|(${1 + (k % 3)} + i)^{${pwr}}|$ to $2$ d.p.`, options, correctAnswer, explanation: `$|z^n| = |z|^n = (\\sqrt{${(1 + (k % 3)) ** 2 + 1}})^{${pwr}} = ${fmt(mag, 2)}$.` });
        } else if (m === 3) {
          const exp = 40 + k;
          const rMod = exp % 4;
          const ans = rMod === 0 ? '1' : rMod === 1 ? 'i' : rMod === 2 ? '-1' : '-i';
          q = makeCourseMcq(ctx, { subtopic: 'Cyclic Powers of i', difficulty: 'intermediate', stem: `Simplify the imaginary power $i^{${exp}}$ completely.`, options: buildOptions(ans, ['1', '-1', 'i', '-i'], ctx.rng), correctAnswer: ans, explanation: `Since $i^4=1$ and $${exp} \\equiv ${rMod} \\pmod{4}$, $i^{${exp}} = i^{${rMod}} = ${ans}$.` });
        } else {
          const reProd = a * c - b * d;
          q = makeCourseNum(ctx, { subtopic: 'Complex Multiplication', difficulty: 'intermediate', stem: `Compute $\\operatorname{Re}[(${a}+${b}i)(${c}${d >= 0 ? `+${d}` : `-${-d}`}i)]$ (integer only).`, correctAnswer: String(reProd), explanation: `Since $i^2=-1$, $\\operatorname{Re} = ac - bd = (${a})(${c}) - (${b})(${d}) = ${reProd}$.` });
        }
        break;
      }
      case 18: { // Matrices and Determinants
        const a = 1 + (k % 7);
        const b = 2 + (Math.floor(k / 2) % 6);
        const c = 1 + (Math.floor(k / 3) % 5);
        const d = 3 + (Math.floor(k / 4) % 7);
        if (m === 0) {
          const det = a * d - b * c;
          const { options, correctAnswer } = buildNumericOptions(det, [a * d + b * c, a * c - b * d, -det, det + 4], 0, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: '2×2 Determinant', difficulty: 'intermediate', stem: `Evaluate the determinant $\\det\\begin{pmatrix}${a} & ${b}\\\\${c} & ${d}\\end{pmatrix}$.`, options, correctAnswer, explanation: `$\\det = ad - bc = (${a})(${d}) - (${b})(${c}) = ${det}$.` });
        } else if (m === 1) {
          // 3x3 determinant
          const e = 2 + (k % 4);
          const f = 1 + ((k + 1) % 3);
          const g = 1 + (k % 3);
          const h = 2 + ((k + 2) % 4);
          const i = 1 + ((k + 3) % 5);
          const det3 = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
          q = makeCourseNum(ctx, { subtopic: '3×3 Determinant (Cofactor Expansion)', difficulty: 'expert', stem: `Evaluate $\\det\\begin{pmatrix}${a} & ${b} & ${c}\\\\${d} & ${e} & ${f}\\\\${g} & ${h} & ${i}\\end{pmatrix}$ (integer only).`, correctAnswer: String(det3), explanation: `Expanding along Row 1: $${a}(${e * i - f * h}) - ${b}(${d * i - f * g}) + ${c}(${d * h - e * g}) = ${det3}$.` });
        } else if (m === 2) {
          const val = (b * c) / a;
          const { options, correctAnswer } = buildNumericOptions(val, [(a * c) / b, b * c, -val, val + 1], 2, '', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Singular Matrix Condition', difficulty: 'advanced', stem: `Find the value of $x$ making matrix $M = \\begin{pmatrix}${a} & ${b}\\\\${c} & x\\end{pmatrix}$ **singular** (non-invertible).`, options, correctAnswer, explanation: `Setting $\\det(M)=${a}x-${b * c}=0 \\Rightarrow x = \\frac{${b * c}}{${a}} = ${fmt(val, 2)}$.` });
        } else if (m === 3) {
          const tr = a + d;
          const det = a * d - b * c;
          const ans = `$${fmtPolyQuad(-tr, det, '\\lambda')}$`;
          const opts = buildOptions(
            ans,
            [
              `$${fmtPolyQuad(tr, det, '\\lambda')}$`,
              `$${fmtPolyQuad(-det, tr, '\\lambda')}$`,
              `$${fmtPolyQuad(-tr, -det, '\\lambda')}$`,
              `$${fmtPolyQuad(-tr, det + 2, '\\lambda')}$`,
              `$${fmtPolyQuad(-(tr + 1), det, '\\lambda')}$`,
            ],
            ctx.rng,
            (n) => `$${fmtPolyQuad(-(tr + n), det + n, '\\lambda')}$`
          );
          q = makeCourseMcq(ctx, { subtopic: 'Characteristic Equation (Trace & Det)', difficulty: 'expert', stem: `Write the characteristic polynomial $\\det(A - \\lambda I)=0$ of $A = \\begin{pmatrix}${a} & ${b}\\\\${c} & ${d}\\end{pmatrix}$.`, options: opts, correctAnswer: ans, explanation: `For any $2\\times 2$ matrix, $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$ with $\\operatorname{tr}=${tr}$ and $\\det=${det}$.` });
        } else {
          const kSc = 2 + (k % 3);
          const nDim = 2 + (k % 2);
          const detA = 2 + (k % 7);
          q = makeCourseNum(ctx, { subtopic: 'Determinant Scaling Property', difficulty: 'advanced', stem: `If $A$ is a $${nDim}\\times${nDim}$ matrix with $\\det(A)=${detA}$, compute $\\det(${kSc}A)$ (integer only).`, correctAnswer: String(Math.pow(kSc, nDim) * detA), explanation: `$\\det(cA) = c^n \\det(A) = ${kSc}^{${nDim}}\\times${detA} = ${Math.pow(kSc, nDim) * detA}$.` });
        }
        break;
      }
      default:
        q = makeCourseNum(ctx, { subtopic: 'General Algebra', difficulty: 'intermediate', stem: `Evaluate $${k + 1}^2$`, correctAnswer: String((k + 1) ** 2), explanation: 'Square identity.' });
    }

    addUniqueQ(ctx, out, q);
    k++;
  }
  return out;
}

function cValSafe(k: number): number {
  return 5 + (k % 13);
}

let cached: Question[] | null = null;
export function getMth101QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('mth-101', 'mth101', 20260201, TOPICS, buildTopic);
  return cached;
}
