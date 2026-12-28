export const MTH101_DERIVATIONS_B: Record<string, string> = {
  'mth101-t11': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Remainder & Factor Theorems Work (Deep Conceptual Explanation)
Polynomial long division mirrors integer division: when you divide a polynomial $P(x)$ by a non-zero divisor $D(x)$, you always get a unique quotient $Q(x)$ and remainder $R(x)$ with $\\deg(R) < \\deg(D)$:
$$P(x) = D(x)Q(x) + R(x)$$
Whenever $D(x)$ is linear, $\\deg(D) = 1$, so the remainder **must be a constant** ($\\deg(R) = 0$ or $R \\equiv 0$). That single fact replaces pages of long division with one quick substitution.

- **Key edge cases & traps**:
  - For divisor $(ax + b)$, plug in $x = -\\frac{b}{a}$ (the root of the divisor), **not** $+b$ or $-b$.
  - When dividing by a quadratic $(x - r_1)(x - r_2)$, the remainder is **linear** ($R(x) = Ax + B$), not a constant!
  - By the Rational Root Theorem, every rational root $p/q$ of $a_n x^n + \\cdots + a_0 = 0$ (integer coefficients) has $p \\mid a_0$ and $q \\mid a_n$.

### 2. First-Principles Derivations

#### A. Remainder Theorem
Write the division identity for $D(x) = ax - b$ ($a \\neq 0$):
$$P(x) = (ax - b)Q(x) + R$$
Because $\\deg(R) < 1$, $R$ is independent of $x$. Substitute $x = \\frac{b}{a}$:
$$P\\!\\left(\\frac{b}{a}\\right) = \\underbrace{\\left(a\\cdot\\frac{b}{a} - b\\right)}_{=\\,0} Q\\!\\left(\\frac{b}{a}\\right) + R = R$$
Hence $R = P\\!\\left(\\frac{b}{a}\\right)$. In particular, for $(x - c)$, $R = P(c)$.

#### B. Factor Theorem
From the Remainder Theorem, $(x - c)$ divides $P(x)$ evenly (no remainder) $\\iff R = 0 \\iff P(c) = 0$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Factorise completely $P(x) = 2x^3 - 3x^2 - 8x + 12$, and find the remainder when $P(x)$ is divided by $(x^2 - 1)$.

**Step 1 — List rational root candidates**:
Factors of constant term $12$: $\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12$.
Factors of leading coefficient $2$: $\\pm 1, \\pm 2$.

**Step 2 — Test simple candidates using the Factor Theorem**:
- $P(1) = 2 - 3 - 8 + 12 = 3 \\neq 0$
- $P(-1) = -2 - 3 + 8 + 12 = 15 \\neq 0$
- $P(2) = 2(8) - 3(4) - 8(2) + 12 = 16 - 12 - 16 + 12 = 0$ ✓
Thus $(x - 2)$ is a factor!

**Step 3 — Divide $P(x)$ by $(x - 2)$ using synthetic division**:
Root $c = 2$, coefficients $[2, -3, -8, 12]$:
- Bring down $2$.
- Multiply $2 \\times 2 = 4$; add $-3 + 4 = 1$.
- Multiply $2 \\times 1 = 2$; add $-8 + 2 = -6$.
- Multiply $2 \\times (-6) = -12$; add $12 + (-12) = 0$ (remainder $0$ ✓).
Quotient: $Q(x) = 2x^2 + x - 6$.

**Step 4 — Factor the quadratic quotient**:
Find two numbers with product $2(-6) = -12$ and sum $+1$: $+4$ and $-3$.
$$2x^2 + 4x - 3x - 6 = 2x(x + 2) - 3(x + 2) = (2x - 3)(x + 2)$$
Full factorisation:
$$P(x) = (x - 2)(x + 2)(2x - 3)$$

**Step 5 — Find remainder upon division by $(x^2 - 1) = (x - 1)(x + 1)$**:
Set $P(x) = (x - 1)(x + 1)Q_2(x) + (Ax + B)$.
- At $x = 1$: $A + B = P(1) = 3 \\quad (1)$
- At $x = -1$: $-A + B = P(-1) = 15 \\quad (2)$
Add $(1) + (2)$: $2B = 18 \\implies B = 9$.
Substitute into $(1)$: $A + 9 = 3 \\implies A = -6$.
Remainder: **$R(x) = -6x + 9$**.

**Sanity check**: Expand $(x - 2)(x + 2)(2x - 3) = (x^2 - 4)(2x - 3) = 2x^3 - 3x^2 - 8x + 12$ ✓

**Common Mistake**: Using remainder $R = P(1)$ for a quadratic divisor instead of the linear form $Ax + B$.
`,

  'mth101-t12': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Partial Fraction Decomposition Works (Deep Conceptual Explanation)
Partial fractions reverse the process of adding rational fractions. It is indispensable in MTH 103 integration, Laplace transforms, and inverse Z-transforms because integrating $\\frac{A}{x-r}$ gives a simple logarithm $A\\ln|x-r|$.

**Mandatory Pre-check**: The rational function $\\frac{P(x)}{Q(x)}$ MUST be **proper** ($\\deg(P) < \\deg(Q)$). If $\\deg(P) \\ge \\deg(Q)$, perform polynomial long division *first* to write $\\frac{P}{Q} = \\text{Polynomial} + \\frac{R}{Q}$, then decompose $\\frac{R}{Q}$.

| Factor in Denominator $Q(x)$ | Partial Fraction Terms |
| :--- | :--- |
| Distinct linear $(ax + b)$ | $\\dfrac{A}{ax + b}$ |
| Repeated linear $(ax + b)^k$ | $\\dfrac{A_1}{ax+b} + \\dfrac{A_2}{(ax+b)^2} + \\cdots + \\dfrac{A_k}{(ax+b)^k}$ |
| Irreducible quadratic $(ax^2 + bx + c)$ | $\\dfrac{Ax + B}{ax^2 + bx + c}$ |
| Repeated quadratic $(ax^2 + bx + c)^2$ | $\\dfrac{Ax+B}{ax^2+bx+c} + \\dfrac{Cx+D}{(ax^2+bx+c)^2}$ |

### 2. First-Principles Justification (Why Degree Counting Works)
Suppose $\\deg(Q) = n$ and $\\deg(P) \\le n - 1$. Counting unknown constants in the table above:
- Each linear factor of multiplicity $k$ contributes $k$ unknowns.
- Each irreducible quadratic factor of multiplicity $k$ contributes $2k$ unknowns.
- Total unknowns always equals $\\deg(Q) = n$ — matching the $n$ coefficients of a general degree-$(n-1)$ numerator $P(x) = p_{n-1}x^{n-1} + \\cdots + p_0$. That guarantees a **unique** solution!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Resolve into partial fractions:
$$\\frac{5x^2 + 3x - 2}{x^3 + 2x^2}$$

**Step 1 — Check properness & factor the denominator**:
$\\deg(\\text{num}) = 2 < \\deg(\\text{den}) = 3$ (proper ✓).
Factor denominator: $x^3 + 2x^2 = x^2(x + 2)$ (repeated linear factor $x^2$ and distinct linear factor $x + 2$).

**Step 2 — Set up the correct template**:
$$\\frac{5x^2 + 3x - 2}{x^2(x + 2)} \\equiv \\frac{A}{x} + \\frac{B}{x^2} + \\frac{C}{x + 2}$$

**Step 3 — Multiply through by $x^2(x + 2)$ to clear denominators**:
$$5x^2 + 3x - 2 \\equiv Ax(x + 2) + B(x + 2) + Cx^2$$

**Step 4 — Cover-up / strategic substitutions for $B$ and $C$**:
- Set $x = 0$: $5(0) + 3(0) - 2 = 0 + B(2) + 0 \\implies -2 = 2B \\implies B = -1$.
- Set $x = -2$: $5(4) + 3(-2) - 2 = 0 + 0 + C(4) \\implies 20 - 6 - 2 = 4C \\implies 12 = 4C \\implies C = 3$.

**Step 5 — Compare coefficients of $x^2$ to find $A$**:
- LHS coefficient of $x^2$: $5$.
- RHS coefficient of $x^2$: $A + C$.
$$5 = A + 3 \\implies A = 2$$

**Step 6 — Write the final decomposition & sanity check at $x = 1$**:
$$\\frac{5x^2 + 3x - 2}{x^2(x + 2)} = \\frac{2}{x} - \\frac{1}{x^2} + \\frac{3}{x + 2}$$
Check at $x = 1$:
- LHS $= \\frac{5 + 3 - 2}{1 + 2} = \\frac{6}{3} = 2$.
- RHS $= \\frac{2}{1} - \\frac{1}{1} + \\frac{3}{3} = 2 - 1 + 1 = 2$ ✓

**Common Mistake**: Writing $\\frac{A}{x^2} + \\frac{B}{x+2}$ and omitting the $\\frac{A}{x}$ term for the repeated factor $x^2$.
`,

  'mth101-t13': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Binomial Theorem Works (Deep Conceptual Explanation)
When you expand $(a + b)^n = \\underbrace{(a+b)(a+b)\\cdots(a+b)}_{n \\text{ factors}}$, every resulting term picks either $a$ or $b$ from each of the $n$ parentheses. To obtain the term $a^{n-r}b^r$, you must pick $b$ from exactly $r$ of the $n$ parentheses (and $a$ from the remaining $n - r$). The number of ways to choose which $r$ parentheses donate a $b$ is precisely $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$!

For **non-positive or fractional** indices $n$ (e.g. $(1 + x)^{-2}$ or $\\sqrt{1 + x}$), the series is **infinite** and converges **only when $|x| < 1$** (for $(a + bx)^n$, rewrite as $a^n(1 + \\frac{b}{a}x)^n$ so validity is $|\\frac{b}{a}x| < 1 \\iff |x| < |\\frac{a}{b}|$).

### 2. First-Principles Derivations

#### A. Proof of the General Binomial Theorem (by Induction for $n \\in \\mathbb{N}$)
**Claim**: $(a + b)^n = \\sum_{r=0}^{n} \\binom{n}{r} a^{n-r} b^r$.
- **Base case ($n = 1$)**: LHS $= a + b$; RHS $= \\binom{1}{0}a^1 b^0 + \\binom{1}{1}a^0 b^1 = a + b$ ✓
- **Inductive step**: Assume true for $n = k$. Multiply both sides by $(a + b)$:
  $$(a+b)^{k+1} = \\sum_{r=0}^{k}\\binom{k}{r}a^{k+1-r}b^r + \\sum_{r=0}^{k}\\binom{k}{r}a^{k-r}b^{r+1}$$
  Re-index the second sum with $s = r + 1$ ($s = 1 \\ldots k+1$), combine matching powers $a^{k+1-r}b^r$, and apply **Pascal's Identity**:
  $$\\binom{k}{r} + \\binom{k}{r-1} = \\frac{k!}{r!(k-r)!} + \\frac{k!}{(r-1)!(k+1-r)!} = \\frac{k!(k+1-r + r)}{r!(k+1-r)!} = \\binom{k+1}{r}$$
  This yields $\\sum_{r=0}^{k+1}\\binom{k+1}{r}a^{k+1-r}b^r$. $\\blacksquare$

#### B. Generalised Binomial Series for Any Real $n$
$$(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\cdots \\qquad (|x| < 1)$$
(Derived from the Maclaurin expansion using $f^{(r)}(0) = n(n-1)\\cdots(n-r+1)$.)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) Find the term independent of $x$ in $\\left(2x^2 - \\frac{1}{x}\\right)^9$.
(b) Expand $(1 - 2x)^{-1/2}$ up to the $x^3$ term and state its validity range.

#### Part (a)
**Step 1 — Write the general $(r+1)$-th term**:
$$T_{r+1} = \\binom{9}{r}(2x^2)^{9-r}\\left(-\\frac{1}{x}\\right)^r = \\binom{9}{r}2^{9-r}(-1)^r x^{2(9-r) - r} = \\binom{9}{r}2^{9-r}(-1)^r x^{18 - 3r}$$

**Step 2 — Set exponent of $x$ to $0$**:
$$18 - 3r = 0 \\implies 3r = 18 \\implies r = 6$$

**Step 3 — Substitute $r = 6$ and compute carefully**:
$$T_7 = \\binom{9}{6}2^{9-6}(-1)^6 = \\binom{9}{3}(2^3)(+1)$$
Compute $\\binom{9}{3} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 3 \\times 4 \\times 7 = 84$.
$$T_7 = 84 \\times 8 \\times 1 = 672$$

#### Part (b)
**Step 1 — Substitute $n = -\\frac{1}{2}$ and replace $x$ by $(-2x)$**:
$$(1 - 2x)^{-1/2} = 1 + \\left(-\\frac{1}{2}\\right)(-2x) + \\frac{(-1/2)(-3/2)}{2!}(-2x)^2 + \\frac{(-1/2)(-3/2)(-5/2)}{3!}(-2x)^3 + \\cdots$$

**Step 2 — Simplify each term sign-by-sign**:
- $x^0$: $1$
- $x^1$: $(-1/2)(-2x) = +x$
- $x^2$: $\\frac{3/4}{2}(4x^2) = \\frac{3}{8}(4x^2) = +\\frac{3}{2}x^2$
- $x^3$: $\\frac{-15/8}{6}(-8x^3) = \\frac{15 \\times 8}{48}x^3 = \\frac{120}{48}x^3 = +\\frac{5}{2}x^3$

Result: **$1 + x + \\frac{3}{2}x^2 + \\frac{5}{2}x^3 + \\cdots$**
Validity: $|-2x| < 1 \\implies |x| < \\frac{1}{2}$ (i.e. $-\\frac{1}{2} < x < \\frac{1}{2}$).

**Common Mistake**: Writing $(-2x)^2 = -4x^2$ or stating validity as $|x| < 1$ instead of $|-2x| < 1 \\implies |x| < \\frac{1}{2}$.
`,

  'mth101-t14': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Mathematical Induction Proves Infinitely Many Cases (Deep Conceptual Explanation)
Think of an infinite row of dominoes:
1. **Base Case**: Push domino $n = n_0$ down ($P(n_0)$ is true).
2. **Inductive Step**: Prove that *if* any domino $k$ falls, it **forces** domino $k + 1$ to fall ($P(k) \\implies P(k+1)$).

Together, those two finite steps knock down *every* domino from $n_0$ to $\\infty$. Note that assuming $P(k)$ is **not** circular reasoning: we are proving the *implication* $P(k) \\implies P(k+1)$, not asserting $P(k)$ blindly!

- **Key edge cases & traps**:
  - Forgetting to check the base case allows absurd "proofs" (like $n = n + 1$, where the inductive step works vacuously!).
  - Do not start the inductive step by writing the target equation $P(k+1)$ and working both sides inward; start cleanly from the **LHS of $P(k+1)$** and derive the **RHS of $P(k+1)$**.
  - For divisibility proofs, express $P(k)$ as an explicit integer multiple (e.g. $f(k) = 7m$ for some $m \\in \\mathbb{Z}$) so the conclusion is undeniable.

### 2. First-Principles Derivation of Sum Formulas via Induction

#### Sum of First $n$ Squares: $\\sum_{r=1}^{n} r^2 = \\frac{n(n+1)(2n+1)}{6}$
1. **Base case ($n = 1$)**: LHS $= 1^2 = 1$; RHS $= \\frac{1(2)(3)}{6} = 1$ ✓
2. **Inductive hypothesis**: Assume $\\sum_{r=1}^{k} r^2 = \\frac{k(k+1)(2k+1)}{6}$ for some $k \\ge 1$.
3. **Inductive step (show for $k+1$)**:
   $$\\sum_{r=1}^{k+1} r^2 = \\underbrace{\\sum_{r=1}^{k} r^2}_{\\text{use IH}} + (k+1)^2 = \\frac{k(k+1)(2k+1)}{6} + (k+1)^2$$
   Factor out $\\frac{k+1}{6}$ immediately (saves messy expansion!):
   $$= \\frac{k+1}{6}\\big[k(2k+1) + 6(k+1)\\big] = \\frac{k+1}{6}(2k^2 + k + 6k + 6) = \\frac{k+1}{6}(2k^2 + 7k + 6)$$
   Factor the quadratic $2k^2 + 7k + 6 = (k+2)(2k+3)$:
   $$= \\frac{(k+1)(k+2)(2(k+1)+1)}{6}$$
   This matches the target formula with $n = k+1$. $\\blacksquare$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Prove by mathematical induction that $3^{2n} - 1$ is divisible by $8$ for all integers $n \\ge 1$.

**Step 1 — State the proposition $P(n)$**:
$P(n)$: "$8 \\mid (3^{2n} - 1)$", i.e. there exists an integer $m$ such that $3^{2n} - 1 = 8m$.

**Step 2 — Base case ($n = 1$)**:
$$3^{2(1)} - 1 = 3^2 - 1 = 9 - 1 = 8 = 8(1)$$
Since $1 \\in \\mathbb{Z}$, $P(1)$ is true ✓

**Step 3 — Inductive hypothesis**:
Assume $P(k)$ holds for an arbitrary integer $k \\ge 1$:
$$3^{2k} - 1 = 8m \\implies 3^{2k} = 8m + 1 \\qquad (m \\in \\mathbb{Z})$$

**Step 4 — Inductive step (prove $P(k+1)$)**:
Start from the expression for $n = k + 1$:
$$3^{2(k+1)} - 1 = 3^{2k+2} - 1 = 3^2 \\cdot 3^{2k} - 1 = 9 \\cdot 3^{2k} - 1$$
Substitute $3^{2k} = 8m + 1$ from the inductive hypothesis:
$$= 9(8m + 1) - 1 = 72m + 9 - 1 = 72m + 8 = 8(9m + 1)$$
Since $m \\in \\mathbb{Z}$, $9m + 1 \\in \\mathbb{Z}$, so $3^{2(k+1)} - 1$ is divisible by $8$.

**Step 5 — Formal conclusion**:
Since $P(1)$ is true and $P(k) \\implies P(k+1)$ for all $k \\ge 1$, by the Principle of Mathematical Induction, $3^{2n} - 1$ is divisible by $8$ for all integers $n \\ge 1$. $\\blacksquare$

**Common Mistake**: Writing $3^{2(k+1)} = 3^{2k+1}$ (forgetting to multiply the $2$ inside the bracket $(k+1)$!).
`,

  'mth101-t15': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Permutations vs. Combinations (Deep Conceptual Explanation)
Ask one single question before writing a formula: **Does swapping the order of two chosen items create a different outcome?**
- **YES** (arrangements, PIN codes, President/VP roles, seating in a row) $\\implies$ **Permutation** ($^nP_r$).
- **NO** (committees, lottery tickets, handshakes, choosing exam questions) $\\implies$ **Combination** ($^nC_r = \\binom{n}{r}$).

### 2. First-Principles Derivations

#### A. Permutation Formula $^nP_r$
To fill $r$ distinct slots from $n$ distinct objects: slot 1 has $n$ choices, slot 2 has $n-1$ choices, ..., slot $r$ has $n - r + 1$ choices. By the multiplication principle:
$$^nP_r = n(n-1)(n-2)\\cdots(n-r+1)$$
Multiply numerator and denominator by $(n - r)!$ to write in closed factorial form:
$$^nP_r = \\frac{n(n-1)\\cdots(n-r+1)(n-r)!}{(n-r)!} = \\frac{n!}{(n-r)!}$$

#### B. Combination Formula $^nC_r$
Every unordered group of $r$ distinct objects can be arranged internally in $r!$ different orders. Therefore, counting ordered arrangements overcounts unordered groups by a factor of $r!$:
$$^nP_r = r! \\cdot {}^nC_r \\implies {}^nC_r = \\frac{{}^nP_r}{r!} = \\frac{n!}{r!(n-r)!}$$

#### C. Circular Permutations $(n-1)!$
In a line, rotating all $n$ people produces $n$ distinct rows. Around a plain circle (only relative positions matter), all $n$ cyclic rotations represent the **exact same** seating arrangement. So divide the linear count $n!$ by $n$:
$$\\frac{n!}{n} = (n - 1)!$$
For a **necklace/keychain** (which can also be flipped over), divide by another $2$: $\\frac{(n-1)!}{2}$ (for $n \\ge 3$).

#### D. Arrangements with Repeated Letters
Suppose $n$ objects contain $n_1$ identical of type 1, $n_2$ identical of type 2, ..., $n_k$ identical of type $k$. Permuting identical items within their own group changes nothing, dividing out $n_1!n_2!\\cdots n_k!$:
$$\\text{Distinct arrangements} = \\frac{n!}{n_1!\\,n_2!\\cdots n_k!}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) How many distinct arrangements can be made from the letters of **STATISTICS**?
(b) A committee of 5 is chosen from 6 men and 5 women. How many committees contain **at least 3 women**?

