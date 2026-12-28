import type { DeepTopicNote } from './mth101_part1';

export const MTH101_DEEP_PART3: Record<string, DeepTopicNote> = {
  'mth101-t11': {
    estimatedMinutes: 55,
    objectives: [
      'Perform polynomial long division and synthetic division accurately.',
      'Prove and apply the Remainder Theorem, Factor Theorem, and Rational Root Theorem to factor cubics and quartics.',
      'Solve multi-parameter remainder systems and factor cyclic symmetric polynomials.',
    ],
    fullNoteMarkdown: `## 1. Division Algorithm, Remainder & Factor Theorems
For any polynomial $P(x)$ and nonzero divisor $D(x)$, there exist unique polynomials $Q(x)$ (quotient) and $R(x)$ (remainder) such that:
$$P(x) = D(x)Q(x) + R(x), \\qquad \\deg R < \\deg D$$

- **Remainder Theorem:** Dividing $P(x)$ by $(ax - b)$ gives remainder $R = P\\!\\left(\\dfrac{b}{a}\\right)$.
- **Factor Theorem:** $(ax - b)$ is a factor of $P(x) \\iff P\\!\\left(\\dfrac{b}{a}\\right) = 0$.
- **Quadratic Remainder Trick:** When dividing $P(x)$ by $(x - \\alpha)(x - \\beta)$, the remainder is linear: **$R(x) = Ax + B$**! Substitute $x = \\alpha$ and $x = \\beta$ to solve for $A$ and $B$ without ever doing long division.
- **Rational Root Theorem:** Any rational root $p/q$ (lowest terms) of $a_n x^n + \\cdots + a_0 = 0$ ($a_i \\in \\mathbb{Z}$) satisfies **$p \\mid a_0$** and **$q \\mid a_n$**.

## 2. Cyclic Symmetric Polynomials
A polynomial $P(a, b, c)$ is **symmetric** if swapping any two variables leaves it unchanged, and **alternating** if swapping changes its sign (e.g., $P(a, a, c) = 0 \\implies (a - b)$ is a factor!). By symmetry, $(a - b)(b - c)(c - a)$ must divide it.

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Linear Remainder System for a Higher-Degree Polynomial
**Problem:** A polynomial $P(x)$ leaves remainder $5$ when divided by $(x - 1)$ and remainder $-3$ when divided by $(x + 3)$. Find the remainder when $P(x)$ is divided by $(x - 1)(x + 3)$.

**Solution:**
Since the divisor has degree $2$, the remainder has degree at most $1$: write $R(x) = Ax + B$.
$$P(x) = (x - 1)(x + 3)Q(x) + Ax + B$$
- Set $x = 1$: $P(1) = A + B = 5$.
- Set $x = -3$: $P(-3) = -3A + B = -3$.
Subtract the second from the first: $4A = 8 \\implies A = 2$. Then $B = 3$.
Therefore remainder: $\\mathbf{R(x) = 2x + 3}$.

### Worked Example 2 — Factoring a Quartic via Rational Root Theorem & Synthetic Division
**Problem:** Solve $2x^4 - 3x^3 - 7x^2 + 12x - 4 = 0$ completely.

**Solution:**
Possible rational roots $\\pm p/q$ where $p \\mid 4$ ($1, 2, 4$) and $q \\mid 2$ ($1, 2$): $\\pm 1, \\pm 2, \\pm 4, \\pm \\frac{1}{2}$.
- Test $x = 1$: $2 - 3 - 7 + 12 - 4 = 0$ ✓! So $(x - 1)$ is a factor.
- Synthetic division by $1$:
  Coefficients $2, -3, -7, 12, -4 \\xrightarrow{1} 2, -1, -8, 4, \\; |0$.
  Quotient: $Q_1(x) = 2x^3 - x^2 - 8x + 4$.
- Factor $Q_1(x)$ by **grouping**:
  $$x^2(2x - 1) - 4(2x - 1) = (2x - 1)(x^2 - 4) = (2x - 1)(x - 2)(x + 2)$$
Complete factorization: $(x - 1)(2x - 1)(x - 2)(x + 2) = 0$.
Roots: $\\mathbf{x = -2, \\; \\frac{1}{2}, \\; 1, \\; 2}$.

### Worked Example 3 — Symmetric Cyclic Factorization (Degree 3)
**Problem:** Factorize $E(a, b, c) = a^2(b - c) + b^2(c - a) + c^2(a - b)$.

**Solution:**
1. Set $a = b$: $b^2(b - c) + b^2(c - b) + c^2(0) = 0 \\implies (a - b)$ is a factor!
2. By cyclic symmetry, $(b - c)$ and $(c - a)$ are also factors.
3. Since $E$ is homogeneous of degree $3$ and $(a - b)(b - c)(c - a)$ also has degree $3$, write:
   $$E(a, b, c) = k(a - b)(b - c)(c - a)$$
4. Plug in $(a, b, c) = (0, 1, 2)$:
   - LHS: $0 + 1(2) + 4(-1) = -2$.
   - RHS: $k(-1)(-1)(2) = 2k$.
   So $k = -1$!
Therefore:
$$a^2(b - c) + b^2(c - a) + c^2(a - b) = \\mathbf{-(a - b)(b - c)(c - a)}$$

## 4. Common Mistakes & Exam Traps
1. **Missing zero placeholders** during long/synthetic division (e.g., $x^3 - 5x + 2$ has $0x^2$!).
2. **Wrong sign when substituting:** Remainder for $(x + 3)$ is $P(-3)$, NOT $P(3)$.

## 5. Self-Check Practice Exercises
1. **Find $a, b$ if $x^3 + ax^2 + bx - 6$ is divisible by $(x - 1)$ and $(x + 2)$.**
   - *Solution:* $1 + a + b - 6 = 0 \\implies a + b = 5$; $-8 + 4a - 2b - 6 = 0 \\implies 2a - b = 7$. Adding gives $3a = 12 \\implies \\mathbf{a = 4, b = 1}$.`,
    keyEquations: [
      { label: 'Division Algorithm', expression: 'P(x) = D(x)Q(x) + R(x), \\quad \\deg R < \\deg D' },
      { label: 'Remainder Theorem', expression: 'P(x) \\div (ax - b) \\implies R = P(b/a)' },
    ],
    examTips: [
      'Always insert **$0$** for any missing power of $x$ before synthetic or long division.',
      'For remainder upon division by a quadratic, ALWAYS assume $R(x) = Ax + B$ and plug in the two roots.',
    ],
  },

  'mth101-t12': {
    estimatedMinutes: 50,
    objectives: [
      'Distinguish proper from improper rational functions and perform long division first when required.',
      'Decompose denominators containing distinct linear, repeated linear, and irreducible quadratic factors.',
      'Combine Heaviside cover-up, coefficient matching, and strategic substitution efficiently.',
    ],
    fullNoteMarkdown: `## 1. Complete Partial Fractions Decomposition Rules
First check degrees: **if $\\deg N(x) \\ge \\deg D(x)$** (improper fraction), perform **polynomial long division first** so:
$$\\frac{N(x)}{D(x)} = Q(x) + \\frac{R(x)}{D(x)}, \\qquad \\deg R < \\deg D$$

| Factor in Denominator $D(x)$ | Required Partial Fraction Terms |
| :--- | :--- |
| Distinct linear $(ax + b)$ | $\\dfrac{A}{ax + b}$ |
| Repeated linear $(ax + b)^k$ | $\\dfrac{A_1}{ax+b} + \\dfrac{A_2}{(ax+b)^2} + \\cdots + \\dfrac{A_k}{(ax+b)^k}$ |
| Irreducible quadratic $(ax^2 + bx + c)$ | $\\dfrac{Ax + B}{ax^2 + bx + c}$ |
| Repeated irreducible quadratic $(ax^2+bx+c)^2$ | $\\dfrac{Ax + B}{ax^2+bx+c} + \\dfrac{Cx + D}{(ax^2+bx+c)^2}$ |

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Repeated Linear Factor + Distinct Factor
**Problem:** Resolve $\\dfrac{3x^2 - 8x + 1}{(x - 2)^2(x + 1)}$ into partial fractions.

**Solution:**
Set up:
$$\\frac{3x^2 - 8x + 1}{(x - 2)^2(x + 1)} \\equiv \\frac{A}{x - 2} + \\frac{B}{(x - 2)^2} + \\frac{C}{x + 1}$$
Clear denominators:
$$3x^2 - 8x + 1 \\equiv A(x - 2)(x + 1) + B(x + 1) + C(x - 2)^2$$
- Set $x = 2$: $12 - 16 + 1 = 3B \\implies -3 = 3B \\implies \\mathbf{B = -1}$.
- Set $x = -1$: $3 + 8 + 1 = 9C \\implies 12 = 9C \\implies \\mathbf{C = \\frac{4}{3}}$.
- Match $x^2$ coefficients: $3 = A + C \\implies A = 3 - \\frac{4}{3} = \\mathbf{\\frac{5}{3}}$.
Check at $x = 0$: LHS $= \\frac{1}{4}$. RHS $= \\frac{5/3}{-2} + \\frac{-1}{4} + \\frac{4/3}{1} = -\\frac{5}{6} - \\frac{1}{4} + \\frac{4}{3} = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$ ✓!
$$\\mathbf{\\frac{5}{3(x - 2)} - \\frac{1}{(x - 2)^2} + \\frac{4}{3(x + 1)}}$$

### Worked Example 2 — Irreducible Quadratic Factor
**Problem:** Resolve $\\dfrac{2x^2 + 3x + 7}{(x - 1)(x^2 + 4)}$.

**Solution:**
$$2x^2 + 3x + 7 \\equiv A(x^2 + 4) + (Bx + C)(x - 1)$$
- Set $x = 1$: $2 + 3 + 7 = 5A \\implies \\mathbf{A = \\frac{12}{5}}$.
- Match $x^2$ coeff: $2 = A + B \\implies B = 2 - \\frac{12}{5} = \\mathbf{-\\frac{2}{5}}$.
- Set $x = 0$: $7 = 4A - C \\implies C = \\frac{48}{5} - 7 = \\mathbf{\\frac{13}{5}}$.
$$\\mathbf{\\frac{12}{5(x - 1)} + \\frac{-2x + 13}{5(x^2 + 4)}}$$

### Worked Example 3 — Improper Rational Function
**Problem:** Resolve $\\dfrac{x^3 + 2x^2 - x + 1}{x^2 - 1}$.

**Solution:**
Long division gives:
$$x^3 + 2x^2 - x + 1 = (x + 2)(x^2 - 1) + 3$$
So the fraction splits into $(x + 2) + \\dfrac{3}{(x - 1)(x + 1)}$.
Cover-up on $\\dfrac{3}{(x-1)(x+1)}$ gives $A = \\frac{3}{2}$, $B = -\\frac{3}{2}$.
$$\\mathbf{x + 2 + \\frac{3}{2(x - 1)} - \\frac{3}{2(x + 1)}}$$

## 3. Common Mistakes & Exam Traps
1. **Skipping long division on improper fractions** ($\\deg N \\ge \\deg D$).
2. **Writing $\\dfrac{A}{x^2 + 4}$ instead of $\\dfrac{Ax + B}{x^2 + 4}$** for irreducible quadratics!

## 4. Self-Check Practice Exercises
1. **Decompose $\\dfrac{5x + 1}{(x - 1)(x + 2)}$.**
   - *Solution:* Cover-up: $x=1 \\implies A = 6/3 = 2$; $x=-2 \\implies B = -9/(-3) = 3$. Answer: $\\dfrac{2}{x-1} + \\dfrac{3}{x+2}$.`,
    keyEquations: [
      { label: 'Repeated Linear Template', expression: '\\frac{A}{x-a} + \\frac{B}{(x-a)^2}' },
      { label: 'Irreducible Quadratic Template', expression: '\\frac{Ax + B}{x^2 + px + q}' },
    ],
    examTips: [
      'Always test a quick value like $x = 0$ (not a pole!) to verify ALL coefficients before moving on.',
    ],
  },

  'mth101-t13': {
    estimatedMinutes: 50,
    objectives: [
      'Expand $(a + b)^n$ for positive integers and locate specific, middle, or independent-of-$x$ terms.',
      'Apply the generalized Binomial Series for negative or fractional $n$ and state exact validity intervals.',
      'Use binomial expansions for high-precision numerical approximations and series coefficient extraction.',
    ],
    fullNoteMarkdown: `## 1. Positive Integer Binomial Theorem
For $n \\in \\mathbb{N}$:
$$(a + b)^n = \\sum_{r=0}^{n} \\binom{n}{r} a^{n-r} b^r, \\qquad T_{r+1} = \\binom{n}{r} a^{n-r} b^r$$
- Number of terms $= n + 1$.
- Sum of all binomial coefficients: $\\sum_{r=0}^{n} \\binom{n}{r} = 2^n$.
- Middle term(s): if $n$ is **even**, unique middle term $T_{n/2 + 1}$; if $n$ is **odd**, two middle terms $T_{(n+1)/2}$ and $T_{(n+3)/2}$.

## 2. General Binomial Theorem (Negative / Fractional $n$)
For any real $n$ (not a positive integer), valid strictly when **$|u| < 1$**:
$$(1 + u)^n = 1 + nu + \\frac{n(n-1)}{2!}u^2 + \\frac{n(n-1)(n-2)}{3!}u^3 + \\cdots$$
To expand $(a + bx)^n$, **factor out $a$ FIRST**:
$$(a + bx)^n = a^n \\left(1 + \\frac{b}{a}x\\right)^n, \\qquad \\text{valid for } \\left|\\frac{b}{a}x\\right| < 1 \\iff |x| < \\left|\\frac{a}{b}\\right|$$

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Term Independent of $x$ (Constant Term)
**Problem:** Find the term independent of $x$ in $\\left(2x^2 - \\dfrac{1}{x}\\right)^9$.

**Solution:**
$$T_{r+1} = \\binom{9}{r}(2x^2)^{9-r}\\left(-x^{-1}\\right)^r = \\binom{9}{r} 2^{9-r}(-1)^r x^{18 - 3r}$$
Set exponent of $x$ to $0$: $18 - 3r = 0 \\implies r = 6$.
$$T_7 = \\binom{9}{6} 2^3 (-1)^6 = 84 \\times 8 \\times 1 = \\mathbf{672}$$

### Worked Example 2 — Generalized Expansion + Rational Approximation
**Problem:** Expand $(4 - x)^{-1/2}$ in ascending powers of $x$ up to $x^3$, state its validity range, and approximate $\\dfrac{1}{\\sqrt{3.9}}$.

**Solution:**
Factor out $4$:
$$(4 - x)^{-1/2} = 4^{-1/2}\\left(1 - \\frac{x}{4}\\right)^{-1/2} = \\frac{1}{2}\\left(1 + \\left(-\\frac{1}{2}\\right)\\left(-\\frac{x}{4}\\right) + \\frac{(-1/2)(-3/2)}{2!}\\left(-\\frac{x}{4}\\right)^2 + \\frac{(-1/2)(-3/2)(-5/2)}{3!}\\left(-\\frac{x}{4}\\right)^3 + \\cdots\\right)$$
Simplify coefficients carefully:
- $x^0$: $\\frac{1}{2}$
- $x^1$: $\\frac{1}{2} \\cdot \\frac{x}{8} = \\frac{1}{16}x$
- $x^2$: $\\frac{1}{2} \\cdot \\frac{3}{8} \\cdot \\frac{x^2}{16} = \\frac{3}{256}x^2$
- $x^3$: $\\frac{1}{2} \\cdot \\frac{5}{16} \\cdot \\frac{x^3}{64} = \\frac{5}{2048}x^3$
Validity: $|x/4| < 1 \\iff \\mathbf{|x| < 4}$.
For $1/\\sqrt{3.9}$, put $x = 0.1$ (inside $|x| < 4$!):
$$\\frac{1}{\\sqrt{3.9}} \\approx 0.5 + 0.00625 + 0.0001172 + 0.0000024 = \\mathbf{0.50637}$$
Exact calculator value: $0.50636968\\dots$ (accurate to **6 decimal places**!).

### Worked Example 3 — Finding the Numerically Greatest Term
**Problem:** Find the coefficient of $x^3$ in $(1 + 2x)^4(1 - x)^6$.

**Solution:**
Expand both up to $x^3$:
- $(1 + 2x)^4 = 1 + 8x + 24x^2 + 32x^3 + \\cdots$
- $(1 - x)^6 = 1 - 6x + 15x^2 - 20x^3 + \\cdots$
Collect all pairs contributing to $x^3$:
$$1(-20) + 8(15) + 24(-6) + 32(1) = -20 + 120 - 144 + 32 = \\mathbf{-12}$$

## 4. Common Mistakes & Exam Traps
1. **Mixing up $r$ and term number:** The **7th term** is $T_7 = T_{6+1}$, so **$r = 6$**!
2. **Forgetting to include the minus sign** inside $(-x/4)^r$ when expanding $(1 - x/4)^n$.

## 5. Self-Check Practice Exercises
1. **Find the coefficient of $x^2$ in $(1 + 3x)^{-2}$.**
   - *Solution:* $\\dfrac{(-2)(-3)}{2!}(3x)^2 = 3 \\cdot 9x^2 = \\mathbf{27x^2}$. Validity: $|x| < 1/3$.`,
    keyEquations: [
      { label: 'General Term', expression: 'T_{r+1} = \\binom{n}{r}a^{n-r}b^r' },
      { label: 'Generalized Series', expression: '(1+u)^n = 1 + nu + \\frac{n(n-1)}{2!}u^2 + \\cdots \\quad (|u|<1)' },
    ],
    examTips: [
      'Always factor out the leading constant **$a$** as $a^n(1 + bx/a)^n$ before using the fractional/negative binomial formula.',
    ],
  },

  'mth101-t14': {
    estimatedMinutes: 50,
    objectives: [
      'Structure complete, rigorous 3-step proofs by the Principle of Mathematical Induction (PMI).',
      'Prove summation formulas, divisibility statements, inequalities, and matrix/derivative identities.',
      'Apply Strong Mathematical Induction for recurrence relations.',
    ],
    fullNoteMarkdown: `## 1. The Principle of Mathematical Induction (PMI)
To prove a proposition $P(n)$ holds for all integers $n \\ge n_0$:
1. **Base Case ($n = n_0$):** Directly show $P(n_0)$ is true (evaluate LHS and RHS *separately*).
2. **Inductive Hypothesis:** Assume $P(k)$ holds for some arbitrary integer $k \\ge n_0$.
3. **Inductive Step ($n = k + 1$):** Using the hypothesis $P(k)$, prove rigorously that $P(k + 1)$ holds.
4. **Conclusion:** State: *"By the Principle of Mathematical Induction, $P(n)$ is true for all integers $n \\ge n_0$."*

## 2. Standard Power-Sum Identities Worth Knowing
$$\\sum_{r=1}^n r = \\frac{n(n+1)}{2}, \\qquad \\sum_{r=1}^n r^2 = \\frac{n(n+1)(2n+1)}{6}, \\qquad \\sum_{r=1}^n r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$$

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Summation Proof
**Problem:** Prove by PMI that $\\sum_{r=1}^n r(r + 1) = \\dfrac{n(n+1)(n+2)}{3}$ for all $n \\in \\mathbb{N}$.

**Solution:**
- **Base Case ($n = 1$):** LHS $= 1(2) = 2$. RHS $= \\frac{1(2)(3)}{3} = 2$. Since LHS = RHS, $P(1)$ holds.
- **Inductive Hypothesis:** Assume for some $k \\ge 1$ that $\\sum_{r=1}^k r(r+1) = \\dfrac{k(k+1)(k+2)}{3}$.
- **Inductive Step ($n = k + 1$):**
  $$\\begin{aligned}
  \\sum_{r=1}^{k+1} r(r+1) &= \\underbrace{\\sum_{r=1}^k r(r+1)}_{\\text{use } P(k)} + (k+1)(k+2) \\\\
  &= \\frac{k(k+1)(k+2)}{3} + \\frac{3(k+1)(k+2)}{3} \\\\
  &= \\frac{(k+1)(k+2)(k+3)}{3}
  \\end{aligned}$$
  Which matches the formula with $n$ replaced by $k+1$! By PMI, true for all $n \\in \\mathbb{N}$. $\\square$

### Worked Example 2 — Divisibility Proof
**Problem:** Prove that $7^n - 2^n$ is divisible by $5$ for all integers $n \\ge 1$.

**Solution:**
- **Base Case ($n = 1$):** $7^1 - 2^1 = 5$, clearly divisible by $5$.
- **Inductive Hypothesis:** Assume $7^k - 2^k = 5m$ for some integer $m \\implies 7^k = 5m + 2^k$.
- **Inductive Step ($n = k + 1$):**
  $$7^{k+1} - 2^{k+1} = 7(7^k) - 2(2^k) = 7(5m + 2^k) - 2(2^k) = 35m + 5(2^k) = 5(7m + 2^k)$$
  Since $7m + 2^k \\in \\mathbb{Z}$, $5 \\mid (7^{k+1} - 2^{k+1})$. By PMI, true for all $n \\ge 1$. $\\square$

### Worked Example 3 — Inequality Proof (Base Case $n_0 = 4$)
**Problem:** Prove $n! > 2^n$ for all integers $n \\ge 4$.

**Solution:**
- **Base Case ($n = 4$):** $4! = 24 > 16 = 2^4$. True!
- **Inductive Hypothesis:** Assume $k! > 2^k$ for some $k \\ge 4$.
- **Inductive Step ($n = k + 1$):**
  $$(k + 1)! = (k + 1)k! > (k + 1)2^k > 2 \\cdot 2^k = 2^{k+1} \\qquad (\\text{since } k + 1 \\ge 5 > 2)$$
  By PMI, $n! > 2^n$ for all integers $n \\ge 4$. $\\square$

## 4. Common Mistakes & Exam Traps
1. **Using $n = 1$ when the base case is $n = 4$:** Always check the domain of $n$!
2. **Writing "Assume true for all $n$"** — circular logic! Assume for **one arbitrary integer $k$**.

## 5. Self-Check Practice Exercises
1. **Prove $n^3 + 2n$ is divisible by $3$ for all $n \\ge 1$.**
   - *Solution:* $n=1 \\implies 3$. Step: $(k+1)^3+2(k+1) = (k^3+2k) + 3(k^2+k+1)$, sum of two multiples of $3$. $\\square$`,
    keyEquations: [
      { label: 'Sum of Squares', expression: '\\sum_{r=1}^n r^2 = \\frac{n(n+1)(2n+1)}{6}' },
      { label: 'Sum of Cubes', expression: '\\sum_{r=1}^n r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2' },
    ],
    examTips: [
      'Always factor out common terms like $(k+1)(k+2)$ immediately in summation proofs instead of expanding into messy cubics!',
    ],
  },

  'mth101-t15': {
    estimatedMinutes: 50,
    objectives: [
      'Apply the fundamental counting principles (addition and multiplication rules).',
      'Solve permutation problems with repetitions, circular seating, and "together / never together" restrictions.',
      'Solve combination problems including committee selections, "at least / at most" cases, and geometric counts.',
    ],
    fullNoteMarkdown: `## 1. Fundamental Counting Principles & Formulas
- **Multiplication Principle (AND):** If task 1 has $m$ ways and task 2 has $n$ ways, both together have $m \\times n$ ways.
- **Addition Principle (OR — mutually exclusive):** $m + n$ ways.

| Scenario | Formula | Key Cue |
| :--- | :--- | :--- |
| **Ordered $r$ from $n$ distinct** | $^nP_r = \\dfrac{n!}{(n-r)!}$ | Passwords, positions, rankings |
| **Unordered $r$ from $n$ distinct** | $^nC_r = \\binom{n}{r} = \\dfrac{n!}{r!(n-r)!}$ | Committees, teams, hands of cards |
| **With identical repeats** | $\\dfrac{n!}{p!\\,q!\\,r!}$ | Letters of MISSISSIPPI |
| **Circular arrangements** | $(n - 1)!$ (free flip/bracelet: $\\frac{(n-1)!}{2}$) | Round table seating |
| **At least 1 restriction** | $\\text{Total} - \\text{None}$ | Often 5× faster than direct counting |

**Pascal’s Identity:** $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$ and symmetry $\\binom{n}{r} = \\binom{n}{n-r}$.

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Word Arrangements ("Together" vs "Never Together")
**Problem:** How many distinct arrangements can be made from the letters of **MATHEMATICS** such that: (a) unrestricted, (b) all vowels stay together, (c) no two vowels are adjacent?

**Solution:**
Count letters ($11$ total): **M**(2), **A**(2), **T**(2), **H**(1), **E**(1), **I**(1), **C**(1), **S**(1).
- Vowels ($4$): A, A, E, I. Consonants ($7$): M, M, T, T, H, C, S.
- **(a) Unrestricted:**
  $$\\frac{11!}{2!\\,2!\\,2!} = \\frac{39{,}916{,}800}{8} = \\mathbf{4{,}989{,}600}$$
- **(b) All vowels together:** Treat [AAEI] as $1$ super-letter + $7$ consonants = $8$ items (with 2 M’s, 2 T’s). Internal arrangements of [AAEI] $= \\frac{4!}{2!} = 12$.
  $$\\frac{8!}{2!\\,2!} \\times \\frac{4!}{2!} = 10{,}080 \\times 12 = \\mathbf{120{,}960}$$
- **(c) Gap Method (no two vowels adjacent):** Place $7$ consonants first in $\\frac{7!}{2!2!} = 1{,}260$ ways, creating **$8$ gaps** (\`_C_C_C_C_C_C_C_\`). Choose $4$ gaps for vowels and arrange them (2 A’s identical):
  $$1{,}260 \\times \\binom{8}{4} \\times \\frac{4!}{2!} = 1{,}260 \\times 70 \\times 12 = \\mathbf{1{,}058{,}400}$$

### Worked Example 2 — Committee Selection with Conditional Exclusion
**Problem:** A $5$-member committee is chosen from $6$ men and $5$ women. Find the number of ways if: (a) at least $3$ women must serve, (b) two particular men refuse to serve together.

**Solution:**
- **(a) Disjoint cases:**
  - $3$W, $2$M: $\\binom{5}{3}\\binom{6}{2} = 10 \\times 15 = 150$.
  - $4$W, $1$M: $\\binom{5}{4}\\binom{6}{1} = 5 \\times 6 = 30$.
  - $5$W, $0$M: $\\binom{5}{5}\\binom{6}{0} = 1$.
  Total $= 150 + 30 + 1 = \\mathbf{181}$.
- **(b) Complement method:**
  - Unrestricted committees $= \\binom{11}{5} = 462$.
  - Forbidden (BOTH men included; pick remaining $3$ from $9$) $= \\binom{9}{3} = 84$.
  Allowed $= 462 - 84 = \\mathbf{378}$.

### Worked Example 3 — Circular Seating with Restriction
**Problem:** In how many ways can $5$ boys and $4$ girls sit around a circular table if no two girls sit together?

**Solution:**
Seat the $5$ boys around the circle first: $(5 - 1)! = 24$ ways. This creates **$5$ gaps** between boys. Place the $4$ distinct girls into $4$ of those $5$ gaps: $^5P_4 = 120$ ways.
Total $= 24 \\times 120 = \\mathbf{2{,}880}$.

## 3. Common Mistakes & Exam Traps
1. **Using \`Total - Together\` for "no two adjacent":** That only works for **2** objects! For 3 or more objects, you MUST use the **Gap Method**.
2. **Multiplying overlapping cases:** Remember disjoint cases are **added**, independent sequential choices are **multiplied**.

## 4. Self-Check Practice Exercises
1. **How many diagonals does a regular 12-sided polygon have?**
   - *Solution:* $\\binom{12}{2} - 12 = 66 - 12 = \\mathbf{54}$.`,
    keyEquations: [
      { label: 'Permutations & Combinations', expression: '^nP_r = \\frac{n!}{(n-r)!}, \\quad ^nC_r = \\frac{n!}{r!(n-r)!}' },
      { label: 'Multiset Permutations', expression: '\\frac{n!}{p!\\,q!\\,r!}' },
    ],
    examTips: [
      'For **3+ items never together**, ALWAYS place the other items first and drop restricted items into the **gaps**!',
    ],
  },
};
