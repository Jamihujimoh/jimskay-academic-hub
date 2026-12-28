import type { DeepTopicNote } from './mth101_part1';

export const MTH101_DEEP_PART2: Record<string, DeepTopicNote> = {
  'mth101-t06': {
    estimatedMinutes: 50,
    objectives: [
      'Solve single-variable polynomial, fractional, and radical (irrational) equations while rigorously filtering extraneous roots.',
      'Solve simultaneous linear–quadratic and symmetric non-linear systems in two variables.',
      'Solve equations reducible to quadratics using strategic substitutions ($u = x + 1/x$, $u = \\sqrt{\\cdot}$).',
    ],
    fullNoteMarkdown: `## 1. Classification of Algebraic Equations
An equation states equality between two algebraic expressions. Solutions (roots) must belong to the **domain** of *every* term in the original equation.

| Equation Type | Canonical Form | Primary Method | Extraneous Risk? |
| :--- | :--- | :--- | :---: |
| **Linear** | $ax + b = 0$ ($a \\ne 0$) | Isolate $x$ | None |
| **Quadratic** | $ax^2 + bx + c = 0$ | Factor / complete square / formula | None |
| **Fractional / Rational** | $\\dfrac{P(x)}{Q(x)} = \\dfrac{R(x)}{S(x)}$ | Multiply by LCD; check $Q(x), S(x) \\ne 0$ | **High** |
| **Irrational (Radical)** | $\\sqrt{f(x)} = g(x)$ | Isolate radical, square, check $\\text{RHS} \\ge 0$ | **Very High** |
| **Reciprocal / Palindromic** | $ax^4+bx^3+cx^2+bx+a=0$ | Divide by $x^2$, let $u = x + 1/x$ | Check $x \\ne 0$ |

### Why Squaring Introduces Extraneous Roots
Squaring is **not reversible**: $A = B \\implies A^2 = B^2$, **but** $A^2 = B^2 \\implies A = B \\text{ or } A = -B$. Therefore, any root of the squared equation might actually solve $\\sqrt{f(x)} = -g(x)$ instead of $\\sqrt{f(x)} = g(x)$. **Mandatory check:** substitute every candidate into the *original* equation.

## 2. Two-Variable Simultaneous Systems
1. **Linear–Linear ($2\\times 2$):** Elimination, substitution, or Cramer’s Rule. Check for parallel (no solution) or coincident (infinite solutions) lines.
2. **Linear–Non-Linear:** Express one variable linearly (e.g., $y = mx + c$) and substitute into the quadratic/circle equation. Expect up to **2 ordered pairs $(x, y)$**.
3. **Symmetric Systems:** When equations involve $x + y$ and $xy$, set $s = x + y$, $p = xy$, solve for $(s, p)$, then form the auxiliary quadratic **$t^2 - st + p = 0$** whose roots are $x$ and $y$!

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Double-Radical (Nested Irrational) Equation
**Problem:** Solve $\\sqrt{2x + 3} - \\sqrt{x - 2} = 2$ over $\\mathbb{R}$.

**Solution:**
1. **Domain:** $2x + 3 \\ge 0$ and $x - 2 \\ge 0 \\implies \\mathbf{x \\ge 2}$.
2. **Isolate one radical** (keeps squaring simpler):
   $$\\sqrt{2x + 3} = 2 + \\sqrt{x - 2}$$
3. **Square both sides** (both sides are $\\ge 0$):
   $$2x + 3 = 4 + 4\\sqrt{x - 2} + (x - 2)$$
   $$x + 1 = 4\\sqrt{x - 2}$$
4. **Square again** (note we also require $x + 1 \\ge 0 \\implies x \\ge -1$, already satisfied by $x \\ge 2$):
   $$x^2 + 2x + 1 = 16(x - 2) = 16x - 32$$
   $$x^2 - 14x + 33 = 0 \\implies (x - 3)(x - 11) = 0$$
   Candidates: $x = 3$ or $x = 11$.
5. **Verify in ORIGINAL equation:**
   - $x = 3$: $\\sqrt{9} - \\sqrt{1} = 3 - 1 = 2$ ✓.
   - $x = 11$: $\\sqrt{25} - \\sqrt{9} = 5 - 3 = 2$ ✓.
Solution set: $\\mathbf{\\{3, 11\\}}$.

### Worked Example 2 — Extraneous Root Trap
**Problem:** Solve $x + \\sqrt{x + 2} = 4$ and compare with $x - \\sqrt{x + 2} = 4$.

**Solution:**
- **First equation:** $\\sqrt{x + 2} = 4 - x$ (requires $4 - x \\ge 0 \\implies x \\le 4$ AND $x \\ge -2$).
  Squaring: $x + 2 = 16 - 8x + x^2 \\implies x^2 - 9x + 14 = 0 \\implies (x - 2)(x - 7) = 0$.
  - $x = 2$: $2 + \\sqrt{4} = 4$ ✓ (**ACCEPT**).
  - $x = 7$: $7 + \\sqrt{9} = 10 \\ne 4$ (**REJECT** — fails $x \\le 4$!).
  Notice $x = 7$ is *instead* the exact solution of the second equation: $7 - \\sqrt{9} = 4$ ✓!

### Worked Example 3 — Symmetric Non-Linear System
**Problem:** Solve the system:
$$x^2 + y^2 = 25, \\qquad x + y + xy = 19$$

**Solution:**
Let $s = x + y$ and $p = xy$. Notice $x^2 + y^2 = s^2 - 2p$. Thus:
$$s^2 - 2p = 25 \\qquad (1)$$
$$s + p = 19 \\implies p = 19 - s \\qquad (2)$$
Substitute (2) into (1):
$$s^2 - 2(19 - s) = 25 \\implies s^2 + 2s - 63 = 0 \\implies (s + 9)(s - 7) = 0$$
- **Branch 1 ($s = 7, p = 12$):** Form $t^2 - 7t + 12 = 0 \\implies (t - 3)(t - 4) = 0 \\implies (x, y) = \\mathbf{(3, 4), (4, 3)}$.
- **Branch 2 ($s = -9, p = 28$):** Form $t^2 + 9t + 28 = 0$. Discriminant $\\Delta = 81 - 112 = -31 < 0$ (complex roots, no real pair!).

Real solutions: $\\mathbf{(3, 4)}$ and $\\mathbf{(4, 3)}$.

### Worked Example 4 — Reciprocal Quartic Equation
**Problem:** Solve $6x^4 - 35x^3 + 62x^2 - 35x + 6 = 0$.

**Solution:**
Notice $x = 0$ is not a root. Divide throughout by $x^2$:
$$6\\left(x^2 + \\frac{1}{x^2}\\right) - 35\\left(x + \\frac{1}{x}\\right) + 62 = 0$$
Let $u = x + \\frac{1}{x}$. Then $x^2 + \\frac{1}{x^2} = u^2 - 2$:
$$6(u^2 - 2) - 35u + 62 = 0 \\implies 6u^2 - 35u + 50 = 0 \\implies (2u - 5)(3u - 10) = 0$$
- $u = \\frac{5}{2}$: $x + \\frac{1}{x} = \\frac{5}{2} \\implies 2x^2 - 5x + 2 = 0 \\implies x = \\mathbf{2, \\frac{1}{2}}$.
- $u = \\frac{10}{3}$: $x + \\frac{1}{x} = \\frac{10}{3} \\implies 3x^2 - 10x + 3 = 0 \\implies x = \\mathbf{3, \\frac{1}{3}}$.

Complete solution set: $\\mathbf{\\left\\{\\frac{1}{3}, \\frac{1}{2}, 2, 3\\right\\}}$.

## 4. Common Mistakes & Exam Traps
1. **Dividing both sides by $x$:** Solving $x^2 = 5x$ by dividing by $x$ loses the root $x = 0$! Always move to one side and factor: $x(x - 5) = 0$.
2. **Pairing $x$ and $y$ incorrectly** in non-linear systems — always write final answers as **ordered pairs** $(x, y)$.

## 5. Self-Check Practice Exercises
1. **Solve $\\sqrt{x + 7} = x + 1$.**
   - *Solution:* Requires $x \\ge -1$. Squaring: $x + 7 = x^2 + 2x + 1 \\implies x^2 + x - 6 = 0 \\implies x = 2$ or $-3$. Reject $x = -3$. Answer: $\\mathbf{x = 2}$.
2. **Solve $x^2 - xy = 12$ and $x - y = 3$.**
   - *Solution:* Factor first equation: $x(x - y) = 12 \\implies 3x = 12 \\implies x = 4 \\implies y = 1$. Pair: $\\mathbf{(4, 1)}$.`,
    keyEquations: [
      { label: 'Reciprocal Substitution', expression: 'u = x + \\frac{1}{x} \\implies x^2 + \\frac{1}{x^2} = u^2 - 2' },
      { label: 'Symmetric Auxiliary Quadratic', expression: 't^2 - (x+y)t + xy = 0' },
    ],
    examTips: [
      'NEVER square a radical equation without plugging every candidate root back into the **original** equation.',
      'Never cancel a variable factor from both sides of an equation — factor it out instead so you do not lose $0$ roots!',
    ],
  },

  'mth101-t07': {
    estimatedMinutes: 45,
    objectives: [
      'Solve linear, compound, quadratic, and higher-degree polynomial inequalities using critical-point sign charts.',
      'Solve rational inequalities without invalid cross-multiplication, handling open vs closed endpoints accurately.',
      'Solve absolute-value inequalities including two-sided and quotient forms.',
    ],
    fullNoteMarkdown: `## 1. Fundamental Order & Sign Rules
- Adding/subtracting any real number preserves the inequality.
- Multiplying/dividing by a **positive** number preserves the sign; by a **negative** number **REVERSES** the sign!
- **Reciprocal reversal:** If $a, b > 0$ and $a < b$, then $\\dfrac{1}{a} > \\dfrac{1}{b}$.

### Interval Notation Reference
| Inequality | Interval | Endpoint Type |
| :--- | :---: | :--- |
| $a < x < b$ | $(a, b)$ | Both excluded (open circle) |
| $a \\le x \\le b$ | $[a, b]$ | Both included (filled circle) |
| $a \\le x < b$ | $[a, b)$ | $a$ included, $b$ excluded |
| $x \\ge a$ | $[a, \\infty)$ | $\\infty$ and $-\\infty$ **always** use parentheses \`(\` or \`)\` |

## 2. The Sign-Chart (Wavy-Curve) Method
To solve any polynomial or rational inequality $\\dfrac{P(x)}{Q(x)} \\; (\\le, <, \\ge, >) \\; 0$:
1. **Move everything to one side** so the RHS is **$0$**. Combine into a **single fraction** $\\dfrac{P(x)}{Q(x)}$.
2. **Factor numerator and denominator completely** over $\\mathbb{R}$.
3. List all **critical points** (zeros of $P$ and zeros of $Q$) in ascending order.
4. Draw a **sign table** across every interval (or track multiplicity: sign **flips** across odd-multiplicity roots and **stays the same** across even-multiplicity roots!).
5. **Endpoint inclusion rule:** Zeros of **$Q(x)$** (denominator) are **ALWAYS excluded** (\`(\` or \`)\`). Zeros of **$P(x)$** are included only for $\\le$ or $\\ge$.

## 3. Classic Algebraic Inequalities (AM–GM)
For any non-negative reals $a, b \\ge 0$:
$$\\frac{a + b}{2} \\ge \\sqrt{ab} \\qquad (\\text{equality iff } a = b)$$
Corollary: for $x > 0$, $x + \\dfrac{1}{x} \\ge 2$ (equality iff $x = 1$).

## 4. Complex Step-by-Step Worked Examples

### Worked Example 1 — Rational Inequality (Avoiding the Cross-Multiplication Trap)
**Problem:** Solve $\\dfrac{2x + 1}{x - 3} \\le 1$.

**Solution:**
Move $1$ to the left (do **NOT** multiply by $x - 3$!):
$$\\frac{2x + 1}{x - 3} - 1 \\le 0 \\implies \\frac{(2x + 1) - (x - 3)}{x - 3} \\le 0 \\implies \\frac{x + 4}{x - 3} \\le 0$$
Critical points: $x = -4$ (numerator zero, **included**) and $x = 3$ (denominator zero, **excluded**).

| Interval | $x + 4$ | $x - 3$ | Quotient | Satisfies $\\le 0$? |
| :--- | :---: | :---: | :---: | :---: |
| $(-\\infty, -4)$ | $-$ | $-$ | $+$ | No |
| $[-4, 3)$ | $+$ (or $0$) | $-$ | $-$ (or $0$) | **Yes** |
| $(3, \\infty)$ | $+$ | $+$ | $+$ | No |

Solution set: $\\mathbf{[-4, 3)}$.

### Worked Example 2 — Higher-Degree Inequality with Repeated Root
**Problem:** Solve $\\dfrac{(x - 1)^2(x + 3)}{x(2 - x)} \\ge 0$.

**Solution:**
Rewrite $(2 - x) = -(x - 2)$ so every leading coefficient is positive (multiply both sides by $-1$ and **flip** the inequality!):
$$\\frac{(x - 1)^2(x + 3)}{x(x - 2)} \\le 0$$
Critical points in order: $-3, 0, 1, 2$.
- Denominator zeros (excluded): $x = 0, 2$.
- Numerator zeros (included): $x = -3, 1$.
Sign chart (noting $(x - 1)^2 \\ge 0$ does **not** change sign across $1$!):
- $(-\\infty, -3)$: $\\dfrac{(+)(-)}{(-)(-)} = +$
- $(-3, 0)$: $\\dfrac{(+)(+)}{(-)(-)} = +$ — WAIT! Check $x = -1$: $\\dfrac{(-2)^2(2)}{(-1)(-3)} = \\dfrac{8}{3} > 0$! Let's check $x = -4$: $\\dfrac{(-5)^2(-1)}{(-4)(-6)} = \\dfrac{-25}{24} < 0$! Good thing we ALWAYS check signs explicitly!

| Interval | $(x-1)^2$ | $(x+3)$ | $x$ | $(x-2)$ | Result |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $(-\\infty, -3)$ | $+$ | $-$ | $-$ | $-$ | **$-$** |
| $(-3, 0)$ | $+$ | $+$ | $-$ | $-$ | $+$ |
| $(0, 1)$ | $+$ | $+$ | $+$ | $-$ | **$-$** |
| $(1, 2)$ | $+$ | $+$ | $+$ | $-$ | **$-$** |
| $(2, \\infty)$ | $+$ | $+$ | $+$ | $+$ | $+$ |

We want $\\le 0$, so include numerator zero $x = -3$ and $x = 1$ (which bridges $(0,1)$ and $(1,2)$ seamlessly!):
$$\\text{Solution} = \\mathbf{(-\\infty, -3] \\cup (0, 2)}$$

### Worked Example 3 — Double Absolute-Value Inequality
**Problem:** Solve $|2x - 1| > |x + 3|$.

**Solution:**
Since both sides are **non-negative**, squaring preserves the inequality!
$$(2x - 1)^2 > (x + 3)^2 \\implies (2x - 1)^2 - (x + 3)^2 > 0$$
Factor as difference of squares (faster & cleaner than expanding):
$$[(2x - 1) - (x + 3)][(2x - 1) + (x + 3)] > 0 \\implies (x - 4)(3x + 2) > 0$$
Roots: $-\\frac{2}{3}$ and $4$. Positive outside the roots:
$$\\text{Solution} = \\mathbf{\\left(-\\infty, -\\frac{2}{3}\\right) \\cup (4, \\infty)}$$

### Worked Example 4 — AM–GM Minimum Proof
**Problem:** Prove that for all positive reals $a, b, c$: $(a + b)(b + c)(c + a) \\ge 8abc$.

**Solution:**
Apply AM–GM to each factor:
$$a + b \\ge 2\\sqrt{ab}, \\qquad b + c \\ge 2\\sqrt{bc}, \\qquad c + a \\ge 2\\sqrt{ca}$$
Since all factors are positive, multiply the three inequalities:
$$(a + b)(b + c)(c + a) \\ge 8\\sqrt{a^2 b^2 c^2} = 8abc.$$
Equality holds iff $a = b = c$. $\\square$

## 5. Common Mistakes & Exam Traps
1. **Cross-multiplying $\\dfrac{1}{x} < 2$ into $1 < 2x$:** Loses all negative solutions $x < 0$!
2. **Forgetting isolated zeros:** In $(x - 1)^2(x + 3) \\le 0$, $x = 1$ gives $0 \\le 0$ which **must** be included: $(-\\infty, -3] \\cup \\{1\\}$.

## 6. Self-Check Practice Exercises
1. **Solve $x^2 - 5x + 6 < 0$.**
   - *Solution:* $(x - 2)(x - 3) < 0 \\implies \\mathbf{(2, 3)}$.
2. **Solve $\\left|\\dfrac{x - 2}{x + 1}\\right| \\le 2$.**
   - *Solution:* Since both sides $\\ge 0$ and $x \\ne -1$, square: $(x-2)^2 \\le 4(x+1)^2 \\implies (3x)(x+4) \\ge 0 \\implies \\mathbf{(-\\infty, -4] \\cup [0, \\infty)}$.`,
    keyEquations: [
      { label: 'AM–GM Inequality', expression: '\\frac{a + b}{2} \\ge \\sqrt{ab} \\quad (a, b \\ge 0)' },
      { label: 'Square Trick (Non-negative Sides)', expression: '|A| > |B| \\iff A^2 - B^2 > 0 \\iff (A-B)(A+B) > 0' },
    ],
    examTips: [
      'Always rewrite inequalities with **$0$ on the right-hand side** and build a sign table — never cross-multiply by variables.',
      'Denominator zeros are **never** included in the solution interval, even for $\\le$ or $\\ge$.',
    ],
  },

  'mth101-t08': {
    estimatedMinutes: 55,
    objectives: [
      'Distinguish relations from functions, and find maximal domains and exact ranges of algebraic, radical, and rational functions.',
      'Prove or disprove injectivity (one-to-one), surjectivity (onto), and bijectivity rigorously.',
      'Compute composite functions, their domains, and inverse functions (including restricted-domain quadratics).',
    ],
    fullNoteMarkdown: `## 1. Relations vs Functions
A **relation** $R$ from set $A$ to set $B$ is any subset of $A \\times B$. A relation is a **function** $f : A \\to B$ if **every** element $x \\in A$ is mapped to **exactly one** element $y = f(x) \\in B$.
- **Domain:** $A$ (all valid inputs).
- **Codomain:** $B$ (the declared target set).
- **Range (Image):** $\\{f(x) : x \\in A\\} \\subseteq B$ (actual outputs).
- **Vertical Line Test:** A plane curve represents a function iff no vertical line cuts it more than once.

### Types of Relations on a Set $A$ (Equivalence Relations)
A relation $R$ on $A$ is an **equivalence relation** if it is:
1. **Reflexive:** $(a, a) \\in R$ for all $a \\in A$.
2. **Symmetric:** $(a, b) \\in R \\implies (b, a) \\in R$.
3. **Transitive:** $(a, b) \\in R$ and $(b, c) \\in R \\implies (a, c) \\in R$.

## 2. Classification of Mappings
| Property | Formal Definition | Test / Criterion |
| :--- | :--- | :--- |
| **Injective (1–1)** | $f(x_1) = f(x_2) \\implies x_1 = x_2$ | Horizontal line test (at most once) |
| **Surjective (Onto)** | $\\forall y \\in B,\\; \\exists x \\in A$ such that $f(x) = y$ | $\\text{Range}(f) = \\text{Codomain}$ |
| **Bijective (1–1 Correspondence)** | Both injective **and** surjective | Necessary & sufficient for inverse $f^{-1}: B \\to A$ |
| **Even / Odd** | $f(-x) = f(x)$ / $f(-x) = -f(x)$ | Symmetric about $y$-axis / origin |

## 3. Composition & Inverse Functions
- **Composition:** $(f \\circ g)(x) = f(g(x))$. Generally **$f \\circ g \\ne g \\circ f$** (non-commutative!).
- **Domain of $f \\circ g$:** $\\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$.
- **Inverse Function Properties (when $f$ is bijective):**
  1. $(f^{-1} \\circ f)(x) = x$ and $(f \\circ f^{-1})(y) = y$.
  2. $\\text{Dom}(f^{-1}) = \\text{Range}(f)$ and $\\text{Range}(f^{-1}) = \\text{Dom}(f)$.
  3. Graphs of $y = f(x)$ and $y = f^{-1}(x)$ are reflections across the line **$y = x$**.
  4. **Shoes–and–Socks Rule:** $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.

## 4. Complex Step-by-Step Worked Examples

### Worked Example 1 — Proving Bijectivity & Finding the Exact Inverse
**Problem:** Let $f : \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{3\\}$ be defined by $f(x) = \\dfrac{3x + 1}{x - 2}$. Prove $f$ is bijective and find $f^{-1}(x)$.

**Solution:**
1. **Injectivity:** Suppose $f(x_1) = f(x_2)$:
   $$\\frac{3x_1 + 1}{x_1 - 2} = \\frac{3x_2 + 1}{x_2 - 2} \\implies (3x_1 + 1)(x_2 - 2) = (3x_2 + 1)(x_1 - 2)$$
   Expand: $3x_1 x_2 - 6x_1 + x_2 - 2 = 3x_1 x_2 - 6x_2 + x_1 - 2$.
   Cancel $3x_1 x_2 - 2$: $-7x_1 = -7x_2 \\implies x_1 = x_2$. Hence $f$ is **injective**.
2. **Surjectivity:** Let $y \\in \\mathbb{R} \\setminus \\{3\\}$. Solve $y = \\dfrac{3x + 1}{x - 2}$ for $x$:
   $$y(x - 2) = 3x + 1 \\implies x(y - 3) = 2y + 1 \\implies x = \\frac{2y + 1}{y - 3}$$
   Since $y \\ne 3$, $x$ exists in $\\mathbb{R}$. Also check $x \\ne 2$: if $\\frac{2y+1}{y-3} = 2$, then $2y + 1 = 2y - 6 \\implies 1 = -6$ (impossible!). Thus $x \\in \\text{Dom}(f)$ and $f(x) = y$. Hence $f$ is **surjective**.
3. **Conclusion:** $f$ is **bijective**, and its inverse is:
   $$f^{-1}(x) = \\mathbf{\\frac{2x + 1}{x - 3}}, \\qquad x \\in \\mathbb{R} \\setminus \\{3\\}$$

### Worked Example 2 — Domain of a Nested Radical–Logarithm Function
**Problem:** Find the maximal real domain of $h(x) = \\dfrac{\\ln(5 - x)}{\\sqrt{x^2 - 4}}$.

**Solution:**
We require simultaneously:
1. Log argument strictly positive: $5 - x > 0 \\implies x < 5$.
2. Square root in denominator strictly positive: $x^2 - 4 > 0 \\implies (x - 2)(x + 2) > 0 \\implies x < -2$ or $x > 2$.
Intersect the two conditions:
$$\\text{Dom}(h) = \\mathbf{(-\\infty, -2) \\cup (2, 5)}$$

### Worked Example 3 — Verifying $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$
**Problem:** Given $f(x) = 2x - 3$ and $g(x) = \\dfrac{x + 1}{4}$, compute $(f \\circ g)^{-1}(x)$ directly and verify it equals $(g^{-1} \\circ f^{-1})(x)$.

**Solution:**
- $(f \\circ g)(x) = 2\\left(\\dfrac{x + 1}{4}\\right) - 3 = \\dfrac{x + 1}{2} - 3 = \\dfrac{x - 5}{2}$.
- Inverse: let $y = \\frac{x - 5}{2} \\implies x = 2y + 5$, so **$(f \\circ g)^{-1}(x) = 2x + 5$**.
- Separate inverses: $f^{-1}(x) = \\dfrac{x + 3}{2}$ and $g^{-1}(x) = 4x - 1$.
- Compose: $(g^{-1} \\circ f^{-1})(x) = 4\\left(\\dfrac{x + 3}{2}\\right) - 1 = 2(x + 3) - 1 = \\mathbf{2x + 5}$ ✓!

### Worked Example 4 — Inverse of a Restricted-Domain Quadratic
**Problem:** Find $f^{-1}(x)$ and its domain for $f(x) = x^2 - 4x + 7$, $x \\le 2$.

**Solution:**
Complete the square: $f(x) = (x - 2)^2 + 3$. Since $x \\le 2$, $f$ is strictly decreasing with range $[3, \\infty)$.
Set $y = (x - 2)^2 + 3 \\implies (x - 2)^2 = y - 3 \\implies x - 2 = \\pm\\sqrt{y - 3}$.
Because $x \\le 2$, choose the **negative** branch: $x = 2 - \\sqrt{y - 3}$.
Therefore:
$$f^{-1}(x) = \\mathbf{2 - \\sqrt{x - 3}}, \\qquad \\text{Dom}(f^{-1}) = [3, \\infty)$$

## 5. Common Mistakes & Exam Traps
1. **Confusing $f^{-1}(x)$ with $\\dfrac{1}{f(x)}$:** The inverse function undoes $f$; it is NOT the reciprocal!
2. **Choosing the wrong $\\pm$ sign** when inverting a quadratic — check whether the domain lies left or right of the vertex $x = -b/(2a)$.
3. **Writing $f^{-1}$ before checking codomain:** $f(x) = x^2$ is *not* injective on $\\mathbb{R}$ and *not* surjective onto $\\mathbb{R}$.

## 6. Self-Check Practice Exercises
1. **Find the range of $g(x) = \\dfrac{2x + 5}{x - 1}$.**
   - *Solution:* Solve $y(x-1) = 2x+5 \\implies x = \\dfrac{y+5}{y-2}$. Undefined at $y = 2$, so $\\text{Range}(g) = \\mathbf{\\mathbb{R} \\setminus \\{2\\}}$.
2. **If $f(x) = x^2 + 1$ and $g(x) = \\sqrt{x - 2}$, find $(g \\circ f)(x)$ and its domain.**
   - *Solution:* $(g \\circ f)(x) = \\sqrt{(x^2 + 1) - 2} = \\sqrt{x^2 - 1}$; domain requires $x^2 - 1 \\ge 0 \\implies (-\\infty, -1] \\cup [1, \\infty)$.`,
    keyEquations: [
      { label: 'Inverse of Composition', expression: '(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}' },
      { label: 'Inverse Identity', expression: 'f(f^{-1}(x)) = x, \\quad f^{-1}(f(x)) = x' },
    ],
    examTips: [
      'Always verify the domain of $f \\circ g$ includes BOTH $\\text{Dom}(g)$ AND the condition $g(x) \\in \\text{Dom}(f)$.',
      'For fractional linear functions $f(x) = \\frac{ax+b}{cx+d}$, the horizontal asymptote $y = a/c$ is always excluded from the range!',
    ],
  },

  'mth101-t09': {
    estimatedMinutes: 45,
    objectives: [
      'Compute distances, midpoints, section ratios, gradients, and polygon areas (shoelace formula) in the Cartesian plane.',
      'Derive equations of straight lines, perpendicular bisectors, and altitudes of triangles.',
      'Apply the perpendicular distance formula from a point to a line and between parallel lines.',
    ],
    fullNoteMarkdown: `## 1. Core Analytic Geometry Formulas
For points $A(x_1, y_1)$ and $B(x_2, y_2)$ in $\\mathbb{R}^2$:

| Concept | Formula | Notes |
| :--- | :--- | :--- |
| **Distance** | $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ | Derived from Pythagoras’ theorem |
| **Midpoint** | $M = \\left(\\dfrac{x_1+x_2}{2},\\; \\dfrac{y_1+y_2}{2}\\right)$ | Average of coordinates |
| **Internal Division ($m:n$)** | $P = \\left(\\dfrac{nx_1 + mx_2}{m+n},\\; \\dfrac{ny_1 + my_2}{m+n}\\right)$ | $m$ multiplies $B$, $n$ multiplies $A$ |
| **Centroid of $\\triangle ABC$** | $G = \\left(\\dfrac{x_1+x_2+x_3}{3},\\; \\dfrac{y_1+y_2+y_3}{3}\\right)$ | Intersection of medians |
| **Gradient (Slope)** | $m = \\dfrac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta$ | Vertical lines have undefined slope |
| **Point–Line Distance** | $d = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$ | Line must be in form $ax + by + c = 0$ |
| **Parallel Lines Distance** | $d = \\dfrac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$ | Match $a, b$ coefficients first! |
| **Shoelace Triangle Area** | $\\text{Area} = \\dfrac{1}{2}\\bigl|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\\bigr|$ | Area $= 0 \\iff$ collinear |

## 2. Angle & Relationship Between Two Lines
- **Parallel:** $m_1 = m_2$ (and $c_1 \\ne c_2$).
- **Perpendicular:** $m_1 m_2 = -1$ (or one horizontal, one vertical).
- **Acute Angle $\\theta$:**
  $$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$$

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Circumcenter of a Triangle via Perpendicular Bisectors
**Problem:** Find the circumcenter $O$ and circumradius $R$ of the triangle with vertices $A(1, 2)$, $B(5, 4)$, and $C(3, 8)$.

**Solution:**
1. **Perpendicular bisector of $AB$:**
   - Midpoint $M_{AB} = (3, 3)$, slope $m_{AB} = \\dfrac{4 - 2}{5 - 1} = \\dfrac{1}{2}$.
   - Perpendicular slope $= -2$. Equation: $y - 3 = -2(x - 3) \\implies y = -2x + 9 \\quad (1)$.
2. **Perpendicular bisector of $BC$:**
   - Midpoint $M_{BC} = (4, 6)$, slope $m_{BC} = \\dfrac{8 - 4}{3 - 5} = -2$.
   - Perpendicular slope $= \\dfrac{1}{2}$. Equation: $y - 6 = \\dfrac{1}{2}(x - 4) \\implies y = \\dfrac{1}{2}x + 4 \\quad (2)$.
3. **Intersect (1) and (2):**
   $$-2x + 9 = \\frac{1}{2}x + 4 \\implies 5 = \\frac{5}{2}x \\implies x = 2, \\quad y = 5$$
   Circumcenter: $\\mathbf{O(2, 5)}$.
4. **Verify equidistant radius $R$:**
   - $|OA| = \\sqrt{(2-1)^2 + (5-2)^2} = \\sqrt{1 + 9} = \\sqrt{10}$.
   - $|OB| = \\sqrt{(2-5)^2 + (5-4)^2} = \\sqrt{9 + 1} = \\sqrt{10}$ ✓.
   - $|OC| = \\sqrt{(2-3)^2 + (5-8)^2} = \\sqrt{1 + 9} = \\sqrt{10}$ ✓.
   Circumradius: $\\mathbf{R = \\sqrt{10}}$.

### Worked Example 2 — Reflection of a Point Across an Oblique Line
**Problem:** Find the image $P'$ of $P(4, -1)$ reflected across the line $L: x - 2y + 4 = 0$.

**Solution:**
1. Slope of $L$ is $\\frac{1}{2}$, so perpendicular line $PP'$ has slope $-2$:
   $$y + 1 = -2(x - 4) \\implies y = -2x + 7$$
2. Find the foot $F$ of the perpendicular (intersection of $L$ and $PP'$):
   $$x - 2(-2x + 7) + 4 = 0 \\implies 5x - 10 = 0 \\implies x = 2, \\quad y = 3 \\implies F(2, 3)$$
3. $F$ is the midpoint of $P(4, -1)$ and $P'(x', y')$:
   $$\\frac{4 + x'}{2} = 2 \\implies x' = 0, \\qquad \\frac{-1 + y'}{2} = 3 \\implies y' = 7$$
   Image: $\\mathbf{P'(0, 7)}$.

### Worked Example 3 — Distance Between Parallel Lines & Angle Bisectors
**Problem:** Find the perpendicular distance between $3x - 4y + 7 = 0$ and $6x - 8y - 11 = 0$.

**Solution:**
First normalize the second equation so the coefficients of $x$ and $y$ match the first:
$$3x - 4y - \\frac{11}{2} = 0$$
Apply the formula:
$$d = \\frac{\\left|7 - \\left(-\\frac{11}{2}\\right)\\right|}{\\sqrt{3^2 + (-4)^2}} = \\frac{25/2}{5} = \\mathbf{2.5}$$

## 4. Common Mistakes & Exam Traps
1. **Using $c_1 - c_2$ before matching $(a, b)$** coefficients on parallel lines.
2. **Omitting absolute value bars** in the perpendicular distance formula.

## 5. Self-Check Practice Exercises
1. **Find the area of the triangle with vertices $(0, 0), (4, 1), (2, 5)$.**
   - *Solution:* $\\frac{1}{2}|4(5) - 1(2)| = \\frac{1}{2}(18) = \\mathbf{9}$ square units.
2. **Find $k$ if lines $2x + ky = 5$ and $3x - 4y = 1$ are perpendicular.**
   - *Solution:* $m_1 = -2/k$, $m_2 = 3/4$. $(-2/k)(3/4) = -1 \\implies \\mathbf{k = 3/2}$.`,
    keyEquations: [
      { label: 'Point–Line Distance', expression: 'd = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}' },
      { label: 'Angle Between Lines', expression: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|' },
    ],
    examTips: [
      'Always verify your circumcenter is equidistant from ALL three vertices as an instant error check.',
      'For reflection problems, remember the line acts as the perpendicular bisector of $PP\'$.',
    ],
  },

  'mth101-t10': {
    estimatedMinutes: 50,
    objectives: [
      'Derive and apply the quadratic formula, completing the square, and discriminant classification.',
      'Apply Vieta’s formulas to evaluate symmetric functions of roots ($\\alpha^2+\\beta^2, \\alpha^3+\\beta^3, \\alpha-\\beta, \\alpha^4+\\beta^4$) and construct new quadratics.',
      'Solve parameter problems involving equal, real, opposite, reciprocal, or common roots.',
    ],
    fullNoteMarkdown: `## 1. Derivation of the Quadratic Formula
Starting from $ax^2 + bx + c = 0$ ($a \\ne 0$), divide by $a$ and complete the square:
$$x^2 + \\frac{b}{a}x = -\\frac{c}{a} \\implies \\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}$$
Taking square roots gives:
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

## 2. Discriminant $\\Delta = b^2 - 4ac$ Analysis
| Condition | Nature of Roots | Graph of $y = ax^2 + bx + c$ |
| :--- | :--- | :--- |
| $\\Delta > 0$ (perfect square, $a,b,c\\in\\mathbb{Q}$) | Two distinct **rational** roots | Cuts $x$-axis twice |
| $\\Delta > 0$ (not perfect square) | Two distinct **irrational** roots | Cuts $x$-axis twice |
| $\\Delta = 0$ | One repeated **real** root ($x = -b/2a$) | Tangent to $x$-axis at vertex |
| $\\Delta < 0$ | Two **complex conjugate** roots | Never touches $x$-axis |

**Definite Sign Condition:** $ax^2 + bx + c > 0$ for ALL $x \\in \\mathbb{R}$ iff **$a > 0$ AND $\\Delta < 0$**.

## 3. Vieta’s Formulas & Symmetric Root Identities
If $\\alpha, \\beta$ are roots of $ax^2 + bx + c = 0$:
$$\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}$$
- $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$
- $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = \\dfrac{\\Delta}{a^2}$
- $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$
- $\\alpha^4 + \\beta^4 = (\\alpha^2 + \\beta^2)^2 - 2(\\alpha\\beta)^2$
- **Forming a quadratic from roots $p, q$:** $x^2 - (p + q)x + pq = 0$.

## 4. Complex Step-by-Step Worked Examples

### Worked Example 1 — Building a New Quadratic from Rational Symmetric Roots
**Problem:** If $\\alpha$ and $\\beta$ are roots of $2x^2 - 5x + 4 = 0$, form the quadratic equation with integer coefficients whose roots are $\\dfrac{\\alpha}{\\beta^2}$ and $\\dfrac{\\beta}{\\alpha^2}$.

**Solution:**
From Vieta: $\\alpha + \\beta = \\frac{5}{2}$ and $\\alpha\\beta = 2$.
1. Compute $\\alpha^3 + \\beta^3$:
   $$\\alpha^3 + \\beta^3 = \\left(\\frac{5}{2}\\right)^3 - 3(2)\\left(\\frac{5}{2}\\right) = \\frac{125}{8} - 15 = \\frac{5}{8}$$
2. **Sum of new roots $S$:**
   $$S = \\frac{\\alpha}{\\beta^2} + \\frac{\\beta}{\\alpha^2} = \\frac{\\alpha^3 + \\beta^3}{(\\alpha\\beta)^2} = \\frac{5/8}{2^2} = \\frac{5}{32}$$
3. **Product of new roots $P$:**
   $$P = \\frac{\\alpha}{\\beta^2} \\cdot \\frac{\\beta}{\\alpha^2} = \\frac{1}{\\alpha\\beta} = \\frac{1}{2}$$
4. Form $x^2 - Sx + P = 0$ and multiply by $32$:
   $$x^2 - \\frac{5}{32}x + \\frac{1}{2} = 0 \\implies \\mathbf{32x^2 - 5x + 16 = 0}$$

### Worked Example 2 — Always-Positive Quadratic Parameter Range
**Problem:** Find the range of values of $k$ for which $(k - 2)x^2 + 2(2k - 3)x + (5k - 6) > 0$ for **all** real $x$.

**Solution:**
Require leading coefficient $> 0$ AND discriminant $< 0$:
1. $k - 2 > 0 \\implies \\mathbf{k > 2}$.
2. $\\Delta = [2(2k - 3)]^2 - 4(k - 2)(5k - 6) < 0$. Divide by $4$:
   $$(4k^2 - 12k + 9) - (5k^2 - 16k + 12) < 0 \\implies -k^2 + 4k - 3 < 0$$
   $$k^2 - 4k + 3 > 0 \\implies (k - 1)(k - 3) > 0 \\implies k < 1 \\text{ or } k > 3$$
3. Intersect with $k > 2$: $\\mathbf{k > 3}$.

### Worked Example 3 — Condition for One Root to be a Multiple of Another
**Problem:** Find the relationship between $a, b, c$ if one root of $ax^2 + bx + c = 0$ is **three times** the other.

**Solution:**
Let roots be $\\alpha$ and $3\\alpha$.
- Sum: $4\\alpha = -\\dfrac{b}{a} \\implies \\alpha = -\\dfrac{b}{4a}$.
- Product: $3\\alpha^2 = \\dfrac{c}{a}$.
Substitute $\\alpha$:
$$3\\left(-\\frac{b}{4a}\\right)^2 = \\frac{c}{a} \\implies \\frac{3b^2}{16a^2} = \\frac{c}{a} \\implies \\mathbf{3b^2 = 16ac}$$

## 5. Common Mistakes & Exam Traps
1. **Forgetting $a$ in Vieta’s formulas:** For $2x^2 - 5x + 4 = 0$, $\\alpha + \\beta = 5/2$ (NOT $5$!).
2. **Omitting the sign check $a > 0$** in "always positive quadratic" problems.

## 6. Self-Check Practice Exercises
1. **For $x^2 - 6x + 4 = 0$, find $\\alpha^4 + \\beta^4$.**
   - *Solution:* $\\alpha + \\beta = 6, \\alpha\\beta = 4$. $\\alpha^2+\\beta^2 = 36 - 8 = 28$. $\\alpha^4+\\beta^4 = 28^2 - 2(16) = 784 - 32 = \\mathbf{752}$.
2. **Find $m$ if $x^2 + mx + 9 = 0$ has equal roots.**
   - *Solution:* $\\Delta = m^2 - 36 = 0 \\implies \\mathbf{m = \\pm 6}$.`,
    keyEquations: [
      { label: 'Quadratic Formula', expression: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' },
      { label: 'Vieta’s Relations', expression: '\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}' },
      { label: 'Root Difference Squared', expression: '(\\alpha - \\beta)^2 = \\frac{b^2 - 4ac}{a^2}' },
    ],
    examTips: [
      'When forming a new quadratic, check whether the problem asks for **integer coefficients** and clear denominators at the end.',
      'To test if $ax^2+bx+c > 0$ for all $x \\in \\mathbb{R}$, check BOTH **$a > 0$** AND **$\\Delta < 0$**.',
    ],
  },
};