#### Part (a)
**Step 1 — Count total letters and duplicates**:
Total letters: $n = 10$.
- S: 3, T: 3, I: 2, A: 1, C: 1. Check sum: $3 + 3 + 2 + 1 + 1 = 10$ ✓

**Step 2 — Apply the repeated-object permutation formula**:
$$\\frac{10!}{3!\\,3!\\,2!\\,1!\\,1!} = \\frac{3{,}628{,}800}{6 \\times 6 \\times 2} = \\frac{3{,}628{,}800}{72} = 50{,}400$$

#### Part (b)
**Step 1 — Partition "at least 3 women" into disjoint cases**:
- Case 1 (3W, 2M): $\\binom{5}{3}\\binom{6}{2}$
- Case 2 (4W, 1M): $\\binom{5}{4}\\binom{6}{1}$
- Case 3 (5W, 0M): $\\binom{5}{5}\\binom{6}{0}$

**Step 2 — Compute each case**:
- $\\binom{5}{3} = 10$, $\\binom{6}{2} = 15 \\implies 10 \\times 15 = 150$.
- $\\binom{5}{4} = 5$, $\\binom{6}{1} = 6 \\implies 5 \\times 6 = 30$.
- $\\binom{5}{5} = 1$, $\\binom{6}{0} = 1 \\implies 1 \\times 1 = 1$.

