import type { DeepTopicNote } from './mth101_part1';

export const MTH101_DEEP_PART4: Record<string, DeepTopicNote> = {
  'mth101-t16': {
    estimatedMinutes: 55,
    objectives: [
      'Derive and apply AP, GP, infinite GP, and arithmetico-geometric series (AGP) formulas.',
      'Evaluate telescoping sums using partial fractions and apply sigma notation properties fluently.',
      'Model compound interest, depreciation, and bouncing-ball convergence problems.',
    ],
    fullNoteMarkdown: `## 1. Arithmetic & Geometric Progressions Master Table
| Property | Arithmetic Progression (AP) | Geometric Progression (GP) |
| :--- | :--- | :--- |
| **Defining Rule** | $T_{n+1} - T_n = d$ (constant diff) | $T_{n+1} / T_n = r$ (constant ratio) |
| **$n$-th Term** | $T_n = a + (n - 1)d$ | $T_n = ar^{n-1}$ |
| **Partial Sum $S_n$** | $\\dfrac{n}{2}[2a + (n-1)d] = \\dfrac{n}{2}(a + l)$ | $\\dfrac{a(1 - r^n)}{1 - r}$ ($r \\ne 1$) |
| **Mean of $x, y$** | $\\text{AM} = \\dfrac{x + y}{2}$ | $\\text{GM} = \\sqrt{xy}$ ($x, y > 0$) |
| **Infinite Sum $S_\\infty$** | Diverges (unless $a = d = 0$) | $\\dfrac{a}{1 - r}$ iff **$|r| < 1$** |

**Key Relation Between $S_n$ and $T_n$:** For *any* sequence, **$T_n = S_n - S_{n-1}$** ($n \\ge 2$) and $T_1 = S_1$.

## 2. Special Summation Techniques
1. **Linearity of Sigma:** $\\sum (c a_r + b_r) = c\\sum a_r + \\sum b_r$.
2. **Telescoping Series:** Decompose fractions like $\\dfrac{1}{r(r+1)} = \\dfrac{1}{r} - \\dfrac{1}{r+1}$ so interior terms cancel.
3. **Arithmetico–Geometric Series (AGP):** To sum $S = \\sum [a + (r-1)d] x^{r-1}$, compute **$S - xS$** to turn it into a standard GP!

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Interlinked AP and GP Problem
**Problem:** The 1st, 4th, and 10th terms of a non-constant AP form three consecutive terms of a GP. Given the 7th term of the AP is $20$, find $a, d$, and the common ratio $r$ of the GP.

**Solution:**
In the AP: $T_1 = a$, $T_4 = a + 3d$, $T_{10} = a + 9d$.
For a GP, $(T_4)^2 = T_1 \\cdot T_{10}$:
$$(a + 3d)^2 = a(a + 9d) \\implies a^2 + 6ad + 9d^2 = a^2 + 9ad \\implies 9d^2 - 3ad = 0$$
Factor: $3d(3d - a) = 0$. Since AP is non-constant ($d \\ne 0$), **$a = 3d$**.
Use $T_7 = a + 6d = 20 \\implies 9d = 20 \\implies \\mathbf{d = \\frac{20}{9},\\; a = \\frac{20}{3}}$.
Common ratio: $r = \\dfrac{a + 3d}{a} = \\dfrac{6d}{3d} = \\mathbf{2}$.

### Worked Example 2 — Telescoping Partial-Fraction Sum
**Problem:** Evaluate $\\sum_{r=1}^{n} \\dfrac{1}{(2r - 1)(2r + 1)}$ and find its sum to infinity.

**Solution:**
Partial fractions: $\\dfrac{1}{(2r - 1)(2r + 1)} = \\dfrac{1}{2}\\left(\\dfrac{1}{2r - 1} - \\dfrac{1}{2r + 1}\\right)$.
Expand terms:
$$S_n = \\frac{1}{2}\\left[\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\cdots + \\left(\\frac{1}{2n-1} - \\frac{1}{2n+1}\\right)\\right] = \\frac{1}{2}\\left(1 - \\frac{1}{2n+1}\\right) = \\mathbf{\\frac{n}{2n + 1}}$$
As $n \\to \\infty$, $\\dfrac{1}{2n+1} \\to 0$, so $S_\\infty = \\mathbf{\\frac{1}{2}}$.

### Worked Example 3 — Finding the Sum of an AGP
**Problem:** Find the sum to infinity of $S = 1 + 2x + 3x^2 + 4x^3 + \\cdots$ for $|x| < 1$.

**Solution:**
Multiply by $x$ and shift terms:
$$\\begin{aligned}
S &= 1 + 2x + 3x^2 + 4x^3 + \\cdots \\\\
xS &= \\phantom{1 +{}} x + 2x^2 + 3x^3 + \\cdots \\\\
(1 - x)S &= 1 + x + x^2 + x^3 + \\cdots = \\frac{1}{1 - x}
\\end{aligned}$$
Therefore $\\mathbf{S = \\dfrac{1}{(1 - x)^2}}$ for $|x| < 1$.

### Worked Example 4 — Bouncing Ball Convergence
**Problem:** A ball dropped from $12\\,\\text{m}$ rebounds to $\\frac{3}{4}$ of its previous height on each bounce. Find total vertical distance traveled before coming to rest.

**Solution:**
First drop $= 12\\,\\text{m}$. Each subsequent rebound goes **up AND down**:
$$D = 12 + 2\\left(9 + \\frac{27}{4} + \\cdots\\right) = 12 + 2\\cdot\\frac{9}{1 - 3/4} = 12 + 2(36) = \\mathbf{84\\,\\text{m}}$$

## 4. Common Mistakes & Exam Traps
1. **Forgetting the factor of $2$** on bouncing-ball rebounds (up AND down!).
2. **Applying $S_\\infty = a/(1 - r)$ when $|r| \\ge 1$** — meaningless!

## 5. Self-Check Practice Exercises
1. **Given $S_n = 3n^2 + 2n$, find $T_n$ and show it is an AP.**
   - *Solution:* $T_n = S_n - S_{n-1} = (3n^2+2n) - [3(n-1)^2+2(n-1)] = \\mathbf{6n - 1}$, AP with $a=5, d=6$.`,
    keyEquations: [
      { label: 'AP & GP Partial Sums', expression: 'S_n^{\\text{AP}} = \\frac{n}{2}[2a+(n-1)d], \\quad S_n^{\\text{GP}} = \\frac{a(1-r^n)}{1-r}' },
      { label: 'Infinite GP Sum', expression: 'S_\\infty = \\frac{a}{1-r} \\quad (|r|<1)' },
    ],
    examTips: [
      'Always check $|r| < 1$ before writing $S_\\infty = a/(1-r)$, especially in parameter-range questions.',
    ],
  },

  'mth101-t17': {
    estimatedMinutes: 55,
    objectives: [
      'Apply Pythagorean, compound-angle, double-angle, half-angle, sum-to-product, and product-to-sum identities.',
      'Convert $a\\cos\\theta + b\\sin\\theta$ into harmonic form $R\\cos(\\theta - \\phi)$ to find extrema and solve equations.',
      'Prove demanding trigonometric identities and solve general trig equations cleanly.',
    ],
    fullNoteMarkdown: `## 1. Master Identity Compendium
- **Pythagorean:** $\\sin^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$.
- **Compound Angle:**
  $$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B, \\quad \\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B, \\quad \\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$$
- **Double Angle:**
  $$\\sin 2A = 2\\sin A\\cos A, \\quad \\cos 2A = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A, \\quad \\tan 2A = \\frac{2\\tan A}{1 - \\tan^2 A}$$
- **Weierstrass ($t = \\tan(A/2)$):** $\\sin A = \\dfrac{2t}{1+t^2}$, $\\cos A = \\dfrac{1-t^2}{1+t^2}$, $\\tan A = \\dfrac{2t}{1-t^2}$.
- **Sum-to-Product (Factor Formulas):**
  $$\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}, \\quad \\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Harmonic Form ($R$-Formula) Optimization & Solving
**Problem:** Express $3\\cos\\theta + 4\\sin\\theta$ as $R\\cos(\\theta - \\phi)$. Hence (a) state its max/min values, (b) solve $3\\cos\\theta + 4\\sin\\theta = 2.5$ for $0^\\circ \\le \\theta \\le 360^\\circ$.

**Solution:**
Expand $R\\cos(\\theta - \\phi) = R\\cos\\theta\\cos\\phi + R\\sin\\theta\\sin\\phi$. Compare coefficients:
$$R\\cos\\phi = 3, \\quad R\\sin\\phi = 4 \\implies R = \\sqrt{3^2 + 4^2} = \\mathbf{5}, \\quad \\phi = \\arctan\\left(\\frac{4}{3}\\right) \\approx \\mathbf{53.13^\\circ}$$
- **(a)** Max $= \\mathbf{+5}$ (at $\\theta \\approx 53.13^\\circ$); Min $= \\mathbf{-5}$ (at $\\theta \\approx 233.13^\\circ$).
- **(b)** $5\\cos(\\theta - 53.13^\\circ) = 2.5 \\implies \\cos(\\theta - 53.13^\\circ) = 0.5$.
  Solutions: $\\theta - 53.13^\\circ = \\pm 60^\\circ$ (plus multiples of $360^\\circ$):
  - $\\theta = 53.13^\\circ + 60^\\circ = \\mathbf{113.13^\\circ}$.
  - $\\theta = 53.13^\\circ - 60^\\circ + 360^\\circ = \\mathbf{353.13^\\circ}$.

### Worked Example 2 — Identity Proof via Sum-to-Product
**Problem:** Prove $\\dfrac{\\sin 5x + \\sin 3x + \\sin x}{\\cos 5x + \\cos 3x + \\cos x} = \\tan 3x$.

**Solution:**
Group the outer terms ($5x$ and $x$):
- Numerator: $(\\sin 5x + \\sin x) + \\sin 3x = 2\\sin 3x\\cos 2x + \\sin 3x = \\sin 3x(2\\cos 2x + 1)$.
- Denominator: $(\\cos 5x + \\cos x) + \\cos 3x = 2\\cos 3x\\cos 2x + \\cos 3x = \\cos 3x(2\\cos 2x + 1)$.
Cancel $(2\\cos 2x + 1)$:
$$\\text{LHS} = \\frac{\\sin 3x}{\\cos 3x} = \\mathbf{\\tan 3x} = \\text{RHS}.\\quad\\square$$

### Worked Example 3 — Triple-Angle Exact Value Deduction
**Problem:** Prove $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$ and solve $8x^3 - 6x - 1 = 0$ via trig substitution!

**Solution:**
$$\\cos(2\\theta + \\theta) = \\cos 2\\theta\\cos\\theta - \\sin 2\\theta\\sin\\theta = (2\\cos^2\\theta - 1)\\cos\\theta - 2(1 - \\cos^2\\theta)\\cos\\theta = 4\\cos^3\\theta - 3\\cos\\theta$$
Let $x = \\cos\\theta$. Then $8\\cos^3\\theta - 6\\cos\\theta - 1 = 0 \\implies 2(4\\cos^3\\theta - 3\\cos\\theta) = 1 \\implies \\cos 3\\theta = \\frac{1}{2}$.
Hence $3\\theta = 60^\\circ, 300^\\circ, 420^\\circ \\implies \\theta = 20^\\circ, 100^\\circ, 140^\\circ$.
The 3 distinct real roots are $\\mathbf{\\cos 20^\\circ,\\; \\cos 100^\\circ,\\; \\cos 140^\\circ}$!

## 3. Common Mistakes & Exam Traps
1. **Dividing by $\\sin\\theta$** in equations like $\\sin 2\\theta = \\sin\\theta$ loses the roots $\\sin\\theta = 0$! Always move to one side and factor.
2. **Sign of $\\cos(A + B)$:** It has a **minus** sign ($\\cos A\\cos B - \\sin A\\sin B$).

## 4. Self-Check Practice Exercises
1. **Find exact value of $\\sin 75^\\circ$.**
   - *Solution:* $\\sin(45^\\circ + 30^\\circ) = \\frac{\\sqrt{2}}{2}\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2}\\frac{1}{2} = \\mathbf{\\frac{\\sqrt{6} + \\sqrt{2}}{4}}$.`,
    keyEquations: [
      { label: 'Harmonic R-Form', expression: 'a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2+b^2}\\cos(\\theta - \\phi)' },
      { label: 'Triple Angle Cosine', expression: '\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta' },
    ],
    examTips: [
      'When solving $\\sin(kx) = c$ on $[0^\\circ, 360^\\circ]$, expand the interval to $[0^\\circ, 360k^\\circ]$ BEFORE dividing by $k$!',
    ],
  },

  'mth101-t18': {
    estimatedMinutes: 60,
    objectives: [
      'Perform complex arithmetic, modulus, conjugate division, and Argand plane locus sketching.',
      'Convert fluently between Cartesian ($a+bi$), polar, and Euler ($re^{i\\theta}$) forms using correct quadrants.',
      'Apply De Moivre’s Theorem to compute high powers, all $n$ distinct complex roots, and trig power expansions.',
    ],
    fullNoteMarkdown: `## 1. Representations & Fundamental Properties
Defined by **$i^2 = -1$**, cyclic powers repeat every $4$: $i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1$.
$$z = a + bi = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$$
- **Conjugate:** $\\bar{z} = a - bi$; $z\\bar{z} = a^2 + b^2 = |z|^2$.
- **Modulus:** $|z| = \\sqrt{a^2 + b^2}$; $|z_1 z_2| = |z_1||z_2|$; $|z_1/z_2| = |z_1|/|z_2|$.
- **Principal Argument:** $\\arg(z) \\in (-\\pi, \\pi]$ — ALWAYS verify the Argand quadrant of $(a, b)$!

## 2. De Moivre’s Theorem & $n$-th Roots of Complex Numbers
$$[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)$$
For the **$n$ distinct $n$-th roots** of $z = r(\\cos\\theta + i\\sin\\theta)$:
$$w_k = r^{1/n}\\left[\\cos\\left(\\frac{\\theta + 2k\\pi}{n}\\right) + i\\sin\\left(\\frac{\\theta + 2k\\pi}{n}\\right)\\right], \\qquad k = 0, 1, \\dots, n - 1$$
Geometrically, all $n$ roots lie equally spaced on the circle of radius $r^{1/n}$ separated by angle $\\dfrac{2\\pi}{n}$ (forming a regular $n$-gon!).

### Common Argand Plane Loci
| Locus Equation | Geometric Meaning |
| :--- | :--- |
| $|z - z_0| = R$ | Circle centered at $z_0$, radius $R$ |
| $|z - z_1| = |z - z_2|$ | Perpendicular bisector of segment $z_1 z_2$ |
| $\\arg(z - z_0) = \\alpha$ | Open half-line (ray) from $z_0$ at angle $\\alpha$ |

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — High Power via Polar Form
**Problem:** Evaluate $(1 - i\\sqrt{3})^8$ in Cartesian form.

**Solution:**
Here $a = 1 > 0$, $b = -\\sqrt{3} < 0$ (Quadrant IV!).
- $r = \\sqrt{1 + 3} = 2$.
- $\\theta = -\\dfrac{\\pi}{3}$ (NOT $+\\frac{\\pi}{3}$!).
Apply De Moivre’s Theorem:
$$(1 - i\\sqrt{3})^8 = 2^8\\left[\\cos\\left(-\\frac{8\\pi}{3}\\right) + i\\sin\\left(-\\frac{8\\pi}{3}\\right)\\right]$$
Reduce angle modulo $2\\pi$: $-\\frac{8\\pi}{3} + 2\\pi = -\\frac{2\\pi}{3}$.
- $\\cos(-2\\pi/3) = -\\frac{1}{2}$, $\\sin(-2\\pi/3) = -\\frac{\\sqrt{3}}{2}$.
$$= 256\\left(-\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}\\right) = \\mathbf{-128 - 128\\sqrt{3}\\,i}$$

### Worked Example 2 — Finding All Fourth Roots
**Problem:** Solve $z^4 = -16$ over $\\mathbb{C}$.

**Solution:**
Write $-16 = 16(\\cos\\pi + i\\sin\\pi)$. Then $r^{1/4} = 16^{1/4} = 2$ and $\\theta_k = \\dfrac{\\pi + 2k\\pi}{4}$ for $k = 0, 1, 2, 3$:
- $k = 0$: $2\\bigl(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\bigr) = \\mathbf{\\sqrt{2} + i\\sqrt{2}}$
- $k = 1$: $2\\bigl(\\cos\\frac{3\\pi}{4} + i\\sin\\frac{3\\pi}{4}\\bigr) = \\mathbf{-\\sqrt{2} + i\\sqrt{2}}$
- $k = 2$: $2\\bigl(\\cos\\frac{5\\pi}{4} + i\\sin\\frac{5\\pi}{4}\\bigr) = \\mathbf{-\\sqrt{2} - i\\sqrt{2}}$
- $k = 3$: $2\\bigl(\\cos\\frac{7\\pi}{4} + i\\sin\\frac{7\\pi}{4}\\bigr) = \\mathbf{\\sqrt{2} - i\\sqrt{2}}$
Check: roots form a square on $|z| = 2$ and sum to $0$ ✓!

### Worked Example 3 — Expressing $\\cos 4\\theta$ via De Moivre
**Problem:** Express $\\cos 4\\theta$ strictly in terms of $\\cos\\theta$.

**Solution:**
$$\\cos 4\\theta + i\\sin 4\\theta = (\\cos\\theta + i\\sin\\theta)^4 = c^4 + 4ic^3s - 6c^2s^2 - 4ics^3 + s^4$$
Take the real part and replace $s^2 = 1 - c^2$:
$$\\cos 4\\theta = c^4 - 6c^2(1 - c^2) + (1 - c^2)^2 = c^4 - 6c^2 + 6c^4 + 1 - 2c^2 + c^4 = \\mathbf{8\\cos^4\\theta - 8\\cos^2\\theta + 1}$$

## 4. Common Mistakes & Exam Traps
1. **Using $\\arctan(b/a)$ blindly** for Quadrant II or III points! Remember: QII adds $+\\pi$, QIII subtracts $\\pi$.
2. **Writing $i^2 = +1$** during conjugation multiplication: $(a + bi)(a - bi) = a^2 + b^2$ (PLUS!).

## 5. Self-Check Practice Exercises
1. **Express $\\dfrac{3 + 4i}{1 - 2i}$ in $a + bi$ form.**
   - *Solution:* $\\dfrac{(3+4i)(1+2i)}{1 + 4} = \\dfrac{-5 + 10i}{5} = \\mathbf{-1 + 2i}$.`,
    keyEquations: [
      { label: 'Euler’s Formula', expression: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta, \\quad e^{i\\pi} + 1 = 0' },
      { label: 'De Moivre’s Theorem', expression: '[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)' },
    ],
    examTips: [
      'Always plot $(a, b)$ roughly on the Argand plane BEFORE computing $\\arg(z)$ — prevents 90% of sign errors!',
    ],
  },

  'mth101-t19': {
    estimatedMinutes: 60,
    objectives: [
      'Compute matrix products, transposes, determinants (2×2 and 3×3), minors, cofactors, and adjoints.',
      'Invert 3×3 matrices accurately via $A^{-1} = \\frac{1}{\\det A}\\operatorname{adj}(A)$ and verify $AA^{-1} = I$.',
      'Solve 3×3 linear systems using Cramer’s Rule and test linear independence of vectors via determinants.',
    ],
    fullNoteMarkdown: `## 1. Matrix Algebra & Determinant Properties
- Matrix multiplication $AB$ requires **cols($A$) = rows($B$)**; in general **$AB \\ne BA$**.
- Transpose of product: **$(AB)^T = B^T A^T$**; inverse of product: **$(AB)^{-1} = B^{-1} A^{-1}$**.
- **Determinant Laws (for $n \\times n$ matrices $A, B$):**
  1. $\\det(AB) = \\det(A)\\det(B)$, $\\det(A^T) = \\det(A)$, $\\det(kA) = k^n \\det(A)$.
  2. Swapping two rows multiplies $\\det$ by $-1$.
  3. Two identical or proportional rows $\\implies \\det = 0$ (**singular** — no inverse!).
  4. Adding a scalar multiple of one row to another **leaves $\\det$ unchanged**.

### Cofactor Sign Pattern ($3 \\times 3$)
$$\\begin{pmatrix} + & - & + \\\\ - & + & - \\\\ + & - & + \\end{pmatrix}, \\qquad C_{ij} = (-1)^{i+j} M_{ij}, \\qquad \\operatorname{adj}(A) = C^T$$
$$A^{-1} = \\frac{1}{\\det(A)}\\operatorname{adj}(A) \\quad (\\det A \\ne 0)$$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Complete $3 \\times 3$ Matrix Inverse
**Problem:** Find $A^{-1}$ for $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 3 \\\\ 1 & 1 & 2 \\end{pmatrix}$.

**Solution:**
1. **Determinant** (expand along Row 1):
   $$\\det(A) = 1(2 - 3) - 2(4 - 3) + 1(2 - 1) = -1 - 2 + 1 = \\mathbf{-2} \\ne 0$$
2. **Cofactor Matrix $C$:**
   - $C_{11} = +(2-3) = -1$, $C_{12} = -(4-3) = -1$, $C_{13} = +(2-1) = 1$
   - $C_{21} = -(4-1) = -3$, $C_{22} = +(2-1) = 1$, $C_{23} = -(1-2) = 1$
   - $C_{31} = +(6-1) = 5$, $C_{32} = -(3-2) = -1$, $C_{33} = +(1-4) = -3$
3. **Transpose to get Adjoint $\\operatorname{adj}(A) = C^T$:**
   $$A^{-1} = -\\frac{1}{2}\\begin{pmatrix} -1 & -3 & 5 \\\\ -1 & 1 & -1 \\\\ 1 & 1 & -3 \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{2} & \\frac{3}{2} & -\\frac{5}{2} \\\\ \\frac{1}{2} & -\\frac{1}{2} & \\frac{1}{2} \\\\ -\\frac{1}{2} & -\\frac{1}{2} & \\frac{3}{2} \\end{pmatrix}$$
4. **Verify Row 1 × Col 1:** $1(\\frac{1}{2}) + 2(\\frac{1}{2}) + 1(-\\frac{1}{2}) = 1$ ✓. Row 1 × Col 2: $\\frac{3}{2} - 1 - \\frac{1}{2} = 0$ ✓!

### Worked Example 2 — Solving a $3 \\times 3$ System via Cramer’s Rule
**Problem:** Solve: $x + 2y + z = 8$, $2x + y + 3z = 13$, $x + y + 2z = 9$.

**Solution:**
Using $A$ from Example 1, $D = \\det(A) = -2$.
- Replace Col 1 with $(8, 13, 9)^T$:
  $$D_x = \\det\\begin{pmatrix}8&2&1\\\\13&1&3\\\\9&1&2\\end{pmatrix} = 8(-1) - 2(-1) + 1(4) = -8 + 2 + 4 = -2 \\implies x = \\frac{-2}{-2} = \\mathbf{1}$$
- Replace Col 2:
  $$D_y = \\det\\begin{pmatrix}1&8&1\\\\2&13&3\\\\1&9&2\\end{pmatrix} = 1(-1) - 8(1) + 1(5) = -4 \\implies y = \\frac{-4}{-2} = \\mathbf{2}$$
- Replace Col 3:
  $$D_z = \\det\\begin{pmatrix}1&2&8\\\\2&1&13\\\\1&1&9\\end{pmatrix} = 1(-4) - 2(5) + 8(1) = -6 \\implies z = \\frac{-6}{-2} = \\mathbf{3}$$
Check: $1 + 4 + 3 = 8$ ✓, $2 + 2 + 9 = 13$ ✓, $1 + 2 + 6 = 9$ ✓!

### Worked Example 3 — Linear Dependence Test via Determinant
**Problem:** Find $k$ so that $\\vec{u} = (1, 2, -1)$, $\\vec{v} = (2, k, 3)$, $\\vec{w} = (3, 1, 2)$ are linearly dependent (coplanar).

**Solution:**
Vectors in $\\mathbb{R}^3$ are linearly dependent iff their determinant equals $0$:
$$\\det\\begin{pmatrix}1&2&-1\\\\2&k&3\\\\3&1&2\\end{pmatrix} = 1(2k - 3) - 2(4 - 9) - 1(2 - 3k) = 5k + 5 = 0 \\implies \\mathbf{k = -1}$$

## 3. Common Mistakes & Exam Traps
1. **Forgetting to transpose $C$ into $\\operatorname{adj}(A) = C^T$** — the #1 mark-losing mistake!
2. **Writing $\\det(kA) = k\\det(A)$:** Wrong! It is **$k^n \\det(A)$** for an $n \\times n$ matrix.

## 4. Self-Check Practice Exercises
1. **If $A$ is $3 \\times 3$ and $\\det(A) = 4$, find $\\det(2A^{-1})$.**
   - *Solution:* $2^3 \\cdot \\det(A^{-1}) = 8 \\cdot \\frac{1}{4} = \\mathbf{2}$.`,
    keyEquations: [
      { label: '3×3 Inverse', expression: 'A^{-1} = \\frac{1}{\\det(A)}C^T' },
      { label: 'Cramer’s Rule', expression: 'x_i = \\frac{\\det(A_i)}{\\det(A)} \\quad (\\det A \\ne 0)' },
      { label: 'Scalar Determinant Scaling', expression: '\\det(kA) = k^n \\det(A)' },
    ],
    examTips: [
      'Always verify at least **one diagonal ($=1$) and one off-diagonal ($=0$)** entry of $AA^{-1}$ before submitting your answer!',
    ],
  },
};
