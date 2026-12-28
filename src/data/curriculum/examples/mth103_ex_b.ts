export const MTH103_EXAMPLES_B: Record<string, string> = {
  'mth103-t10': `

## Step-by-Step Worked Examples Bank: Angles & Radians

### Example 1 — Belt-and-Pulley / Arc-Length Engineering Application
**Problem:** A sector of radius $r = 12\\,\\text{cm}$ has perimeter $42\\,\\text{cm}$. Find **(a)** the central angle $\\theta$ in radians and **(b)** the sector area.

**Step-by-Step Solution:**
- **Step 1 — Write perimeter of a sector ($2$ radii + arc $r\\theta$):**
  $$2r + r\\theta = 42 \\implies 2(12) + 12\\theta = 42$$
- **Step 2 — Solve for $\\theta$:**
  $$12\\theta = 18 \\implies \\mathbf{\\theta = 1.5\\text{ rad}}$$
- **Step 3 — Compute sector area $A = \\frac{1}{2}r^2\\theta$:**
  $$A = \\frac{1}{2}(12)^2(1.5) = 72 \\times 1.5 = \\mathbf{108\\text{ cm}^2}$$

### Example 2 — Small-Angle Approximation Limit Evaluation
**Problem:** For very small $\\theta$ (in radians), approximate $\\dfrac{\\sin 2\\theta\\,\\tan 3\\theta}{1 - \\cos 4\\theta}$.

**Step-by-Step Solution:**
- **Step 1 — Substitute $\\sin u \\approx u$, $\\tan u \\approx u$, $\\cos u \\approx 1 - \\frac{u^2}{2}$:**
  - Numerator $\\approx (2\\theta)(3\\theta) = 6\\theta^2$.
  - Denominator $\\approx 1 - \\left(1 - \\frac{(4\\theta)^2}{2}\\right) = \\frac{16\\theta^2}{2} = 8\\theta^2$.
- **Step 2 — Cancel $\\theta^2$:** $\\dfrac{6\\theta^2}{8\\theta^2} = \\mathbf{\\frac{3}{4}}$.`,

  'mth103-t11': `

## Step-by-Step Worked Examples Bank: Vectors

### Example 1 — Proving 3 Points Are Collinear Using Vectors
**Problem:** Show that $A(1, 2, 3)$, $B(3, 8, 1)$, and $C(7, 20, -3)$ are collinear, and find the ratio $AB : BC$.

**Step-by-Step Solution:**
- **Step 1 — Compute $\\overrightarrow{AB} = B - A$:** $(3-1,\\; 8-2,\\; 1-3) = (2,\\; 6,\\; -2)$.
- **Step 2 — Compute $\\overrightarrow{BC} = C - B$:** $(7-3,\\; 20-8,\\; -3-1) = (4,\\; 12,\\; -4)$.
- **Step 3 — Compare:** $\\overrightarrow{BC} = 2\\overrightarrow{AB}$. Since they are scalar multiples and share common point $B$, **$A, B, C$ are collinear**!
- **Ratio:** $|\\overrightarrow{AB}| : |\\overrightarrow{BC}| = \\mathbf{1 : 2}$.

### Example 2 — Finding a Missing Component From Magnitude
**Problem:** Given $\\vec{v} = 3\\hat{i} + k\\hat{j} - 2\\hat{k}$ has magnitude $7$, find all possible values of $k$.

**Step-by-Step Solution:**
- **Step 1 — Square the magnitude formula:** $3^2 + k^2 + (-2)^2 = 7^2$.
- **Step 2 — Simplify:** $9 + k^2 + 4 = 49 \\implies k^2 = 36 \\implies \\mathbf{k = \\pm 6}$.`,

  'mth103-t12': `

## Step-by-Step Worked Examples Bank: Vector Addition & Subtraction

### Example 1 — Resultant of 3 Coplanar Forces (Component Method)
**Problem:** Three forces act on a pin: $F_1 = 20\\,\\text{N}$ along $+x$ ($0^\\circ$), $F_2 = 30\\,\\text{N}$ at $60^\\circ$, and $F_3 = 40\\,\\text{N}$ at $150^\\circ$. Find the magnitude and direction of the resultant $\\vec{R}$.

**Step-by-Step Solution:**
- **Step 1 — Sum $x$-components:**
  $$R_x = 20\\cos 0^\\circ + 30\\cos 60^\\circ + 40\\cos 150^\\circ = 20 + 15 + 40(-0.866) = 35 - 34.64 = +0.36\\,\\text{N}$$
- **Step 2 — Sum $y$-components:**
  $$R_y = 20\\sin 0^\\circ + 30\\sin 60^\\circ + 40\\sin 150^\\circ = 0 + 25.98 + 20 = +45.98\\,\\text{N}$$
- **Step 3 — Magnitude & angle (both $+$ $\\implies$ Q1!):**
  $$R = \\sqrt{0.36^2 + 45.98^2} = \\mathbf{45.98\\,\\text{N}}, \\qquad \\theta = \\arctan\\left(\\frac{45.98}{0.36}\\right) = \\mathbf{89.6^\\circ}$$

### Example 2 — Relative Velocity (Rain & Walking Person!)
**Problem:** Rain falls vertically down at $8\\,\\text{m/s}$. A student walks horizontally East at $6\\,\\text{m/s}$. At what angle to the vertical should she tilt her umbrella?

**Step-by-Step Solution:**
- **Step 1 — Set up vectors:** $\\vec{v}_{\\text{rain}} = -8\\hat{j}$, $\\vec{v}_{\\text{student}} = 6\\hat{i}$.
- **Step 2 — Rain relative to student:** $\\vec{v}_{r/s} = \\vec{v}_r - \\vec{v}_s = -6\\hat{i} - 8\\hat{j}$.
- **Step 3 — Speed & tilt angle from vertical:**
  - Relative speed $= \\sqrt{(-6)^2 + (-8)^2} = \\mathbf{10\\,\\text{m/s}}$.
  - $\\tan\\theta = \\frac{6}{8} = 0.75 \\implies \\mathbf{\\theta = 36.9^\\circ}$ tilted **forward (East)** into the walk!`,

  'mth103-t13': `

## Step-by-Step Worked Examples Bank: Vector Components

### Example 1 — Angle Between Two Vectors & Scalar Projection
**Problem:** Given $\\vec{a} = 3\\hat{i} - 4\\hat{j} + 5\\hat{k}$ and $\\vec{b} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$, find **(a)** $\\vec{a}\\cdot\\vec{b}$, **(b)** the angle $\\theta$ between them, and **(c)** the scalar projection of $\\vec{a}$ onto $\\vec{b}$.

**Step-by-Step Solution:**
- **Step 1 — Dot product:** $\\vec{a}\\cdot\\vec{b} = (3)(2) + (-4)(1) + (5)(-2) = 6 - 4 - 10 = \\mathbf{-8}$.
- **Step 2 — Magnitudes:** $|\\vec{a}| = \\sqrt{9+16+25} = \\sqrt{50} = 5\\sqrt{2}$; $|\\vec{b}| = \\sqrt{4+1+4} = 3$.
- **Step 3 — Angle:** $\\cos\\theta = \\dfrac{-8}{15\\sqrt{2}} = -0.3771 \\implies \\mathbf{\\theta = 112.2^\\circ}$ *(obtuse because dot product is negative!)*.
- **Step 4 — Scalar projection of $\\vec{a}$ onto $\\vec{b}$:** $\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\mathbf{-\\frac{8}{3}}$.

### Example 2 — Torque Calculation via Cross Product
**Problem:** A force $\\vec{F} = (4\\hat{i} + 2\\hat{j} - \\hat{k})\\,\\text{N}$ acts at position $\\vec{r} = (2\\hat{i} - \\hat{j} + 3\\hat{k})\\,\\text{m}$. Find torque $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ and its magnitude.

**Step-by-Step Solution:**
$$\\vec{\\tau} = \\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\2&-1&3\\\\4&2&-1\\end{vmatrix} = (1 - 6)\\hat{i} - (-2 - 12)\\hat{j} + (4 - (-4))\\hat{k} = \\mathbf{(-5\\hat{i} + 14\\hat{j} + 8\\hat{k})\\,\\text{N}\\cdot\\text{m}}$$
- Magnitude: $|\\vec{\\tau}| = \\sqrt{25 + 196 + 64} = \\sqrt{285} \\approx \\mathbf{16.88\\,\\text{N}\\cdot\\text{m}}$.`,

  'mth103-t14': `

## Step-by-Step Worked Examples Bank: Limits

### Example 1 — Limit at Infinity With Square Root Trap
**Problem:** Evaluate $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 6x} - x\\right)$.

**Step-by-Step Solution:**
- **Step 1 — Direct sub gives $\\infty - \\infty$ (indeterminate — NOT $0$!).**
- **Step 2 — Multiply top & bottom by conjugate $\\sqrt{x^2 + 6x} + x$:**
  $$\\lim_{x\\to\\infty} \\frac{(x^2 + 6x) - x^2}{\\sqrt{x^2 + 6x} + x} = \\lim_{x\\to\\infty} \\frac{6x}{\\sqrt{x^2 + 6x} + x}$$
- **Step 3 — Divide numerator and denominator by $x$ (since $x>0$, $x = \\sqrt{x^2}$):**
  $$= \\lim_{x\\to\\infty} \\frac{6}{\\sqrt{1 + 6/x} + 1} = \\frac{6}{\\sqrt{1 + 0} + 1} = \\mathbf{3}$$

### Example 2 — Factoring a Cubic to Kill $\\frac{0}{0}$
**Problem:** Evaluate $\\lim_{x\\to 2} \\dfrac{x^3 - 8}{x^2 - 5x + 6}$.

**Step-by-Step Solution:**
- **Step 1 — Direct sub gives $\\frac{8-8}{4-10+6} = \\frac{0}{0}$.**
- **Step 2 — Factor both numerator (SOAP cubes!) and denominator:**
  $$\\lim_{x\\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x - 3)}$$
- **Step 3 — Cancel $(x - 2)$ and substitute $x = 2$:**
  $$= \\frac{2^2 + 2(2) + 4}{2 - 3} = \\frac{12}{-1} = \\mathbf{-12}$$

### Example 3 — Piecewise Continuity Check (Two Unknowns!)
**Problem:** Find $a, b$ so $f(x) = \\begin{cases} 2x + 1, & x \\le 1 \\\\ ax + b, & 1 < x < 3 \\\\ x^2 - 2, & x \\ge 3 \\end{cases}$ is continuous everywhere.

**Step-by-Step Solution:**
- **Step 1 — At $x = 1$ (LHL $=$ RHL):** $2(1) + 1 = a(1) + b \\implies a + b = 3$ (Eq. 1).
- **Step 2 — At $x = 3$ (LHL $=$ RHL):** $3a + b = 3^2 - 2 = 7$ (Eq. 2).
- **Step 3 — Subtract (Eq. 1) from (Eq. 2):** $2a = 4 \\implies \\mathbf{a = 2} \\implies \\mathbf{b = 1}$.`,

  'mth103-t15': `

## Step-by-Step Worked Examples Bank: Differentiation

### Example 1 — Combined Quotient + Chain + Product Rule
**Problem:** Differentiate $y = \\dfrac{e^{2x}\\sin 3x}{(x^2 + 1)^2}$ cleanly.

**Step-by-Step Solution:**
- **Step 1 — Differentiate numerator $u = e^{2x}\\sin 3x$ (Product + Chain):**
  $$u' = 2e^{2x}\\sin 3x + 3e^{2x}\\cos 3x = e^{2x}(2\\sin 3x + 3\\cos 3x)$$
- **Step 2 — Differentiate denominator $v = (x^2+1)^2$ (Chain):**
  $$v' = 2(x^2 + 1)(2x) = 4x(x^2 + 1)$$
- **Step 3 — Apply Quotient Rule $\\frac{vu' - uv'}{v^2}$ and cancel one common $(x^2+1)$:**
  $$\\frac{dy}{dx} = \\frac{e^{2x}\\left[(x^2+1)(2\\sin 3x + 3\\cos 3x) - 4x\\sin 3x\\right]}{(x^2 + 1)^3}$$

### Example 2 — Parametric First & Second Derivatives
**Problem:** Given $x = t^2 + 1$ and $y = t^3 - 3t$, find $\\dfrac{dy}{dx}$ and $\\dfrac{d^2y}{dx^2}$ at $t = 2$.

**Step-by-Step Solution:**
- **Step 1 — Compute $\\frac{dx}{dt} = 2t$ and $\\frac{dy}{dt} = 3t^2 - 3$.**
- **Step 2 — First derivative:**
  $$\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}t - \\frac{3}{2}t^{-1}$$
  At $t = 2$: $\\dfrac{dy}{dx} = \\dfrac{12 - 3}{4} = \\mathbf{\\frac{9}{4}}$.
- **Step 3 — Second derivative (DO NOT divide $y''/x''$! Use $\\frac{d/dt(dy/dx)}{dx/dt}$):**
  $$\\frac{d^2y}{dx^2} = \\frac{\\frac{3}{2} + \\frac{3}{2}t^{-2}}{2t} = \\frac{3(t^2 + 1)}{4t^3}$$
  At $t = 2$: $\\dfrac{3(5)}{4(8)} = \\mathbf{\\frac{15}{32}}$.`,

  'mth103-t16': `

## Step-by-Step Worked Examples Bank: Applications of Differentiation

### Example 1 — Related Rates (Expanding Inverted Cone Water Tank!)
**Problem:** Water pours into an inverted conical tank (height $H = 12\\,\\text{m}$, top radius $R = 4\\,\\text{m}$) at $2\\,\\text{m}^3/\\text{min}$. How fast is the water level $h$ rising when $h = 6\\,\\text{m}$?

**Step-by-Step Solution:**
- **Step 1 — Relate $r$ and $h$ by similar triangles:** $\\frac{r}{h} = \\frac{4}{12} = \\frac{1}{3} \\implies r = \\frac{h}{3}$.
- **Step 2 — Write $V$ in terms of $h$ ONLY:**
  $$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi\\left(\\frac{h}{3}\\right)^2 h = \\frac{\\pi}{27}h^3$$
- **Step 3 — Differentiate implicitly wrt time $t$:**
  $$\\frac{dV}{dt} = \\frac{\\pi}{9}h^2\\frac{dh}{dt}$$
- **Step 4 — Plug $\\frac{dV}{dt} = 2$ and $h = 6$:**
  $$2 = \\frac{\\pi}{9}(36)\\frac{dh}{dt} = 4\\pi\\frac{dh}{dt} \\implies \\frac{dh}{dt} = \\frac{2}{4\\pi} = \\mathbf{\\frac{1}{2\\pi} \\approx 0.159\\text{ m/min}}$$

### Example 2 — Equations of Tangent & Normal + Stationary Points
**Problem:** Find the stationary points of $y = x^3 - 3x^2 - 9x + 5$ and classify each.

**Step-by-Step Solution:**
- **Step 1 — Set $y' = 0$:** $3x^2 - 6x - 9 = 0 \\implies x^2 - 2x - 3 = 0 \\implies (x-3)(x+1) = 0 \\implies x = -1,\\; 3$.
- **Step 2 — Compute $y'' = 6x - 6$:**
  - At $x = -1$: $y'' = -12 < 0 \\implies$ **Local MAX** at $(-1, 10)$.
  - At $x = 3$: $y'' = +12 > 0 \\implies$ **Local MIN** at $(3, -22)$.`,

  'mth103-t17': `

## Step-by-Step Worked Examples Bank: Basic Integration

### Example 1 — Area Enclosed Between a Parabola and a Line
**Problem:** Find the exact area enclosed between $y = x^2$ and $y = 2x + 3$.

**Step-by-Step Solution:**
- **Step 1 — Find intersection points:**
  $$x^2 = 2x + 3 \\implies x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0 \\implies x = -1,\\; 3$$
- **Step 2 — Identify TOP curve** (test $x = 0$: line $= 3 >$ parabola $= 0$, so **line is on TOP**!).
- **Step 3 — Integrate (TOP minus BOTTOM) from $-1$ to $3$:**
  $$A = \\int_{-1}^{3} [(2x + 3) - x^2]\\,dx = \\left[x^2 + 3x - \\frac{x^3}{3}\\right]_{-1}^{3}$$
- **Step 4 — Evaluate limits carefully:**
  - Upper ($x=3$): $9 + 9 - 9 = 9$.
  - Lower ($x=-1$): $1 - 3 + \\frac{1}{3} = -\\frac{5}{3}$.
  - Difference: $9 - \\left(-\\frac{5}{3}\\right) = \\mathbf{\\frac{32}{3}\\text{ sq. units}}$.

### Example 2 — Integration Using Partial Fractions
**Problem:** Evaluate $\\int \\dfrac{5x + 1}{(x - 1)(x + 2)}\\,dx$.

**Step-by-Step Solution:**
- **Step 1 — Partial fractions (cover-up!):**
  - $A$ ($x=1$): $\\frac{5+1}{1+2} = 2$.
  - $B$ ($x=-2$): $\\frac{-10+1}{-2-1} = \\frac{-9}{-3} = 3$.
- **Step 2 — Integrate term by term:**
  $$\\int \\left(\\frac{2}{x - 1} + \\frac{3}{x + 2}\\right)dx = \\mathbf{2\\ln|x - 1| + 3\\ln|x + 2| + C}$$

### Example 3 — Repeated Integration by Parts
**Problem:** Evaluate $\\int x^2 e^x\\,dx$.
- **Pass 1** ($u = x^2, dv = e^x dx$): $x^2 e^x - 2\\int x e^x\\,dx$.
- **Pass 2** ($u = x, dv = e^x dx$): $\\int x e^x\\,dx = x e^x - e^x$.
- **Combine:** $\\mathbf{e^x(x^2 - 2x + 2) + C}$. *(Check by differentiating: $e^x(x^2-2x+2) + e^x(2x-2) = x^2 e^x$. $\\checkmark$)*`,
};