**Step 3 — Add disjoint cases**:
$$150 + 30 + 1 = 181 \\text{ committees}$$

**Common Mistake**: Solving "at least 3 women" as $\\binom{5}{3} \\times \\binom{8}{2} = 280$ (pick 3 women first, then 2 from the remaining 8 people). That **overcounts** committees with 4 or 5 women multiple times!
`,

  'mth101-t16': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. AP vs. GP Intuition (Deep Conceptual Explanation)
- **Arithmetic Progression (AP)**: Grows by **constant addition** $d$ (linear growth). Every term is the arithmetic mean of its neighbours: $T_k = \\frac{T_{k-1} + T_{k+1}}{2}$.
- **Geometric Progression (GP)**: Grows by **constant multiplication** $r$ (exponential growth). Every term is the geometric mean (up to sign) of its neighbours: $T_k^2 = T_{k-1} T_{k+1}$.
- An infinite GP sum $S_\\infty$ exists **only if** $|r| < 1$, because then $r^n \\to 0$ as $n \\to \\infty$.

### 2. First-Principles Derivations

#### A. Sum of an AP (Gauss's Reversal Trick)
$$S_n = a + (a + d) + (a + 2d) + \\cdots + l$$
Write the exact same sum backwards:
$$S_n = l + (l - d) + (l - 2d) + \\cdots + a$$
Add the two equations column-by-column; every pair sums to $(a + l)$, and there are $n$ columns:
$$2S_n = n(a + l) \\implies S_n = \\frac{n}{2}(a + l)$$
Substitute $l = T_n = a + (n - 1)d$:
$$S_n = \\frac{n}{2}\\big[2a + (n - 1)d\\big]$$

#### B. Finite & Infinite Sum of a GP (Telescoping Trick)
$$S_n = a + ar + ar^2 + \\cdots + ar^{n-1} \\quad (1)$$
Multiply every term by $r$:
$$rS_n = ar + ar^2 + \\cdots + ar^{n-1} + ar^n \\quad (2)$$
Subtract $(2)$ from $(1)$ — every middle term cancels identically:
$$S_n - rS_n = a - ar^n \\implies S_n(1 - r) = a(1 - r^n) \\implies S_n = \\frac{a(1 - r^n)}{1 - r} \\quad (r \\neq 1)$$
(For $r = 1$, $S_n = na$.) When $|r| < 1$, $\\lim_{n \\to \\infty} r^n = 0$, yielding:
$$S_\\infty = \\frac{a}{1 - r}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) The 4th term of an AP is 13 and the 10th term is 31. Find the sum of the first 20 terms.
(b) A bouncing ball is dropped from 12 m and rebounds to $\\frac{2}{3}$ of its previous height on each bounce. Find the **total distance** travelled before coming to rest.

#### Part (a)
**Step 1 — Translate into equations**:
- $T_4 = a + 3d = 13 \\quad (1)$
- $T_{10} = a + 9d = 31 \\quad (2)$

**Step 2 — Subtract $(1)$ from $(2)$**:
$$6d = 18 \\implies d = 3$$
Substitute into $(1)$: $a + 3(3) = 13 \\implies a = 4$.

**Step 3 — Compute $S_{20}$**:
$$S_{20} = \\frac{20}{2}\\big[2(4) + (20 - 1)(3)\\big] = 10(8 + 57) = 10(65) = 650$$

#### Part (b)
**Step 1 — Visualise every drop and rebound carefully**:
- Initial drop: $12$ m (**one way** only!).
- 1st rebound up + 1st drop down: $8 + 8 = 16$ m.
- 2nd rebound up + 2nd drop down: $\\frac{16}{3} + \\frac{16}{3} = \\frac{32}{3}$ m.
Notice the **up-and-down pairs** form an infinite GP with $a = 16$ and $r = \\frac{2}{3}$ ($|r| < 1$ ✓).

**Step 2 — Compute total distance**:
$$D = 12 + S_\\infty = 12 + \\frac{16}{1 - 2/3} = 12 + \\frac{16}{1/3} = 12 + 48 = 60\\text{ m}$$

**Common Mistake**: Writing $D = \\frac{12}{1 - 2/3} = 36$ m (forgetting the ball travels both *up and down* on every bounce) or doubling the initial drop ($2 \\times 36 = 72$ m, counting an imaginary initial upward throw).
`,

  'mth101-t17': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Unit Circle Governs All Trigonometry (Deep Conceptual Explanation)
