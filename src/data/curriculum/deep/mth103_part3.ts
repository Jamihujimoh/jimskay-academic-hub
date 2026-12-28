import type { DeepTopicNote } from './mth101_part1';

export const MTH103_DEEP_PART3: Record<string, DeepTopicNote> = {
  'mth103-t13': {
    estimatedMinutes: 60,
    objectives: [
      'Resolve 2D and 3D vectors into orthogonal $\\hat{i}, \\hat{j}, \\hat{k}$ components and compute direction cosines.',
      'Evaluate scalar (dot) products, vector projections, cross products, triangle/parallelogram areas, and scalar triple products.',
      'Solve multi-part vector geometry exam problems matching all digitized handwritten slides.',
    ],
    fullNoteMarkdown: `## 1. 3D Components, Direction Cosines & Products
For $\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}$ and $\\vec{b} = b_1\\hat{i} + b_2\\hat{j} + b_3\\hat{k}$:
- **Modulus:** $|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$.
- **Direction Cosines:** $\\cos\\alpha = \\frac{a_1}{|\\vec{a}|},\\; \\cos\\beta = \\frac{a_2}{|\\vec{a}|},\\; \\cos\\gamma = \\frac{a_3}{|\\vec{a}|}$ with **$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$**.
- **Dot (Scalar) Product:**
  $$\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\\vec{a}||\\vec{b}|\\cos\\theta$$
  - Perpendicularity test: $\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$.
  - Scalar projection of $\\vec{a}$ onto $\\vec{b}$: $\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$.
  - Vector projection of $\\vec{a}$ onto $\\vec{b}$: $\\left(\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$.
- **Cross (Vector) Product:**
  $$\\vec{a}\\times\\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\qquad |\\vec{a}\\times\\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta$$
  - Area of parallelogram $= |\\vec{a}\\times\\vec{b}|$; Area of triangle $= \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$.
  - Volume of parallelepiped $= |\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})|$.

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Complete 3D Component, Angle & Projection Analysis
**Problem:** Given $\\vec{a} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}$ and $\\vec{b} = \\hat{i} + 2\\hat{j} - 2\\hat{k}$, find: (a) direction cosines of $\\vec{a}$, (b) angle between $\\vec{a}$ and $\\vec{b}$, (c) vector projection of $\\vec{a}$ onto $\\vec{b}$, (d) a unit vector perpendicular to both $\\vec{a}$ and $\\vec{b}$.

**Solution:**
- **(a)** $|\\vec{a}| = \\sqrt{4 + 9 + 36} = 7$. Direction cosines: $\\mathbf{\\left(\\frac{2}{7}, -\\frac{3}{7}, \\frac{6}{7}\\right)}$.
  Check: $\\frac{4 + 9 + 36}{49} = 1$ ✓.
- **(b)** $|\\vec{b}| = \\sqrt{1 + 4 + 4} = 3$. Dot product: $\\vec{a}\\cdot\\vec{b} = 2 - 6 - 12 = -16$.
  $$\\cos\\theta = \\frac{-16}{7 \\times 3} = -\\frac{16}{21} \\implies \\mathbf{\\theta = \\arccos\\left(-\\frac{16}{21}\\right) \\approx 139.63^\\circ}$$
- **(c)** Vector projection of $\\vec{a}$ onto $\\vec{b}$:
  $$\\text{proj}_{\\vec{b}}\\vec{a} = \\frac{-16}{3^2}(\\hat{i} + 2\\hat{j} - 2\\hat{k}) = \\mathbf{-\\frac{16}{9}\\hat{i} - \\frac{32}{9}\\hat{j} + \\frac{32}{9}\\hat{k}}$$
- **(d)** Cross product:
  $$\\vec{a}\\times\\vec{b} = \\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\2&-3&6\\\\1&2&-2\\end{vmatrix} = (6-12)\\hat{i} - (-4-6)\\hat{j} + (4+3)\\hat{k} = -6\\hat{i} + 10\\hat{j} + 7\\hat{k}$$
  Magnitude: $\\sqrt{36 + 100 + 49} = \\sqrt{185}$.
  Unit perpendicular vector: $\\mathbf{\\pm\\frac{1}{\\sqrt{185}}(-6\\hat{i} + 10\\hat{j} + 7\\hat{k})}$.

### Worked Example 2 — Exact Area of a 3D Triangle
**Problem:** Find the area of $\\triangle ABC$ with vertices $A(1, 0, 2)$, $B(2, 2, 1)$, $C(0, 1, 4)$.

**Solution:**
- $\\vec{AB} = (1, 2, -1)$, $\\vec{AC} = (-1, 1, 2)$.
- $\\vec{AB}\\times\\vec{AC} = (4 - (-1))\\hat{i} - (2 - 1)\\hat{j} + (1 - (-2))\\hat{k} = 5\\hat{i} - \\hat{j} + 3\\hat{k}$.
- Area $= \\frac{1}{2}\\sqrt{25 + 1 + 9} = \\mathbf{\\frac{\\sqrt{35}}{2}}$ sq. units.

## 3. Common Mistakes & Exam Traps
1. **Forgetting the minus sign on the $\\hat{j}$-component** when expanding the $3\\times 3$ cross product determinant!
2. **Projecting $\\vec{a}$ onto $\\vec{b}$ using $|\\vec{a}|$ in the denominator** — ALWAYS divide by the vector you are projecting **onto** ($|\\vec{b}|$)!

## 4. Self-Check Practice Exercises
1. **Find the angle between a cube’s body diagonal and an adjacent edge.**
   - *Solution:* $\\vec{d} = (1, 1, 1)$, $\\vec{e} = (1, 0, 0) \\implies \\cos\\theta = 1/\\sqrt{3} \\implies \\mathbf{\\theta \\approx 54.74^\\circ}$.`,
    keyEquations: [
      { label: 'Direction Cosine Identity', expression: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1' },
      { label: 'Vector Projection', expression: '\\operatorname{proj}_{\\vec{b}}\\vec{a} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}' },
    ],
    examTips: [
      'All **9 digitized handwritten component & worked-example slides** are attached directly inside this topic — use **Split** view to compare the original handwriting with the typeset equations!',
    ],
  },

  'mth103-t14': {
    estimatedMinutes: 50,
    objectives: [
      'Evaluate algebraic, conjugate-rationalized, trigonometric, infinite, and indeterminate ($0/0, \\infty/\\infty$) limits.',
      'Apply left-hand and right-hand limits to test continuity and classify discontinuities.',
      'Use L’Hôpital’s Rule cleanly when appropriate.',
    ],
    fullNoteMarkdown: `## 1. Limit Laws, Standard Limits & Continuity
A limit $\\lim_{x \\to a} f(x) = L$ exists iff **both one-sided limits exist and agree**:
$$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L$$
A function is **continuous at $x = a$** iff: (1) $f(a)$ is defined, (2) $\\lim_{x \\to a} f(x)$ exists, and (3) $\\lim_{x \\to a} f(x) = f(a)$.

### Essential Standard Limits ($x$ in radians!)
$$\\lim_{x \\to 0}\\frac{\\sin(kx)}{x} = k, \\quad \\lim_{x \\to 0}\\frac{\\tan(kx)}{x} = k, \\quad \\lim_{x \\to 0}\\frac{1 - \\cos x}{x^2} = \\frac{1}{2}, \\quad \\lim_{x \\to \\infty}\\left(1 + \\frac{k}{x}\\right)^x = e^k$$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Surd Conjugate Rationalization Limit
**Problem:** Evaluate $\\lim_{x \\to 0} \\dfrac{\\sqrt{x + 9} - 3}{x}$.

**Solution:**
Direct substitution gives $0/0$. Multiply top and bottom by $(\\sqrt{x + 9} + 3)$:
$$\\lim_{x \\to 0} \\frac{(x + 9) - 9}{x(\\sqrt{x + 9} + 3)} = \\lim_{x \\to 0} \\frac{1}{\\sqrt{x + 9} + 3} = \\frac{1}{3 + 3} = \\mathbf{\\frac{1}{6}}$$

### Worked Example 2 — Limit at Infinity With Square Root
**Problem:** Evaluate $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 6x} - x\\right)$.

**Solution:**
Form is $\\infty - \\infty$. Rationalize:
$$\\lim_{x \\to \\infty} \\frac{(x^2 + 6x) - x^2}{\\sqrt{x^2 + 6x} + x} = \\lim_{x \\to \\infty} \\frac{6x}{x\\sqrt{1 + 6/x} + x} = \\lim_{x \\to \\infty} \\frac{6}{\\sqrt{1 + 6/x} + 1} = \\frac{6}{1 + 1} = \\mathbf{3}$$

### Worked Example 3 — Trigonometric Limit & Piecewise Continuity Parameter
**Problem:** (a) Evaluate $\\lim_{x \\to 0} \\dfrac{1 - \\cos 4x}{x\\sin 2x}$.
(b) Find $k$ making $f(x) = \\begin{cases} \\dfrac{x^2 - 9}{x - 3}, & x \\ne 3 \\\\ k, & x = 3 \\end{cases}$ continuous at $x = 3$.

**Solution:**
- **(a)** Rewrite $1 - \\cos 4x = 2\\sin^2 2x$:
  $$\\lim_{x \\to 0} \\frac{2\\sin^2 2x}{x\\sin 2x} = \\lim_{x \\to 0} 2\\cdot\\frac{\\sin 2x}{x} = 2 \\cdot 2 = \\mathbf{4}$$
- **(b)** $\\lim_{x \\to 3} \\dfrac{(x-3)(x+3)}{x-3} = 6 \\implies \\mathbf{k = 6}$.

## 3. Common Mistakes & Exam Traps
1. **Applying L’Hôpital’s Rule when the form is NOT $0/0$ or $\\infty/\\infty$!** Always verify indeterminate form first.
2. **Writing $\\lim_{x \\to -\\infty} \\sqrt{x^2} = x$:** Wrong! It is $|x| = -x$ for negative $x$!

## 4. Self-Check Practice Exercises
1. **Evaluate $\\lim_{x \\to 0} \\dfrac{\\sin 5x}{\\tan 3x}$.**
   - *Solution:* $\\dfrac{5x}{3x} = \\mathbf{\\frac{5}{3}}$.`,
    keyEquations: [
      { label: 'Fundamental Trig Limits', expression: '\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1, \\quad \\lim_{x\\to 0}\\frac{1-\\cos x}{x^2} = \\frac{1}{2}' },
      { label: 'L’Hôpital’s Rule', expression: '\\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f\'(x)}{g\'(x)} \\quad (0/0\\text{ or }\\infty/\\infty)' },
    ],
    examTips: [
      'Always test left-hand and right-hand limits separately whenever a function involves $|x|$, step functions, or piecewise branches.',
    ],
  },

  'mth103-t15': {
    estimatedMinutes: 60,
    objectives: [
      'Differentiate from first principles and master power, product, quotient, and chain rules.',
      'Differentiate implicit relations, logarithmic expressions (logarithmic differentiation), and parametric curves.',
      'Compute higher-order derivatives accurately.',
    ],
    fullNoteMarkdown: `## 1. Complete Differentiation Rules & Table
$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$

| Function $y$ | $dy/dx$ | Function $y$ | $dy/dx$ |
| :--- | :--- | :--- | :--- |
| $x^n$ | $nx^{n-1}$ | $e^{kx}$ | $ke^{kx}$ |
| $a^x$ | $a^x \\ln a$ | $\\ln x$ | $1/x$ |
| $\\sin x$ | $\\cos x$ | $\\cos x$ | $-\\sin x$ |
| $\\tan x$ | $\\sec^2 x$ | $\\cot x$ | $-\\csc^2 x$ |
| $\\sec x$ | $\\sec x\\tan x$ | $\\csc x$ | $-\\csc x\\cot x$ |
| $\\arcsin x$ | $1/\\sqrt{1-x^2}$ | $\\arctan x$ | $1/(1+x^2)$ |

- **Product Rule:** $(uv)' = u'v + uv'$
- **Quotient Rule:** $(u/v)' = \\dfrac{u'v - uv'}{v^2}$
- **Chain Rule:** $\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$
- **Parametric:** $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$, $\\quad \\dfrac{d^2y}{dx^2} = \\dfrac{\\frac{d}{dt}(dy/dx)}{dx/dt}$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — First Principles Derivative of $\\sqrt{x}$
**Problem:** Differentiate $f(x) = \\sqrt{x}$ ($x > 0$) from first principles.

**Solution:**
$$f'(x) = \\lim_{h \\to 0}\\frac{\\sqrt{x+h} - \\sqrt{x}}{h} \\cdot \\frac{\\sqrt{x+h} + \\sqrt{x}}{\\sqrt{x+h} + \\sqrt{x}} = \\lim_{h \\to 0}\\frac{h}{h(\\sqrt{x+h} + \\sqrt{x})} = \\mathbf{\\frac{1}{2\\sqrt{x}}}$$

### Worked Example 2 — Logarithmic Differentiation ($x^x$ Family)
**Problem:** Find $\\dfrac{dy}{dx}$ for $y = x^{\\sin x}$ ($x > 0$).

**Solution:**
Take $\\ln$ of both sides first (NEVER apply the power rule when the exponent contains $x$!):
$$\\ln y = \\sin x \\cdot \\ln x$$
Differentiate implicitly using the product rule:
$$\\frac{1}{y}\\frac{dy}{dx} = \\cos x\\ln x + \\frac{\\sin x}{x}$$
Multiply by $y = x^{\\sin x}$:
$$\\frac{dy}{dx} = \\mathbf{x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)}$$

### Worked Example 3 — Implicit Differentiation & Second Derivative
**Problem:** Given $x^2 + xy + y^2 = 7$, find $\\dfrac{dy}{dx}$ at $(1, 2)$.

**Solution:**
Differentiate every term with respect to $x$ (treating $y = y(x)$):
$$2x + \\left(y + x\\frac{dy}{dx}\\right) + 2y\\frac{dy}{dx} = 0$$
$$(x + 2y)\\frac{dy}{dx} = -(2x + y) \\implies \\frac{dy}{dx} = -\\frac{2x + y}{x + 2y}$$
At $(1, 2)$: $\\dfrac{dy}{dx} = -\\dfrac{2 + 2}{1 + 4} = \\mathbf{-\\frac{4}{5}}$.

## 3. Common Mistakes & Exam Traps
1. **Using $nx^{n-1}$ on $x^x$ or $2^x$:** Power rule applies ONLY to constant exponents $n$!
2. **Parametric second derivative:** $\\frac{d^2y}{dx^2} \\ne \\frac{d^2y/dt^2}{d^2x/dt^2}$ — ALWAYS differentiate $dy/dx$ with respect to $t$, then divide by $dx/dt$!

## 4. Self-Check Practice Exercises
1. **Differentiate $y = \\ln\\left(\\sqrt{\\dfrac{x+1}{x-1}}\\right)$.**
   - *Solution:* Use log laws FIRST: $y = \\frac{1}{2}[\\ln(x+1) - \\ln(x-1)] \\implies y' = \\frac{1}{2}\\left(\\frac{1}{x+1} - \\frac{1}{x-1}\\right) = \\mathbf{\\frac{-1}{x^2 - 1}}$.`,
    keyEquations: [
      { label: 'Chain Rule', expression: '\\frac{dy}{dx} = \\frac{dy}{du}\\cdot\\frac{du}{dx}' },
      { label: 'Parametric Second Derivative', expression: '\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(dy/dx)}{dx/dt}' },
    ],
    examTips: [
      'Always simplify with **logarithm laws** before differentiating messy $\\ln(\\text{product/quotient})$ expressions — turns 10 lines into 2!',
    ],
  },

  'mth103-t16': {
    estimatedMinutes: 55,
    objectives: [
      'Compute equations of tangents and normals to explicit and implicit curves.',
      'Classify local extrema, global extrema, and points of inflection using first and second derivative tests.',
      'Solve multi-constraint optimization and related-rates engineering/geometry problems.',
    ],
    fullNoteMarkdown: `## 1. Stationary Points, Concavity & Tests
At a critical/stationary point ($f'(c) = 0$):
- **$f''(c) > 0$:** Concave up → **Local Minimum**.
- **$f''(c) < 0$:** Concave down → **Local Maximum**.
- **$f''(c) = 0$:** Inconclusive! Check the **sign change of $f'(x)$** across $c$ (if $f''$ changes sign across $c$, it is a **point of inflection**!).

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Constrained Cylinder Optimization (Minimum Surface Area)
**Problem:** A closed cylindrical tin can must hold a fixed volume $V = 16\\pi\\,\\text{cm}^3$. Find the radius $r$ and height $h$ minimizing total surface area.

**Solution:**
- Constraint: $V = \\pi r^2 h = 16\\pi \\implies h = \\dfrac{16}{r^2}$.
- Objective (surface area of top + bottom + side):
  $$A(r) = 2\\pi r^2 + 2\\pi rh = 2\\pi r^2 + 2\\pi r\\left(\\frac{16}{r^2}\\right) = 2\\pi\\left(r^2 + \\frac{16}{r}\\right)$$
- Differentiate and set to $0$:
  $$A'(r) = 2\\pi\\left(2r - \\frac{16}{r^2}\\right) = 0 \\implies 2r^3 = 16 \\implies r^3 = 8 \\implies \\mathbf{r = 2\\,\\text{cm}}$$
- Find $h$: $h = \\dfrac{16}{2^2} = \\mathbf{4\\,\\text{cm}}$ (notice **$h = 2r$**, height equals diameter!).
- Verify minimum via 2nd derivative: $A''(r) = 2\\pi\\left(2 + \\frac{32}{r^3}\\right) > 0$ for all $r > 0$ → confirmed **global minimum**!

### Worked Example 2 — Related Rates (Expanding Cone Water Tank)
**Problem:** Water is poured at $10\\,\\text{cm}^3/\\text{s}$ into an inverted conical tank of height $12\\,\\text{cm}$ and top radius $4\\,\\text{cm}$. How fast is the water level rising when the depth is $h = 6\\,\\text{cm}$?

**Solution:**
By similar triangles: $\\dfrac{r}{h} = \\dfrac{4}{12} = \\dfrac{1}{3} \\implies r = \\dfrac{h}{3}$.
Express volume strictly in terms of $h$:
$$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi\\left(\\frac{h}{3}\\right)^2 h = \\frac{\\pi}{27}h^3$$
Differentiate w.r.t. time $t$:
$$\\frac{dV}{dt} = \\frac{\\pi}{9}h^2\\frac{dh}{dt}$$
Substitute $\\frac{dV}{dt} = 10$ and $h = 6$:
$$10 = \\frac{\\pi}{9}(36)\\frac{dh}{dt} = 4\\pi\\frac{dh}{dt} \\implies \\mathbf{\\frac{dh}{dt} = \\frac{5}{2\\pi} \\approx 0.796\\,\\text{cm/s}}$$

### Worked Example 3 — Complete Curve Sketch Analysis
**Problem:** Classify all stationary and inflection points of $f(x) = x^4 - 4x^3$.

**Solution:**
- $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3) = 0 \\implies x = 0, 3$.
- $f''(x) = 12x^2 - 24x = 12x(x - 2)$.
- At $x = 3$: $f''(3) = 36 > 0 \\implies$ **Local (and global) min** at $(3, -27)$.
- At $x = 0$: $f''(0) = 0$. Sign of $f''$ flips $+$ ($x<0$) to $-$ ($0<x<2$) → **Horizontal point of inflection** at $(0, 0)$!
- Also $f''(2) = 0$ (flips $-$ to $+$) → **Oblique point of inflection** at $(2, -16)$!

## 3. Common Mistakes & Exam Traps
1. **Substituting numbers BEFORE differentiating** in related-rates problems — always differentiate first, substitute numbers last!

## 4. Self-Check Practice Exercises
1. **Find the normal to $y = x^2 - 3x + 2$ at $(3, 2)$.**
   - *Solution:* $y' = 2x - 3 = 3$. Normal slope $= -1/3 \\implies y - 2 = -\\frac{1}{3}(x - 3) \\implies \\mathbf{x + 3y = 9}$.`,
    keyEquations: [
      { label: 'Tangent & Normal', expression: 'y - y_1 = m(x - x_1), \\quad m_{\\perp} = -1/m' },
    ],
    examTips: [
      'Always **verify** your optimization answer is truly a max or min using the Second Derivative Test to earn full exam credit!',
    ],
  },

  'mth103-t17': {
    estimatedMinutes: 60,
    objectives: [
      'Evaluate indefinite and definite integrals using standard formulas, $u$-substitution, partial fractions, and integration by parts.',
      'Apply the Fundamental Theorem of Calculus to compute bounded areas between curves and volumes of revolution.',
    ],
    fullNoteMarkdown: `## 1. Master Integration Table & Methods
| Integral | Result | Method / Rule |
| :--- | :--- | :--- |
| $\\int x^n\\,dx$ ($n \\ne -1$) | $\\dfrac{x^{n+1}}{n+1} + C$ | Power rule |
| $\\int \\dfrac{1}{x}\\,dx$ | $\\ln|x| + C$ | Natural log |
| $\\int \\dfrac{f'(x)}{f(x)}\\,dx$ | $\\ln|f(x)| + C$ | Log recognition |
| $\\int e^{kx}\\,dx$ | $\\dfrac{1}{k}e^{kx} + C$ | Linear chain reversal |
| $\\int \\sin(kx)\\,dx$ | $-\\dfrac{1}{k}\\cos(kx) + C$ | Sign flip! |
| $\\int \\cos(kx)\\,dx$ | $\\dfrac{1}{k}\\sin(kx) + C$ | Positive |
| $\\int \\sec^2(kx)\\,dx$ | $\\dfrac{1}{k}\\tan(kx) + C$ | Trig standard |
| $\\int \\dfrac{1}{a^2 + x^2}\\,dx$ | $\\dfrac{1}{a}\\arctan\\left(\\dfrac{x}{a}\\right) + C$ | Inverse trig |
| $\\int u\\,dv$ | $uv - \\int v\\,du$ | **LIATE** choice for $u$: Log, Inverse, Alg, Trig, Exp |

### Geometric Applications
- **Area between two curves** ($f(x) \\ge g(x)$ on $[a, b]$): $A = \\int_a^b [f(x) - g(x)]\\,dx$.
- **Volume of revolution about $x$-axis:** $V = \\pi\\int_a^b [y(x)]^2\\,dx$.

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Definite Integration by $u$-Substitution (Changing Limits!)
**Problem:** Evaluate $I = \\int_0^1 x\\sqrt{2x^2 + 1}\\,dx$.

**Solution:**
Let $u = 2x^2 + 1 \\implies du = 4x\\,dx \\implies x\\,dx = \\frac{1}{4}\\,du$.
**Transform limits directly:** $x = 0 \\implies u = 1$; $x = 1 \\implies u = 3$.
$$I = \\frac{1}{4}\\int_1^3 u^{1/2}\\,du = \\frac{1}{4}\\left[\\frac{2}{3}u^{3/2}\\right]_1^3 = \\frac{1}{6}(3\\sqrt{3} - 1) = \\mathbf{\\frac{3\\sqrt{3} - 1}{6}}$$

### Worked Example 2 — Integration by Parts (Repeated / Tabular)
**Problem:** Evaluate $\\int x^2 e^{3x}\\,dx$.

**Solution:**
Choose $u = x^2, dv = e^{3x}dx \\implies du = 2x\\,dx, v = \\frac{1}{3}e^{3x}$:
$$I = \\frac{1}{3}x^2 e^{3x} - \\frac{2}{3}\\int x e^{3x}\\,dx$$
Apply parts again ($u = x, dv = e^{3x}dx$):
$$\\int x e^{3x}\\,dx = \\frac{1}{3}xe^{3x} - \\frac{1}{9}e^{3x}$$
Combine:
$$I = \\mathbf{e^{3x}\\left(\\frac{x^2}{3} - \\frac{2x}{9} + \\frac{2}{27}\\right) + C}$$
Check by differentiating! $\\frac{d}{dx}[e^{3x}(\\frac{x^2}{3} - \\frac{2x}{9} + \\frac{2}{27})] = e^{3x}(x^2) = x^2e^{3x}$ ✓!

### Worked Example 3 — Area Between Two Intersecting Curves
**Problem:** Find the exact area enclosed between $y = x^2$ and $y = 2x + 3$.

**Solution:**
1. Find intersections: $x^2 = 2x + 3 \\implies x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0 \\implies x = -1, 3$.
2. On $[-1, 3]$, the line $2x + 3$ lies **above** the parabola $x^2$ (check $x = 0: 3 > 0$):
   $$A = \\int_{-1}^{3} [(2x + 3) - x^2]\\,dx = \\left[x^2 + 3x - \\frac{x^3}{3}\\right]_{-1}^{3}$$
   $$= (9 + 9 - 9) - \\left(1 - 3 + \\frac{1}{3}\\right) = 9 - \\left(-\\frac{5}{3}\\right) = \\mathbf{\\frac{32}{3}\\,\\text{sq. units}}$$

## 3. Common Mistakes & Exam Traps
1. **Forgetting to swap the limits** after $u$-substitution in definite integrals!
2. **Omitting $+C$** on indefinite integrals or forgetting to take absolute value when computing total geometric *area* across an $x$-intercept!

## 4. Self-Check Practice Exercises
1. **Evaluate $\\int \\dfrac{x + 5}{x^2 - 1}\\,dx$.**
   - *Solution:* Partial fractions: $\\frac{3}{x-1} - \\frac{2}{x+1}$. Result: $\\mathbf{3\\ln|x - 1| - 2\\ln|x + 1| + C}$.`,
    keyEquations: [
      { label: 'Fundamental Theorem of Calculus', expression: '\\int_a^b f(x)\\,dx = F(b) - F(a)' },
      { label: 'Integration by Parts', expression: '\\int u\\,dv = uv - \\int v\\,du' },
      { label: 'Area Between Curves', expression: 'A = \\int_a^b [f(x) - g(x)]\\,dx' },
    ],
    examTips: [
      'Always **differentiate your indefinite integral** mentally to verify it recovers the original integrand!',
    ],
  },
};
