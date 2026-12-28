import type { DeepTopicNote } from './mth101_part1';

export const MTH103_DEEP_PART2: Record<string, DeepTopicNote> = {
  'mth103-t07': {
    estimatedMinutes: 40,
    objectives: [
      'Define all six trigonometric ratios on the unit circle for any real angle (positive, negative, coterminal).',
      'Recall and derive exact special-angle values ($0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$) and use CAST reference angles.',
      'Solve multi-triangle bearing, elevation, and depression problems accurately.',
    ],
    fullNoteMarkdown: `## 1. Unit Circle Definitions & CAST Sign Map
On a circle of radius $r = \\sqrt{x^2 + y^2}$ centered at the origin, let $P(x, y)$ lie on the terminal arm of angle $\\theta$:
$$\\sin\\theta = \\frac{y}{r}, \\quad \\cos\\theta = \\frac{x}{r}, \\quad \\tan\\theta = \\frac{y}{x}, \\quad \\csc\\theta = \\frac{r}{y}, \\quad \\sec\\theta = \\frac{r}{x}, \\quad \\cot\\theta = \\frac{x}{y}$$
- **Quadrant I (A — All $+$):** $0^\\circ < \\theta < 90^\\circ$
- **Quadrant II (S — Sine/Cosec $+$):** $90^\\circ < \\theta < 180^\\circ$, ref $= 180^\\circ - \\theta$
- **Quadrant III (T — Tan/Cot $+$):** $180^\\circ < \\theta < 270^\\circ$, ref $= \\theta - 180^\\circ$
- **Quadrant IV (C — Cos/Sec $+$):** $270^\\circ < \\theta < 360^\\circ$, ref $= 360^\\circ - \\theta$

### Exact Values Reference Table
| $\\theta$ | $0^\\circ$ ($0$) | $30^\\circ$ ($\\frac{\\pi}{6}$) | $45^\\circ$ ($\\frac{\\pi}{4}$) | $60^\\circ$ ($\\frac{\\pi}{3}$) | $90^\\circ$ ($\\frac{\\pi}{2}$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $\\sin\\theta$ | $0$ | $\\frac{1}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{3}}{2}$ | $1$ |
| $\\cos\\theta$ | $1$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{1}{2}$ | $0$ |
| $\\tan\\theta$ | $0$ | $\\frac{\\sqrt{3}}{3}$ | $1$ | $\\sqrt{3}$ | undef. |

### Parity & Co-function Identities
- $\\sin(-\\theta) = -\\sin\\theta$, $\\cos(-\\theta) = \\cos\\theta$, $\\tan(-\\theta) = -\\tan\\theta$.
- $\\sin(90^\\circ - \\theta) = \\cos\\theta$, $\\cos(90^\\circ - \\theta) = \\sin\\theta$, $\\tan(90^\\circ - \\theta) = \\cot\\theta$.

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Exact Ratios From Quadrant Constraint
**Problem:** Given $\\tan\\theta = -\\dfrac{5}{12}$ and $\\sin\\theta > 0$, find exact values of $\\cos\\theta$, $\\csc\\theta$, and $\\dfrac{2\\sin\\theta - 3\\cos\\theta}{\\sin\\theta + \\cos\\theta}$.

**Solution:**
$\\tan\\theta < 0$ and $\\sin\\theta > 0 \\implies$ **Quadrant II** ($x < 0, y > 0$).
Choose $x = -12$, $y = 5 \\implies r = \\sqrt{(-12)^2 + 5^2} = 13$.
- $\\sin\\theta = \\frac{5}{13}$, $\\cos\\theta = -\\frac{12}{13}$, $\\csc\\theta = \\mathbf{\\frac{13}{5}}$.
- Expression:
  $$\\frac{2(5/13) - 3(-12/13)}{(5/13) + (-12/13)} = \\frac{10 + 36}{5 - 12} = \\mathbf{-\\frac{46}{7}}$$

### Worked Example 2 — Exact Evaluation of Large & Negative Angles
**Problem:** Find the exact value of $\\sin(750^\\circ) - \\cos(-240^\\circ) + \\tan\\left(\\dfrac{7\\pi}{6}\\right)$.

**Solution:**
- $\\sin(750^\\circ) = \\sin(750^\\circ - 720^\\circ) = \\sin(30^\\circ) = \\frac{1}{2}$.
- $\\cos(-240^\\circ) = \\cos(240^\\circ) = -\\cos(60^\\circ) = -\\frac{1}{2}$ (QIII).
- $\\tan(7\\pi/6) = \\tan(210^\\circ) = +\\tan(30^\\circ) = \\frac{\\sqrt{3}}{3}$ (QIII).
Combine: $\\frac{1}{2} - \\left(-\\frac{1}{2}\\right) + \\frac{\\sqrt{3}}{3} = \\mathbf{1 + \\frac{\\sqrt{3}}{3}}$.

## 3. Common Mistakes & Exam Traps
1. **Sign errors in Quadrants II, III, IV** when given only one ratio like $\\sin\\theta = 3/5$. Always check the specified interval!

## 4. Self-Check Practice Exercises
1. **If $\\sec\\theta = -\\sqrt{2}$ and $\\pi < \\theta < \\frac{3\\pi}{2}$, find $\\sin\\theta + \\tan\\theta$.**
   - *Solution:* $\\cos\\theta = -1/\\sqrt{2}$, QIII $\\implies \\sin\\theta = -1/\\sqrt{2}, \\tan\\theta = 1$. Sum $= \\mathbf{1 - \\frac{\\sqrt{2}}{2}}$.`,
    keyEquations: [
      { label: 'Reciprocal Ratios', expression: '\\csc\\theta=\\frac{1}{\\sin\\theta},\\; \\sec\\theta=\\frac{1}{\\cos\\theta},\\; \\cot\\theta=\\frac{1}{\\tan\\theta}' },
    ],
    examTips: [
      'Always determine the **quadrant FIRST** using CAST before taking square roots for missing trig ratios.',
    ],
  },

  'mth103-t08': {
    estimatedMinutes: 50,
    objectives: [
      'Prove and apply Pythagorean, compound, double-angle, half-angle, and sum-to-product identities.',
      'Evaluate exact trig expressions like $\\sin 15^\\circ$, $\\tan 75^\\circ$, and $\\cos(\\arcsin x + \\arccos y)$.',
    ],
    fullNoteMarkdown: `## 1. Master Trigonometric Identity Sheet
- **Pythagorean:** $\\sin^2 x + \\cos^2 x = 1$, $1 + \\tan^2 x = \\sec^2 x$, $1 + \\cot^2 x = \\csc^2 x$.
- **Power-Reduction:** $\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}$, $\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}$.
- **Product-to-Sum:**
  $$\\sin A\\cos B = \\frac{1}{2}[\\sin(A+B) + \\sin(A-B)], \\quad \\cos A\\cos B = \\frac{1}{2}[\\cos(A+B) + \\cos(A-B)]$$
  $$\\sin A\\sin B = \\frac{1}{2}[\\cos(A-B) - \\cos(A+B)]$$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Multi-Step Identity Proof
**Problem:** Prove $\\dfrac{1 + \\sin\\theta - \\cos\\theta}{1 + \\sin\\theta + \\cos\\theta} = \\tan\\left(\\dfrac{\\theta}{2}\\right)$.

**Solution:**
Use half-angle substitutions: $1 - \\cos\\theta = 2\\sin^2(\\theta/2)$, $1 + \\cos\\theta = 2\\cos^2(\\theta/2)$, $\\sin\\theta = 2\\sin(\\theta/2)\\cos(\\theta/2)$:
$$\\text{LHS} = \\frac{2\\sin^2(\\theta/2) + 2\\sin(\\theta/2)\\cos(\\theta/2)}{2\\cos^2(\\theta/2) + 2\\sin(\\theta/2)\\cos(\\theta/2)} = \\frac{2\\sin(\\theta/2)[\\sin(\\theta/2) + \\cos(\\theta/2)]}{2\\cos(\\theta/2)[\\cos(\\theta/2) + \\sin(\\theta/2)]} = \\mathbf{\\tan\\left(\\frac{\\theta}{2}\\right)} = \\text{RHS}.\\quad\\square$$

### Worked Example 2 — Exact Inverse Trig Compound Angle
**Problem:** Evaluate $\\cos\\!\\left(\\arcsin\\frac{3}{5} + \\arctan\\frac{5}{12}\\right)$ without a calculator.

**Solution:**
Let $\\alpha = \\arcsin(3/5)$ (QI): $\\sin\\alpha = \\frac{3}{5}, \\cos\\alpha = \\frac{4}{5}$.
Let $\\beta = \\arctan(5/12)$ (QI): $\\sin\\beta = \\frac{5}{13}, \\cos\\beta = \\frac{12}{13}$.
Apply $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$:
$$= \\left(\\frac{4}{5}\\right)\\left(\\frac{12}{13}\\right) - \\left(\\frac{3}{5}\\right)\\left(\\frac{5}{13}\\right) = \\frac{48 - 15}{65} = \\mathbf{\\frac{33}{65}}$$

### Worked Example 3 — Proving a Tangent Sum Identity
**Problem:** If $A + B + C = \\pi$ (angles of a triangle), prove $\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$.

**Solution:**
$A + B = \\pi - C \\implies \\tan(A + B) = \\tan(\\pi - C) = -\\tan C$.
$$\\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B} = -\\tan C \\implies \\tan A + \\tan B = -\\tan C + \\tan A\\tan B\\tan C$$
Rearranging gives $\\mathbf{\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C}$. $\\square$

## 3. Common Mistakes & Exam Traps
1. **Working both sides separately** incorrectly during a proof — start cleanly from one side (usually the messier side) and transform strictly into the other.

## 4. Self-Check Practice Exercises
1. **Simplify $\\dfrac{\\sin 2x}{1 + \\cos 2x}$.**
   - *Solution:* $\\dfrac{2\\sin x\\cos x}{2\\cos^2 x} = \\mathbf{\\tan x}$.`,
    keyEquations: [
      { label: 'Power Reduction', expression: '\\cos^2 x = \\frac{1+\\cos 2x}{2}, \\quad \\sin^2 x = \\frac{1-\\cos 2x}{2}' },
      { label: 'Double Angle Tangent', expression: '\\tan 2x = \\frac{2\\tan x}{1 - \\tan^2 x}' },
    ],
    examTips: [
      'Whenever you see $1 - \\cos\\theta$ or $1 + \\cos\\theta$, immediately think **half-angle formulas** $2\\sin^2(\\theta/2)$ or $2\\cos^2(\\theta/2)$!',
    ],
  },

  'mth103-t09': {
    estimatedMinutes: 45,
    objectives: [
      'Solve linear, quadratic, multiple-angle, and factorable trigonometric equations on finite intervals.',
      'Write complete general solutions for $\\sin\\theta, \\cos\\theta, \\tan\\theta$ equations.',
      'Solve harmonic equations $a\\cos\\theta + b\\sin\\theta = c$ and detect "no solution" cases ($|c| > R$).',
    ],
    fullNoteMarkdown: `## 1. General Solutions Table ($n \\in \\mathbb{Z}$)
| Equation | General Solution (Radians) | General Solution (Degrees) |
| :--- | :--- | :--- |
| $\\sin\\theta = \\sin\\alpha$ | $\\theta = n\\pi + (-1)^n\\alpha$ | $\\theta = 180^\\circ n + (-1)^n\\alpha$ |
| $\\cos\\theta = \\cos\\alpha$ | $\\theta = 2n\\pi \\pm \\alpha$ | $\\theta = 360^\\circ n \\pm \\alpha$ |
| $\\tan\\theta = \\tan\\alpha$ | $\\theta = n\\pi + \\alpha$ | $\\theta = 180^\\circ n + \\alpha$ |

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Quadratic in Trig Function Requiring Identity Substitution
**Problem:** Solve $2\\cos^2\\theta + 3\\sin\\theta = 3$ for $0^\\circ \\le \\theta \\le 360^\\circ$.

**Solution:**
Replace $\\cos^2\\theta = 1 - \\sin^2\\theta$:
$$2(1 - \\sin^2\\theta) + 3\\sin\\theta = 3 \\implies 2\\sin^2\\theta - 3\\sin\\theta + 1 = 0$$
$$(2\\sin\\theta - 1)(\\sin\\theta - 1) = 0$$
- $\\sin\\theta = \\frac{1}{2} \\implies \\mathbf{\\theta = 30^\\circ,\\; 150^\\circ}$.
- $\\sin\\theta = 1 \\implies \\mathbf{\\theta = 90^\\circ}$.
Complete solution set: $\\mathbf{\\{30^\\circ, 90^\\circ, 150^\\circ\\}}$.

### Worked Example 2 — Multiple-Angle Equation with Phase Shift
**Problem:** Solve $\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) = -\\dfrac{\\sqrt{2}}{2}$ for $0 \\le x \\le 2\\pi$.

**Solution:**
Let $u = 2x - \\frac{\\pi}{3}$. Range of $u$: $-\\dfrac{\\pi}{3} \\le u \\le \\dfrac{11\\pi}{3}$.
Base angles where $\\cos u = -\\frac{\\sqrt{2}}{2}$: $u = \\frac{3\\pi}{4}, \\frac{5\\pi}{4}$ (plus $2\\pi$):
$$u = \\frac{3\\pi}{4},\\; \\frac{5\\pi}{4},\\; \\frac{11\\pi}{4},\\; \\frac{13\\pi}{4}$$
Solve $x = \\dfrac{u + \\pi/3}{2}$:
- $x = \\mathbf{\\frac{13\\pi}{24},\\; \\frac{19\\pi}{24},\\; \\frac{37\\pi}{24},\\; \\frac{43\\pi}{24}}$ (all inside $[0, 2\\pi]$!).

### Worked Example 3 — Avoiding Root Loss When Factoring
**Problem:** Solve $\\sin 3x = \\sin x$ on $[0, \\pi]$.

**Solution:**
Do **NOT** cancel $\\sin x$! Move to one side and apply sum-to-product:
$$\\sin 3x - \\sin x = 0 \\implies 2\\cos 2x\\sin x = 0$$
- $\\sin x = 0 \\implies x = \\mathbf{0,\\; \\pi}$.
- $\\cos 2x = 0$ ($0 \\le 2x \\le 2\\pi$) $\\implies 2x = \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\implies x = \\mathbf{\\frac{\\pi}{4},\\; \\frac{3\\pi}{4}}$.
Complete set: $\\mathbf{\\left\\{0,\\; \\frac{\\pi}{4},\\; \\frac{3\\pi}{4},\\; \\pi\\right\\}}$.

## 3. Common Mistakes & Exam Traps
1. **Forgetting to adjust the interval** for $u = kx + \\phi$ before reading solutions — loses half the roots!
2. **Squaring trig equations** without checking final roots in the *original* equation (introduces extraneous quadrant roots).

## 4. Self-Check Practice Exercises
1. **Find all solutions of $\\sqrt{3}\\tan 2\\theta = 1$ for $0^\\circ \\le \\theta \\le 180^\\circ$.**
   - *Solution:* $\\tan 2\\theta = 1/\\sqrt{3}$ on $[0^\\circ, 360^\\circ] \\implies 2\\theta = 30^\\circ, 210^\\circ \\implies \\mathbf{\\theta = 15^\\circ, 105^\\circ}$.`,
    keyEquations: [
      { label: 'Harmonic Bound', expression: '|a\\cos\\theta + b\\sin\\theta| \\le \\sqrt{a^2 + b^2}' },
    ],
    examTips: [
      'Always substitute $u = kx + \\phi$ and compute the **exact transformed interval** before listing angles.',
    ],
  },

  'mth103-t10': {
    estimatedMinutes: 35,
    objectives: [
      'Convert degrees–minutes–seconds and radians accurately.',
      'Compute arc lengths, sector areas, chord lengths, circular segment areas, and overlapping-circle areas.',
      'Apply small-angle approximations ($\\sin\\theta \\approx \\theta, \\cos\\theta \\approx 1 - \\theta^2/2, \\tan\\theta \\approx \\theta$).',
    ],
    fullNoteMarkdown: `## 1. Radian Geometry & Small-Angle Approximations
One **radian** is the central angle subtended by an arc equal in length to the radius ($\\pi\\,\\text{rad} = 180^\\circ$, $1\\,\\text{rad} \\approx 57.2958^\\circ$).

| Quantity | Formula ($\\theta$ strictly in **radians**!) |
| :--- | :--- |
| Arc length | $s = r\\theta$ |
| Sector area | $A_{\\text{sector}} = \\dfrac{1}{2}r^2\\theta = \\dfrac{1}{2}rs$ |
| Chord length | $c = 2r\\sin\\left(\\dfrac{\\theta}{2}\\right)$ |
| Minor segment area | $A_{\\text{seg}} = \\dfrac{1}{2}r^2(\\theta - \\sin\\theta)$ |
| Angular speed | $\\omega = \\dfrac{\\theta}{t}$, linear speed $v = r\\omega$ |

### Small-Angle Approximations ($|\\theta| \\ll 1\\,\\text{rad}$)
$$\\sin\\theta \\approx \\theta, \\qquad \\tan\\theta \\approx \\theta, \\qquad \\cos\\theta \\approx 1 - \\frac{\\theta^2}{2}$$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Perimeter & Segment Area of a Circular Tank Cross-Section
**Problem:** A cylindrical pipe of radius $r = 10\\,\\text{cm}$ carries water such that the chord width of the water surface is $10\\sqrt{3}\\,\\text{cm}$ (less than half full). Find the water’s cross-sectional area and wetted perimeter.

**Solution:**
1. Find central angle $\\theta$:
   $$c = 2r\\sin(\\theta/2) \\implies 10\\sqrt{3} = 20\\sin(\\theta/2) \\implies \\sin(\\theta/2) = \\frac{\\sqrt{3}}{2}$$
   Hence $\\theta/2 = \\frac{\\pi}{3} \\implies \\mathbf{\\theta = \\frac{2\\pi}{3}\\,\\text{rad}}$ ($120^\\circ$).
2. Wetted perimeter (arc length):
   $$s = r\\theta = 10 \\times \\frac{2\\pi}{3} = \\mathbf{\\frac{20\\pi}{3} \\approx 20.94\\,\\text{cm}}$$
3. Cross-sectional area (minor segment):
   $$A = \\frac{1}{2}(10)^2\\left(\\frac{2\\pi}{3} - \\sin\\frac{2\\pi}{3}\\right) = 50\\left(\\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right) \\approx 50(2.0944 - 0.8660) = \\mathbf{61.42\\,\\text{cm}^2}$$

### Worked Example 2 — Small-Angle Approximation Error
**Problem:** Estimate $\\dfrac{\\sin\\theta\\tan 2\\theta}{1 - \\cos 3\\theta}$ for small $\\theta \\ne 0$ (in radians).

**Solution:**
Substitute $\\sin\\theta \\approx \\theta$, $\\tan 2\\theta \\approx 2\\theta$, $1 - \\cos 3\\theta \\approx \\frac{(3\\theta)^2}{2} = \\frac{9}{2}\\theta^2$:
$$\\frac{\\theta(2\\theta)}{\\frac{9}{2}\\theta^2} = \\mathbf{\\frac{4}{9}}$$

## 3. Common Mistakes & Exam Traps
1. **Using degrees inside $s = r\\theta$ or $\\frac{1}{2}r^2(\\theta - \\sin\\theta)$** — ALWAYS convert to radians first!

## 4. Self-Check Practice Exercises
1. **A belt drives a pulley of radius $0.25\\,\\text{m}$ at $120\\,\\text{rpm}$. Find the belt’s linear speed.**
   - *Solution:* $\\omega = 120 \\times \\frac{2\\pi}{60} = 4\\pi\\,\\text{rad/s}$. $v = r\\omega = 0.25(4\\pi) = \\mathbf{\\pi \\approx 3.14\\,\\text{m/s}}$.`,
    keyEquations: [
      { label: 'Minor Segment Area', expression: 'A_{\\text{seg}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)' },
      { label: 'Linear–Angular Speed', expression: 'v = r\\omega' },
    ],
    examTips: [
      'Even a single degree inside $A = \\frac{1}{2}r^2\\theta$ ruins the entire answer — always convert degrees by multiplying by $\\frac{\\pi}{180}$!',
    ],
  },

  'mth103-t11': {
    estimatedMinutes: 50,
    objectives: [
      'Distinguish scalars, free vectors, bound vectors, position vectors, null vectors, and unit vectors rigorously.',
      'Prove geometric vector identities using closed vector polygons and scalar multiplication.',
      'Test collinearity of points and parallelism of vectors cleanly.',
    ],
    fullNoteMarkdown: `## 1. Complete Vector Classification & Algebra
A **scalar** has magnitude only (e.g., mass, temperature, energy, distance). A **vector** has **both magnitude and direction** and obeys the **Triangle/Parallelogram Law of Addition** (e.g., displacement, velocity, force, momentum, electric field).

| Vector Type | Definition | Algebraic Test |
| :--- | :--- | :--- |
| **Zero (Null) Vector $\\vec{0}$** | Magnitude $0$, arbitrary direction | $\\vec{a} + (-\\vec{a}) = \\vec{0}$, $\\vec{AA} = \\vec{0}$ |
| **Unit Vector $\\hat{a}$** | Magnitude $1$ along $\\vec{a}$ | $\\hat{a} = \\vec{a}/|\\vec{a}|$ ($|\\vec{a}| \\ne 0$) |
| **Equal Vectors** | Same magnitude AND same direction | $\\vec{a} = \\vec{b}$ (independent of starting point) |
| **Opposite / Negative** | Same magnitude, reversed direction | $\\vec{BA} = -\\vec{AB}$ |
| **Collinear / Parallel** | Lie along parallel lines | $\\vec{b} = \\lambda\\vec{a}$ for some scalar $\\lambda \\ne 0$ |
| **Position Vector** | Vector from fixed origin $O$ to point $A$ | $\\vec{r}_A = \\vec{OA}$; $\\vec{AB} = \\vec{OB} - \\vec{OA}$ |

### Linear Combination & Independence
Two non-zero, non-parallel vectors $\\vec{a}, \\vec{b}$ in a plane are **linearly independent**:
$$\\lambda\\vec{a} + \\mu\\vec{b} = \\vec{0} \\iff \\lambda = 0 \\text{ and } \\mu = 0$$
Consequence: if $\\alpha\\vec{a} + \\beta\\vec{b} = \\gamma\\vec{a} + \\delta\\vec{b}$, then **$\\alpha = \\gamma$ AND $\\beta = \\delta$**!

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Proving Collinearity & Exact Ratio via Position Vectors
**Problem:** Points $A, B, C$ have position vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + \\hat{k}$, $\\vec{b} = \\hat{i} + 2\\hat{j} - 3\\hat{k}$, and $\\vec{c} = 4\\hat{i} - 7\\hat{j} + 9\\hat{k}$. Show that $A, B, C$ are collinear and find the ratio $AB : BC$.

**Solution:**
- $\\vec{AB} = \\vec{b} - \\vec{a} = (-1, 3, -4)$.
- $\\vec{BC} = \\vec{c} - \\vec{b} = (3, -9, 12) = \\mathbf{-3}(-1, 3, -4) = -3\\vec{AB}$.
Since $\\vec{BC}$ is a scalar multiple of $\\vec{AB}$ and both share point $B$, points **$A, B, C$ are collinear**!
Since $\\lambda = -3 < 0$, $B$ lies *outside* segment $AC$ (specifically $A$ lies between $B$ and $C$): $|AB| : |BC| = \\mathbf{1 : 3}$.

### Worked Example 2 — Proving the Midpoint Theorem via Vector Algebra
**Problem:** In $\\triangle ABC$, let $D$ and $E$ be the midpoints of $AB$ and $AC$ respectively. Prove using vectors that $DE \\parallel BC$ and $|DE| = \\frac{1}{2}|BC|$.

**Solution:**
Set origin at $A$, so $\\vec{AB} = \\vec{b}$ and $\\vec{AC} = \\vec{c}$.
Then $\\vec{AD} = \\frac{1}{2}\\vec{b}$ and $\\vec{AE} = \\frac{1}{2}\\vec{c}$.
Compute $\\vec{DE}$:
$$\\vec{DE} = \\vec{AE} - \\vec{AD} = \\frac{1}{2}\\vec{c} - \\frac{1}{2}\\vec{b} = \\frac{1}{2}(\\vec{c} - \\vec{b}) = \\mathbf{\\frac{1}{2}\\vec{BC}}$$
Therefore $\\vec{DE}$ is parallel to $\\vec{BC}$ and $|DE| = \\frac{1}{2}|BC|$. $\\square$

### Worked Example 3 — Solving for Scalars Using Linear Independence
**Problem:** Given non-parallel vectors $\\vec{a}, \\vec{b}$ and $(2x - y)\\vec{a} + (x + 3y)\\vec{b} = 5\\vec{a} - 4\\vec{b}$, find $x$ and $y$.

**Solution:**
Equate coefficients of independent vectors $\\vec{a}$ and $\\vec{b}$:
$$2x - y = 5, \\qquad x + 3y = -4$$
From first: $y = 2x - 5$. Substitute into second: $x + 3(2x - 5) = -4 \\implies 7x = 11 \\implies \\mathbf{x = \\frac{11}{7},\\; y = -\\frac{13}{7}}$.

## 3. Common Mistakes & Exam Traps
1. **Saying "speed is a vector":** Speed is scalar; **velocity** is vector!
2. **Writing $\\vec{AB} = \\vec{OA} - \\vec{OB}$:** Backwards! Always **Head minus Tail**: $\\vec{AB} = \\vec{OB} - \\vec{OA}$.

## 4. Self-Check Practice Exercises
1. **Show that $\\vec{AB} + \\vec{BC} + \\vec{CD} + \\vec{DA} = \\vec{0}$ for any quadrilateral $ABCD$.**
   - *Solution:* $(\\vec{b}-\\vec{a}) + (\\vec{c}-\\vec{b}) + (\\vec{d}-\\vec{c}) + (\\vec{a}-\\vec{d}) = \\vec{0}$. $\\square$`,
    keyEquations: [
      { label: 'Head–Tail Displacement', expression: '\\vec{AB} = \\vec{OB} - \\vec{OA}' },
      { label: 'Unit Vector', expression: '\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}' },
    ],
    examTips: [
      'Check all 6 digitized handwritten intro slides attached inside this topic for exact notebook proofs & diagrams!',
    ],
  },

  'mth103-t12': {
    estimatedMinutes: 50,
    objectives: [
      'Apply the Triangle, Parallelogram, and Polygon laws of vector addition and subtraction with exact magnitude/angle formulas.',
      'Prove the commutative, associative, and distributive laws of vector algebra.',
      'Solve centroid, median, diagonal, and relative-velocity vector geometry problems.',
    ],
    fullNoteMarkdown: `## 1. Addition, Subtraction & Law of Cosines
For vectors $\\vec{a}$ and $\\vec{b}$ with angle $\\theta$ between their tails:
- **Resultant Magnitude (Parallelogram Law):**
  $$|\\vec{a} + \\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 + 2|\\vec{a}||\\vec{b}|\\cos\\theta}$$
- **Difference Magnitude:**
  $$|\\vec{a} - \\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 - 2|\\vec{a}||\\vec{b}|\\cos\\theta}$$
- **Direction $\\alpha$ of $\\vec{a} + \\vec{b}$ from $\\vec{a}$:** $\\tan\\alpha = \\dfrac{|\\vec{b}|\\sin\\theta}{|\\vec{a}| + |\\vec{b}|\\cos\\theta}$.
- **Vector Triangle Inequality:** $\\bigl||\\vec{a}| - |\\vec{b}|\\bigr| \\le |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$.

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Proving Medians of a Triangle Are Concurrent at the Centroid ($2:1$)
**Problem:** In $\\triangle ABC$, prove that the three medians meet at a single point $G$ dividing each median in the ratio $2:1$ from the vertex.

**Solution:**
Let position vectors of $A, B, C$ be $\\vec{a}, \\vec{b}, \\vec{c}$. Midpoint of $BC$ is $D$ with $\\vec{d} = \\frac{\\vec{b} + \\vec{c}}{2}$.
Find the point $G_1$ dividing $AD$ in ratio $2:1$:
$$\\vec{g}_1 = \\frac{1\\cdot\\vec{a} + 2\\cdot\\vec{d}}{2 + 1} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}$$
By exact symmetry, the point dividing median $BE$ in ratio $2:1$ is $\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}$, and for median $CF$ is also $\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}$!
Since all three coincide at $G\\left(\\frac{\\vec{a}+\\vec{b}+\\vec{c}}{3}\\right)$, the medians are concurrent and trisect each other! $\\square$

### Worked Example 2 — Force Resultant at an Obtuse Angle
**Problem:** Two forces of magnitudes $12\\,\\text{N}$ and $8\\,\\text{N}$ act on a particle at $120^\\circ$ to each other. Find the exact magnitude and angle of their resultant with the $12\\,\\text{N}$ force.

**Solution:**
$$R = \\sqrt{12^2 + 8^2 + 2(12)(8)\\cos 120^\\circ} = \\sqrt{144 + 64 + 192(-0.5)} = \\sqrt{208 - 96} = \\sqrt{112} = \\mathbf{4\\sqrt{7} \\approx 10.58\\,\\text{N}}$$
Direction from $12\\,\\text{N}$ force:
$$\\tan\\alpha = \\frac{8\\sin 120^\\circ}{12 + 8\\cos 120^\\circ} = \\frac{4\\sqrt{3}}{12 - 4} = \\frac{\\sqrt{3}}{2} \\implies \\mathbf{\\alpha = \\arctan\\left(\\frac{\\sqrt{3}}{2}\\right) \\approx 40.89^\\circ}$$

### Worked Example 3 — Parallelogram Diagonals Property Proof
**Problem:** Prove that for ANY parallelogram with sides $\\vec{a}$ and $\\vec{b}$, the sum of the squares of the diagonals equals the sum of the squares of all four sides (Parallelogram Law).

**Solution:**
The two diagonals are $\\vec{d}_1 = \\vec{a} + \\vec{b}$ and $\\vec{d}_2 = \\vec{a} - \\vec{b}$. Expand using dot products:
$$|\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = (|\\vec{a}|^2 + 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2) + (|\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2) = 2|\\vec{a}|^2 + 2|\\vec{b}|^2.\\quad\\square$$

## 3. Common Mistakes & Exam Traps
1. **Using a MINUS sign inside $|\\vec{a} + \\vec{b}|$:** The parallelogram law uses **$+2ab\\cos\\theta$** (head-to-tail triangle law interior angle is $180^\\circ - \\theta$, whose cosine flips sign!).

## 4. Self-Check Practice Exercises
1. **If $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$, prove $\\vec{a} \\perp \\vec{b}$.**
   - *Solution:* Square both sides: $2\\vec{a}\\cdot\\vec{b} = -2\\vec{a}\\cdot\\vec{b} \\implies 4\\vec{a}\\cdot\\vec{b} = 0 \\implies \\vec{a} \\perp \\vec{b}$. $\\square$`,
    keyEquations: [
      { label: 'Parallelogram Law Magnitude', expression: '|\\vec{a}+\\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 + 2|\\vec{a}||\\vec{b}|\\cos\\theta}' },
      { label: 'Centroid Position Vector', expression: '\\vec{g} = \\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}' },
    ],
    examTips: [
      'Always distinguish between the **tail-to-tail angle $\\theta$** (parallelogram law, $+2ab\\cos\\theta$) and the **head-to-tail interior angle $\\phi = 180^\\circ - \\theta$** (cosine rule, $-2ab\\cos\\phi$).',
    ],
  },
};