On the unit circle $x^2 + y^2 = 1$, a point at standard-position angle $\\theta$ has coordinates $(\\cos\\theta, \\sin\\theta)$. Immediately:
- Signs follow the quadrants (**ASTC**: All, Sin, Tan, Cos).
- The Pythagorean identity $\\cos^2\\theta + \\sin^2\\theta = 1$ is literally the circle equation!
- In **radians**, arc length is $s = r\\theta$ and sector area is $A = \\frac{1}{2}r^2\\theta$ with no extra conversion constants.

### 2. First-Principles Derivations

#### A. Derived Pythagorean Identities
Divide $\\sin^2\\theta + \\cos^2\\theta = 1$:
- By $\\cos^2\\theta$ (when $\\cos\\theta \\neq 0$): $\\tan^2\\theta + 1 = \\sec^2\\theta$.
- By $\\sin^2\\theta$ (when $\\sin\\theta \\neq 0$): $1 + \\cot^2\\theta = \\csc^2\\theta$.

#### B. Double-Angle & Half-Angle Identities (from Compound Angles)
Set $\\beta = \\alpha$ in $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$ and $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$:
- $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$
- $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$
  - Replace $\\sin^2\\alpha = 1 - \\cos^2\\alpha$: $\\cos 2\\alpha = 2\\cos^2\\alpha - 1 \\implies \\cos^2\\alpha = \\frac{1 + \\cos 2\\alpha}{2}$
  - Replace $\\cos^2\\alpha = 1 - \\sin^2\\alpha$: $\\cos 2\\alpha = 1 - 2\\sin^2\\alpha \\implies \\sin^2\\alpha = \\frac{1 - \\cos 2\\alpha}{2}$

