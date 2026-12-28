import type { CourseCurriculum, TopicSlideRef } from './types';

const pdf = (name: string, label: string, summary: string): TopicSlideRef => ({
  filePath: `/uploads/MTH101/${name}`,
  label,
  kind: 'pdf',
  sourceFolder: 'MTH101',
  summary,
});

export const MTH101_CURRICULUM: CourseCurriculum = {
  courseId: 'mth-101',
  courseCode: 'MTH 101',
  title: 'Mathematics I',
  provisionalNote: 'Provisional OAU 100-level outline (19 topics). All 41 uploaded MTH 101 PDFs mapped cleanly into their exact topics, with complete notes filling every gap.',
  topics: [
    {
      id: 'mth101-t01',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 1,
      title: 'Set Theory',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Set Theory 1–4 PDFs + De Morgan & inclusion-exclusion summary.',
      estimatedMinutes: 30,
      slideRefs: [
        pdf('Set Theory 1.pdf', 'Set Theory 1', 'Sets, subsets, power sets, and notation.'),
        pdf('Set Theory 2.pdf', 'Set Theory 2', 'Set operations and laws of algebra of sets.'),
        pdf('Set Theory 3 (Venn Diagram).pdf', 'Set Theory 3: Venn Diagrams', 'Venn diagrams and cardinality word problems.'),
        pdf('Set Theory 4 (Cartesian Products).pdf', 'Set Theory 4: Cartesian Products', 'Ordered pairs, Cartesian products, and relations.'),
      ],
      objectives: ['Evaluate set operations, De Morgan’s laws, power sets, and 3-set Venn problems.'],
      fullNoteMarkdown: `## 1. Key Set Laws & Cardinality
- **Power Set:** $n(\\mathcal{P}(A)) = 2^{n(A)}$; proper subsets $= 2^{n(A)} - 1$.
- **De Morgan’s Laws:** $(A \\cup B)' = A' \\cap B'$, $(A \\cap B)' = A' \\cup B'$.
- **Inclusion–Exclusion:**
  $$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$
  $$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A\\cap B) - n(A\\cap C) - n(B\\cap C) + n(A\\cap B\\cap C)$$`,
      keyEquations: [{ label: 'De Morgan’s Law', expression: "(A \\cup B)' = A' \\cap B'" }],
      examTips: ['Fill 3-circle Venn diagrams from the **center intersection $n(A\\cap B\\cap C)$ outward**!'],
    },
    {
      id: 'mth101-t02',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 2,
      title: 'Real Number System',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Operations with Real Numbers & L1–L2 PDFs.',
      estimatedMinutes: 25,
      slideRefs: [
        pdf('Operations with Real Numbers.pdf', 'Operations with Real Numbers', 'Properties of real numbers, axioms, and arithmetic.'),
        pdf('MTH_101_L1-2_+10T_M3_2023.pdf', 'MTH 101 Lectures 1–2', 'Introductory foundations of real numbers and algebra.'),
      ],
      objectives: ['Classify $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.', 'Apply field and order axioms plus absolute value rules.'],
      fullNoteMarkdown: `## 1. Number Hierarchy & Absolute Value
$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}, \\qquad \\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{Q}'$$
- **Absolute Value:** $|x| < a \\iff -a < x < a$; $|x| > a \\iff x < -a \\text{ or } x > a$ ($a>0$).
- **Triangle Inequality:** $|a + b| \\le |a| + |b|$.`,
      keyEquations: [{ label: 'Triangle Inequality', expression: '|a + b| \\le |a| + |b|' }],
      examTips: ['Irrational numbers ($\\sqrt{2}, \\pi, e$) have **non-terminating, non-repeating** decimals.'],
    },
    {
      id: 'mth101-t03',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 3,
      title: 'Algebraic Expressions',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to MTH 101 Lecture Notes-1 & L3 PDFs.',
      estimatedMinutes: 20,
      slideRefs: [
        pdf('MTH 101 Lect. Notes-1.pdf', 'MTH 101 Lecture Notes 1', 'Core algebraic expressions and manipulations.'),
        pdf('MTH_101_L3_M3_2023.pdf', 'MTH 101 Lecture 3', 'Algebraic identities and simplification.'),
      ],
      objectives: ['Factorize difference of squares, cubes, and grouping expressions effortlessly.'],
      fullNoteMarkdown: `## 1. Essential Algebraic Identities
| Identity | Expansion / Factorization |
| :--- | :--- |
| Difference of squares | $a^2 - b^2 = (a - b)(a + b)$ |
| Sum / difference of cubes | $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$ |
| Perfect square | $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ |
| Perfect cube | $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ |`,
      keyEquations: [{ label: 'Sum/Diff of Cubes', expression: 'a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)' }],
      examTips: ['Watch the middle sign of $a^3 \\pm b^3$: **SOAP** (*Same, Opposite, Always Positive*).'],
    },
    {
      id: 'mth101-t04',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 4,
      title: 'Indices and Logarithms',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Indices and Logarithms.pdf.',
      estimatedMinutes: 25,
      slideRefs: [pdf('Indices and Logarithms.pdf', 'Indices and Logarithms', 'Laws of exponents, logarithms, change of base, and equations.')],
      objectives: ['Apply all laws of indices and logarithms including change of base.'],
      fullNoteMarkdown: `## 1. Key Laws
- **Indices:** $a^m a^n = a^{m+n}$, $a^m/a^n = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^{-n} = 1/a^n$, $a^{m/n} = \\sqrt[n]{a^m}$.
- **Logarithms:** $\\log_a(xy) = \\log_a x + \\log_a y$, $\\log_a(x/y) = \\log_a x - \\log_a y$, $\\log_a(x^k) = k\\log_a x$.
- **Change of Base:** $\\log_a b = \\dfrac{\\log_c b}{\\log_c a} = \\dfrac{1}{\\log_b a}$.`,
      keyEquations: [{ label: 'Change of Base', expression: '\\log_a b = \\frac{\\ln b}{\\ln a}' }],
      examTips: ['Always verify final logarithmic equation roots satisfy **arguments $> 0$** (reject extraneous negatives)!'],
    },
    {
      id: 'mth101-t05',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 5,
      title: 'Surds',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Surds.pdf.',
      estimatedMinutes: 20,
      slideRefs: [pdf('Surds.pdf', 'Surds', 'Simplifying surds, rationalizing denominators, and square roots of surds.')],
      objectives: ['Rationalize binomial surd denominators and find $\\sqrt{a \\pm 2\\sqrt{b}}$.'],
      fullNoteMarkdown: `## 1. Rationalizing Denominators
Multiply top and bottom by the **conjugate**:
$$\\frac{1}{a + b\\sqrt{c}} = \\frac{a - b\\sqrt{c}}{a^2 - b^2 c}$$
- **Nested Surd Trick:** If $p + q = a$ and $pq = b$, then $\\sqrt{a \\pm 2\\sqrt{b}} = \\sqrt{p} \\pm \\sqrt{q}$ ($p \\ge q$).`,
      keyEquations: [{ label: 'Conjugate Rationalization', expression: '(a + \\sqrt{b})(a - \\sqrt{b}) = a^2 - b' }],
      examTips: ['Always ensure the positive square root ($\\sqrt{p} - \\sqrt{q}$ with $p > q$)!'],
    },
    {
      id: 'mth101-t06',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 6,
      title: 'Algebraic Equations',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Equations PDFs (1, 2, 3) covering one-variable, irrational & two-variable equations.',
      estimatedMinutes: 25,
      slideRefs: [
        pdf('1 - Polynomial Equations in One Variable.pdf', '1: Polynomial Equations in One Variable', 'Linear & higher-degree equations.'),
        pdf('2 - Polynomial and Irrational Eqns in one variable.pdf', '2: Irrational Equations', 'Solving radical equations and checking extraneous roots.'),
        pdf('3 - Equations in two variables.pdf', '3: Equations in Two Variables', 'Simultaneous linear and non-linear systems.'),
      ],
      objectives: ['Solve irrational (radical) and simultaneous linear/quadratic equations accurately.'],
      fullNoteMarkdown: `## 1. Irrational Equation Safeguard
Squaring both sides may introduce **extraneous roots** — ALWAYS substitute candidate solutions back into the **original** equation!`,
      keyEquations: [],
      examTips: ['Never skip substituting radical-equation roots back into the original problem.'],
    },
    {
      id: 'mth101-t07',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 7,
      title: 'Inequalities',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Inequality 1 & 2 PDFs.',
      estimatedMinutes: 25,
      slideRefs: [
        pdf('Inequality 1.pdf', 'Inequality 1', 'Linear, quadratic, and modulus inequalities.'),
        pdf('Inequality 2.pdf', 'Inequality 2', 'Rational inequalities and sign-chart method.'),
      ],
      objectives: ['Solve quadratic, rational, and absolute-value inequalities using sign charts.'],
      fullNoteMarkdown: `## 1. Golden Inequality Rules
- Multiplying or dividing by a **negative** number **reverses** the inequality sign!
- For rational $\\dfrac{P(x)}{Q(x)} \\ge 0$: **never cross-multiply** by a variable expression $Q(x)$ whose sign can change! Use **critical points + sign table** (and exclude zeros of $Q(x)$).`,
      keyEquations: [],
      examTips: ['Multiply $\\frac{P(x)}{Q(x)} \\ge 0$ by $Q(x)^2 > 0$ — or better yet, build a clean **sign chart**!'],
    },
    {
      id: 'mth101-t08',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 8,
      title: 'Functions and Relations',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Set Theory 5 (Functions 1) & Set Theory 6 (Functions 2) PDFs.',
      estimatedMinutes: 30,
      slideRefs: [
        pdf('Set Theory 5 (Functions 1).pdf', 'Set Theory 5: Functions 1', 'Domain, codomain, range, injective, surjective & bijective functions.'),
        pdf('Set Theory 6 (Functions 2).pdf', 'Set Theory 6: Functions 2', 'Composite functions and inverse functions.'),
      ],
      objectives: ['Distinguish injective (1-1), surjective (onto), and bijective functions.', 'Compute $(f \\circ g)(x)$ and $f^{-1}(x)$.'],
      fullNoteMarkdown: `## 1. Function Classifications
- **Injective (One-to-One):** $f(x_1) = f(x_2) \\implies x_1 = x_2$ (passes horizontal line test).
- **Surjective (Onto):** $\\text{Range}(f) = \\text{Codomain}$.
- **Bijective:** both injective and surjective $\\iff$ **inverse $f^{-1}$ exists**!
- **Inverse of Composition:** $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.`,
      keyEquations: [{ label: 'Inverse Composition', expression: '(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}' }],
      examTips: ['Domain restrictions: denominator $\\ne 0$, even root $\\ge 0$, logarithm argument $> 0$.'],
    },
    {
      id: 'mth101-t09',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 9,
      title: 'Coordinate Geometry',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated MTH 101 PDF — complete note provided (see also MTH 103 Topics 1–6).',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Apply distance, midpoint, gradient, parallel/perpendicular, and line equations.'],
      fullNoteMarkdown: `## 1. Core Formulas for $A(x_1, y_1)$ and $B(x_2, y_2)$
$$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}, \\quad M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right), \\quad m = \\frac{y_2-y_1}{x_2-x_1}$$
- Parallel: $m_1 = m_2$; Perpendicular: $m_1 m_2 = -1$.`,
      keyEquations: [{ label: 'Perpendicular Line Distance', expression: 'd = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}' }],
      examTips: ['For vertical lines ($x = k$), slope $m$ is **undefined** — perpendicular is horizontal ($y = c$).'],
    },
    {
      id: 'mth101-t10',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 10,
      title: 'Quadratic Equations',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 3 Quadratic Equations PDFs.',
      estimatedMinutes: 25,
      slideRefs: [
        pdf('Quadratic Equations 1.pdf', 'Quadratic Equations 1', 'Factoring, completing the square, and quadratic formula.'),
        pdf('Quadratic Equations 2.pdf', 'Quadratic Equations 2', 'Discriminant analysis and nature of roots.'),
        pdf('Quadratic Equations 3.pdf', 'Quadratic Equations 3', 'Sum/product of roots (Vieta’s relations) and symmetric functions.'),
      ],
      objectives: ['Apply discriminant $\\Delta = b^2 - 4ac$ and symmetric root identities.'],
      fullNoteMarkdown: `## 1. Vieta’s Relations for $ax^2 + bx + c = 0$
$$\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}, \\qquad \\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta$$`,
      keyEquations: [{ label: 'Quadratic Formula', expression: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' }],
      examTips: ['Forming a quadratic from new roots $p, q$: $x^2 - (p+q)x + pq = 0$.'],
    },
    {
      id: 'mth101-t11',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 11,
      title: 'Polynomials',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 5 Polynomial / Remainder & Factor Theorem PDFs!',
      estimatedMinutes: 30,
      slideRefs: [
        pdf('MTH 101 Polynomials vol.i.pdf', 'Polynomials Vol. I', 'Polynomial operations and long/synthetic division.'),
        pdf('MTH 101 Polynomials vol.II.pdf', 'Polynomials Vol. II', 'Roots, multiplicities, and graphing.'),
        pdf('MTH 101 Polynomials vol.III.pdf', 'Polynomials Vol. III', 'Advanced polynomial applications.'),
        pdf('4 - Reminder and Factor Theorem.pdf', '4: Remainder & Factor Theorem', 'Remainder and factor theorems.'),
        pdf('5 - Factor Theorem for Symmetric Equations.pdf', '5: Factor Theorem for Symmetric Equations', 'Symmetric polynomial factorizations.'),
      ],
      objectives: ['Apply Remainder Theorem, Factor Theorem, and synthetic division efficiently.'],
      fullNoteMarkdown: `## 1. Remainder & Factor Theorems
- When polynomial $P(x)$ is divided by $(ax - b)$, remainder is **$P(b/a)$**.
- $(ax - b)$ is a **factor** of $P(x)$ $\\iff P(b/a) = 0$.`,
      keyEquations: [{ label: 'Division Algorithm', expression: 'P(x) = (x-c)Q(x) + P(c)' }],
      examTips: ['Use the **Rational Root Theorem** ($\\pm p/q$) to pick fast test roots for cubics!'],
    },
    {
      id: 'mth101-t12',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 12,
      title: 'Partial Fractions',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Partial Fractions.pdf.',
      estimatedMinutes: 25,
      slideRefs: [pdf('Partial Fractions.pdf', 'Partial Fractions', 'Decomposition rules for proper and improper rational functions.')],
      objectives: ['Decompose distinct linear, repeated linear, and irreducible quadratic denominators.'],
      fullNoteMarkdown: `## 1. Standard Decomposition Templates (Proper Fraction: $\\deg N < \\deg D$)
- Distinct linear: $\\dfrac{A}{x-a} + \\dfrac{B}{x-b}$.
- Repeated linear: $\\dfrac{A}{x-a} + \\dfrac{B}{(x-a)^2}$.
- Irreducible quadratic: $\\dfrac{Ax + B}{x^2 + px + q}$.
- **Improper ($\deg N \\ge \\deg D$):** perform **polynomial long division FIRST**!`,
      keyEquations: [],
      examTips: ['Use the **Heaviside cover-up method** to read coefficients for distinct linear factors in seconds!'],
    },
    {
      id: 'mth101-t13',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 13,
      title: 'Binomial Theorem',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Binomial Theorem.pdf.',
      estimatedMinutes: 25,
      slideRefs: [pdf('Binomial Theorem.pdf', 'Binomial Theorem', 'Positive integer, negative, and fractional binomial expansions.')],
      objectives: ['Compute specific terms, constant terms, and approximations using the Binomial Theorem.'],
      fullNoteMarkdown: `## 1. Positive Integer & General Expansions
$$(a + b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r, \\qquad T_{r+1} = \\binom{n}{r} a^{n-r} b^r$$
- **General ($n$ negative/fractional, $|x| < 1$):** $(1 + x)^n = 1 + nx + \\dfrac{n(n-1)}{2!}x^2 + \\cdots$`,
      keyEquations: [{ label: 'General Term', expression: 'T_{r+1} = \\binom{n}{r} a^{n-r} b^r' }],
      examTips: ['Remember $T_{r+1}$ uses **$r$**, so the **5th term** corresponds to **$r = 4$**, not $5$!'],
    },
    {
      id: 'mth101-t14',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 14,
      title: 'Mathematical Induction',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Mathematical Induction.pdf.',
      estimatedMinutes: 25,
      slideRefs: [pdf('Mathematical Induction.pdf', 'Mathematical Induction', 'Proofs of summation identities, divisibility, and inequalities by induction.')],
      objectives: ['Write complete, rigorous 3-step mathematical induction proofs.'],
      fullNoteMarkdown: `## 1. The Three Mandatory Steps
1. **Base Case ($n = n_0$, usually $1$):** verify LHS = RHS directly.
2. **Inductive Hypothesis:** *assume* the statement $P(k)$ holds for some integer $k \\ge n_0$.
3. **Inductive Step ($n = k+1$):** prove $P(k+1)$ using $P(k)$, then conclude *"By PMI, true for all integers $n \\ge n_0$."*`,
      keyEquations: [{ label: 'Sum of First $n$ Integers', expression: '\\sum_{r=1}^n r = \\frac{n(n+1)}{2}' }],
      examTips: ['Never omit the **explicit inductive hypothesis substitution** and final concluding sentence!'],
    },
    {
      id: 'mth101-t15',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 15,
      title: 'Permutations and Combinations',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to 5.-PERMUTATION-AND-COMBINATION-THEORY.pdf.',
      estimatedMinutes: 25,
      slideRefs: [pdf('5.-PERMUTATION-AND-COMBINATION-THEORY.pdf', 'Permutation & Combination Theory', 'Factorials, arrangements, selections, circular permutations, and constraints.')],
      objectives: ['Distinguish ordered permutations ($^nP_r$) from unordered combinations ($^nC_r$).'],
      fullNoteMarkdown: `## 1. Core Counting Formulas
$$^nP_r = \\frac{n!}{(n-r)!}, \\qquad ^nC_r = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$
- Repeated items: $\\dfrac{n!}{p!q!r!}$; Circular arrangements: $(n - 1)!$.`,
      keyEquations: [{ label: 'Relation', expression: '^nP_r = r!\\cdot {}^nC_r' }],
      examTips: ['**Order matters** (password, ranking, line) → **Permutation**; **Order doesn’t matter** (committee, hand of cards) → **Combination**.'],
    },
    {
      id: 'mth101-t16',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 16,
      title: 'Sequences and Series',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 4 uploaded Sequences and Series PDFs (1, 2, 3, 5).',
      estimatedMinutes: 30,
      slideRefs: [
        pdf('Sequences and Series 1.pdf', 'Sequences and Series 1', 'Arithmetic progressions (AP).'),
        pdf('Sequences and Series 2.pdf', 'Sequences and Series 2', 'Geometric progressions (GP) and sum to infinity.'),
        pdf('Sequences and Series 3.pdf', 'Sequences and Series 3', 'Sigma notation and special series.'),
        pdf('Sequences and Series 5.pdf', 'Sequences and Series 5', 'Convergence and advanced series problems.'),
      ],
      objectives: ['Solve AP, GP, sum-to-infinity, and compound-interest/growth series problems.'],
      fullNoteMarkdown: `## 1. AP & GP Reference
- **AP:** $T_n = a + (n-1)d$, $S_n = \\frac{n}{2}[2a + (n-1)d]$.
- **GP:** $T_n = ar^{n-1}$, $S_n = \\frac{a(1-r^n)}{1-r}$, $S_\\infty = \\frac{a}{1-r}$ ($|r|<1$).`,
      keyEquations: [{ label: 'Infinite GP Sum', expression: 'S_\\infty = \\frac{a}{1-r}\\quad (|r|<1)' }],
      examTips: ['Check $|r| < 1$ before ever applying $S_\\infty = a/(1-r)$!'],
    },
    {
      id: 'mth101-t17',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 17,
      title: 'Trigonometry',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No dedicated MTH 101 trig PDF — complete deep identities & equation-solving note.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Apply Pythagorean, compound-angle, double-angle, and sum-to-product identities.'],
      fullNoteMarkdown: `## 1. Essential Trigonometric Identities
- $\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$.
- **Compound:** $\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$; $\\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$.
- **Double Angle:** $\\sin 2A = 2\\sin A\\cos A$; $\\cos 2A = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A$.`,
      keyEquations: [{ label: 'Cosine Double Angle', expression: '\\cos 2A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A' }],
      examTips: ['Use **CAST** quadrants to capture ALL solutions inside $0^\\circ \\le \\theta \\le 360^\\circ$!'],
    },
    {
      id: 'mth101-t18',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 18,
      title: 'Complex Numbers',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 4 uploaded Complex Numbers PDFs!',
      estimatedMinutes: 30,
      slideRefs: [
        pdf('Complex Numbers 1.pdf', 'Complex Numbers 1', 'Imaginary unit i, arithmetic, and Argand diagram.'),
        pdf('Complex Numbers 2_Conjugate.pdf', 'Complex Numbers 2: Conjugates', 'Conjugate properties, division, and modulus.'),
        pdf('Complex Numbers 3.pdf', 'Complex Numbers 3', 'Polar/Euler form and De Moivre’s Theorem.'),
        pdf('Exercises on Complex Numbers.pdf', 'Exercises on Complex Numbers', 'Practice exercises and worked problems.'),
      ],
      objectives: ['Convert between rectangular ($a+bi$), polar, and Euler ($re^{i\\theta}$) forms.', 'Apply De Moivre’s Theorem to find powers and $n$-th roots.'],
      fullNoteMarkdown: `## 1. Forms & De Moivre’s Theorem
$$z = a + bi = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}, \\qquad r = \\sqrt{a^2+b^2}, \\qquad z^n = r^n(\\cos n\\theta + i\\sin n\\theta)$$`,
      keyEquations: [{ label: 'De Moivre’s Theorem', expression: '[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)' }],
      examTips: ['Check the **Argand quadrant** of $(a, b)$ so principal argument $\\arg(z) \\in (-\\pi, \\pi]$ has the right sign!'],
    },
    {
      id: 'mth101-t19',
      courseId: 'mth-101',
      courseCode: 'MTH 101',
      orderIndex: 19,
      title: 'Matrices and Determinants',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 4 uploaded Matrix/Determinant/Linear System PDFs!',
      estimatedMinutes: 35,
      slideRefs: [
        pdf('Matrices.pdf', 'Matrices', 'Matrix algebra, transpose, adjoint, and inverses.'),
        pdf('Determinants.pdf', 'Determinants', '2×2 and 3×3 determinants, minors, cofactors, and properties.'),
        pdf('System of Linear Equations (matrices).pdf', 'System of Linear Equations', 'Cramer’s rule, inverse method, and Gaussian elimination.'),
        pdf('Linear Dependence of a vectors (matrices).pdf', 'Linear Dependence (Matrices)', 'Testing linear independence using determinants/rank.'),
      ],
      objectives: ['Compute 2×2 and 3×3 determinants, inverses, and solve linear systems via Cramer’s rule.'],
      fullNoteMarkdown: `## 1. Inverse & Cramer’s Rule
$$A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A) \\quad (\\det A \\ne 0), \\qquad x_i = \\frac{\\det(A_i)}{\\det(A)}$$`,
      keyEquations: [{ label: '2×2 Inverse', expression: 'A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d & -b\\\\-c & a\\end{pmatrix}' }],
      examTips: ['Remember to **transpose** the cofactor matrix to get $\\operatorname{adj}(A) = C^T$!'],
    },
  ],
};