#### C. R-Formula (Harmonic Addition): $a\\cos\\theta + b\\sin\\theta = R\\cos(\\theta - \\alpha)$
Expand RHS: $R\\cos\\alpha\\cos\\theta + R\\sin\\alpha\\sin\\theta$. Match coefficients with LHS:
$$R\\cos\\alpha = a, \\qquad R\\sin\\alpha = b$$
Square and add: $R^2(\\cos^2\\alpha + \\sin^2\\alpha) = a^2 + b^2 \\implies R = \\sqrt{a^2 + b^2}$, and $\\tan\\alpha = \\frac{b}{a}$ (quadrant set by signs of $a, b$).
Thus max value is $+R$ and min value is $-R$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Solve for $0^\\circ \\le \\theta \\le 360^\\circ$:
$$2\\cos^2\\theta - \\sin\\theta - 1 = 0$$

**Step 1 — Convert to a single trig function using $\\cos^2\\theta = 1 - \\sin^2\\theta$**:
$$2(1 - \\sin^2\\theta) - \\sin\\theta - 1 = 0$$
$$2 - 2\\sin^2\\theta - \\sin\\theta - 1 = 0 \\implies -2\\sin^2\\theta - \\sin\\theta + 1 = 0$$
Multiply through by $-1$:
$$2\\sin^2\\theta + \\sin\\theta - 1 = 0$$

**Step 2 — Factor the quadratic in $u = \\sin\\theta$**:
$$(2\\sin\\theta - 1)(\\sin\\theta + 1) = 0$$
So $\\sin\\theta = \\frac{1}{2}$ or $\\sin\\theta = -1$.

**Step 3 — Find ALL angles in $[0^\\circ, 360^\\circ]$**:
- For $\\sin\\theta = +\\frac{1}{2}$: acute reference angle is $30^\\circ$. Sine is positive in Q1 and Q2:
  $$\\theta = 30^\\circ \\quad \\text{or} \\quad 180^\\circ - 30^\\circ = 150^\\circ$$
- For $\\sin\\theta = -1$: occurs strictly at $\\theta = 270^\\circ$.

**Step 4 — Check $\\theta = 150^\\circ$ in the original equation**:
$\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$, $\\sin 150^\\circ = \\frac{1}{2}$.
$$2\\left(\\frac{3}{4}\\right) - \\frac{1}{2} - 1 = \\frac{3}{2} - \\frac{3}{2} = 0 \\;\\checkmark$$

**Final Answer**: $\\theta \\in \\{30^\\circ, 150^\\circ, 270^\\circ\\}$.

**Common Mistake**: Stopping after the principal calculator value $\\theta = 30^\\circ$ and omitting the Q2 angle $150^\\circ$.
`,

  'mth101-t18': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Complex Numbers Close Algebra (Deep Conceptual Explanation)
Defining $i$ by $i^2 = -1$ gives every polynomial equation of degree $n$ exactly $n$ roots (counted with multiplicity) — the **Fundamental Theorem of Algebra**.

Geometrically (Argand diagram), $z = x + iy$ is the vector $(x, y)$:
- **Modulus**: $r = |z| = \\sqrt{x^2 + y^2}$ (distance from origin).
- **Argument**: $\\theta = \\arg(z)$ (counter-clockwise angle from positive real axis; adjust by $\\pm\\pi$ when $x < 0$!).
- Multiplying by $z_2 = r_2 e^{i\\theta_2}$ **scales** by $r_2$ and **rotates** counter-clockwise by $\\theta_2$.

### 2. First-Principles Derivations

#### A. Why Division Uses the Complex Conjugate
Let $z = a + bi$ and $\\bar{z} = a - bi$. Then:
$$z\\bar{z} = (a + bi)(a - bi) = a^2 - abi + abi - b^2 i^2 = a^2 + b^2 \\in \\mathbb{R}_{\\ge 0}$$
Multiplying numerator and denominator of $\\frac{w}{z}$ by $\\bar{z}$ makes the denominator strictly real and positive, separating real and imaginary parts cleanly.

#### B. De Moivre's Theorem: $[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)$
First derive multiplication of polar forms using compound angle formulas:
$$(\\cos\\alpha + i\\sin\\alpha)(\\cos\\beta + i\\sin\\beta) = (\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta) + i(\\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta)$$
$$= \\cos(\\alpha + \\beta) + i\\sin(\\alpha + \\beta)$$
Notice that multiplying adds angles! By induction on $n \\in \\mathbb{N}$, multiplying $z$ by itself $n$ times multiplies the modulus to $r^n$ and adds $\\theta$ to itself $n$ times, giving $n\\theta$.

#### C. All $n$ Complex $n$-th Roots of $z = r(\\cos\\theta + i\\sin\\theta)$
Because $\\cos$ and $\\sin$ are $2\\pi$-periodic, $z = r\\big[\\cos(\\theta + 2k\\pi) + i\\sin(\\theta + 2k\\pi)\\big]$. Applying De Moivre with exponent $1/n$:
$$w_k = r^{1/n}\\left[\\cos\\!\\left(\\frac{\\theta + 2k\\pi}{n}\\right) + i\\sin\\!\\left(\\frac{\\theta + 2k\\pi}{n}\\right)\\right], \\qquad k = 0, 1, \\ldots, n - 1$$
These $n$ roots lie evenly spaced on a circle of radius $r^{1/n}$ (forming a regular $n$-gon).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) Express $z = -1 + i\\sqrt{3}$ in polar form.
(b) Use De Moivre's Theorem to compute $z^6$ in exact rectangular form.

**Step 1 — Compute modulus $r$**:
$$r = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2$$

**Step 2 — Determine the *exact quadrant* argument $\\theta$**:
Real part $x = -1 < 0$ and imaginary part $y = +\\sqrt{3} > 0 \\implies$ **Quadrant II**.
Reference angle: $\\alpha = \\arctan\\!\\left(\\frac{\\sqrt{3}}{1}\\right) = \\frac{\\pi}{3}$ ($60^\\circ$).
In Quadrant II:
$$\\theta = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3} \\quad (120^\\circ)$$
Polar form: $z = 2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)$.

**Step 3 — Apply De Moivre's Theorem for $n = 6$**:
$$z^6 = 2^6\\left[\\cos\\!\\left(6 \\cdot \\frac{2\\pi}{3}\\right) + i\\sin\\!\\left(6 \\cdot \\frac{2\\pi}{3}\\right)\\right] = 64(\\cos 4\\pi + i\\sin 4\\pi)$$

**Step 4 — Evaluate exact trig values**:
Since $4\\pi = 2(2\\pi)$ is coterminal with $0$: $\\cos 4\\pi = 1$, $\\sin 4\\pi = 0$.
$$z^6 = 64(1 + 0i) = 64$$

**Sanity check**: $z^2 = (-1 + i\\sqrt{3})^2 = 1 - 2i\\sqrt{3} - 3 = -2 - 2i\\sqrt{3}$. Cube: $z^6 = (-2)^3(1 + i\\sqrt{3})^3 = (-8)(1 + 3i\\sqrt{3} - 9 - 3i\\sqrt{3}) = (-8)(-8) = +64$ ✓

**Common Mistake**: Using $\\arctan(-\\sqrt{3}) = -\\frac{\\pi}{3}$ directly from a calculator, which places the point in **Quadrant IV** instead of **Quadrant II**!
`,

  'mth101-t19': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Determinants & Inverses Control Linear Systems (Deep Conceptual Explanation)
A matrix $A$ encodes a linear transformation; its determinant $\\det(A)$ measures the signed **area/volume scaling factor**:
- If $\\det(A) \\neq 0$, the transformation collapses nothing $\\implies$ invertible (**non-singular**) $\\implies$ $AX = B$ has the unique solution $X = A^{-1}B$.
- If $\\det(A) = 0$, the transformation squashes space flat $\\implies$ **singular** (no inverse exists).

Matrix multiplication is **non-commutative** ($AB \\neq BA$ in general), and $(AB)^{-1} = B^{-1}A^{-1}$ (reverse order!).

### 2. First-Principles Derivations

#### A. Derivation of the $2\\times 2$ Inverse Formula
Let $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ and seek $A^{-1} = \\begin{pmatrix} p & q \\\\ r & s \\end{pmatrix}$ with $AA^{-1} = I$:
$$\\begin{pmatrix} ap + br & aq + bs \\\\ cp + dr & cq + ds \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$$
Solve the first column ($ap + br = 1$, $cp + dr = 0$). From the second, $r = -\\frac{c}{d}p$. Substitute:
$$p\\left(a - \\frac{bc}{d}\\right) = 1 \\implies p = \\frac{d}{ad - bc}, \\qquad r = \\frac{-c}{ad - bc}$$
By symmetry for the second column: $q = \\frac{-b}{ad - bc}$ and $s = \\frac{a}{ad - bc}$. Hence:
$$A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} \\qquad (ad - bc \\neq 0)$$

#### B. Cofactor Expansion & Adjugate for $3\\times 3$ Matrices
Every entry $a_{ij}$ has **minor** $M_{ij}$ (determinant after deleting row $i$ and column $j$) and **cofactor** $C_{ij} = (-1)^{i+j} M_{ij}$ (checkerboard sign pattern $+,-,+;\\; -,+,-;\\; +,-,+$).
$$\\det(A) = \\sum_{j=1}^{3} a_{1j} C_{1j}, \\qquad A^{-1} = \\frac{1}{\\det(A)}\\,\\text{adj}(A) = \\frac{1}{\\det(A)} C^T$$
Note the **transpose**! Forgetting to transpose the cofactor matrix is the single most common exam error.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Find the inverse of $A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 3 & 2 \\\\ 1 & 0 & 0 \\end{pmatrix}$ and solve $AX = \\begin{pmatrix} 4 \\\\ 5 \\\\ 1 \\end{pmatrix}$.

**Step 1 — Compute $\\det(A)$ along row 3 (two zeros = fastest & least error-prone!)**:
Signs for row 3: $(+, -, +)$.
$$\\det(A) = 1\\cdot\\begin{vmatrix} 1 & 1 \\\\ 3 & 2 \\end{vmatrix} - 0 + 0 = (1)(2) - (1)(3) = 2 - 3 = -1$$
Since $\\det(A) = -1 \\neq 0$, $A^{-1}$ exists!

**Step 2 — Compute all 9 cofactors $C_{ij} = (-1)^{i+j}M_{ij}$**:
- $C_{11} = +\\begin{vmatrix} 3 & 2 \\\\ 0 & 0 \\end{vmatrix} = 0$, $\\;C_{12} = -\\begin{vmatrix} 1 & 2 \\\\ 1 & 0 \\end{vmatrix} = -(-2) = 2$, $\\;C_{13} = +\\begin{vmatrix} 1 & 3 \\\\ 1 & 0 \\end{vmatrix} = -3$
- $C_{21} = -\\begin{vmatrix} 1 & 1 \\\\ 0 & 0 \\end{vmatrix} = 0$, $\\;C_{22} = +\\begin{vmatrix} 2 & 1 \\\\ 1 & 0 \\end{vmatrix} = -1$, $\\;C_{23} = -\\begin{vmatrix} 2 & 1 \\\\ 1 & 0 \\end{vmatrix} = -(-1) = 1$
- $C_{31} = +\\begin{vmatrix} 1 & 1 \\\\ 3 & 2 \\end{vmatrix} = -1$, $\\;C_{32} = -\\begin{vmatrix} 2 & 1 \\\\ 1 & 2 \\end{vmatrix} = -(3) = -3$, $\\;C_{33} = +\\begin{vmatrix} 2 & 1 \\\\ 1 & 3 \\end{vmatrix} = 5$

**Step 3 — Transpose the cofactor matrix to get $\\text{adj}(A)$, then divide by $\\det(A) = -1$**:
$$C = \\begin{pmatrix} 0 & 2 & -3 \\\\ 0 & -1 & 1 \\\\ -1 & -3 & 5 \\end{pmatrix} \\implies \\text{adj}(A) = C^T = \\begin{pmatrix} 0 & 0 & -1 \\\\ 2 & -1 & -3 \\\\ -3 & 1 & 5 \\end{pmatrix}$$
$$A^{-1} = \\frac{1}{-1}C^T = \\begin{pmatrix} 0 & 0 & 1 \\\\ -2 & 1 & 3 \\\\ 3 & -1 & -5 \\end{pmatrix}$$

**Step 4 — Multiply $A^{-1}B$ to solve $AX = B$**:
$$X = \\begin{pmatrix} 0 & 0 & 1 \\\\ -2 & 1 & 3 \\\\ 3 & -1 & -5 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 5 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 0 + 0 + 1 \\\\ -8 + 5 + 3 \\\\ 12 - 5 - 5 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}$$

**Step 5 — Sanity check ($AX$ must equal $B$)**:
- Row 1: $2(1) + 1(0) + 1(2) = 4$ ✓
- Row 2: $1(1) + 3(0) + 2(2) = 5$ ✓
- Row 3: $1(1) + 0(0) + 0(2) = 1$ ✓

**Common Mistake**: Forgetting to transpose $C$ into $C^T$ or forgetting the alternating minus signs on $C_{12}, C_{21}, C_{23}, C_{32}$.
`,
};
