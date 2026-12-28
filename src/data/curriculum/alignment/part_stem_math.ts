export interface AlignmentEntry {
  heading?: string;
  markdown: string;
  extraEquations?: { label: string; expression: string; note?: string }[];
  extraExamTips?: string[];
}

/**
 * Supplemental textbook sections ensuring every MTH 101 and MTH 103 topic note
 * explicitly covers every subtopic, formula, and worked pattern tested in the
 * 5,000-question banks for both courses.
 */
export const ALIGNMENT_MATH: Record<string, AlignmentEntry> = {
  // ── MTH 101 ──────────────────────────────────────────────────────────────
  'mth101-t03': {
    markdown: `
## Question-Bank Mastery Addendum: Trinomial & Iterated Square Identities

### 1. Trinomial Square Expansion Identity
For any real or complex numbers $a, b, c$:
$$(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$$
- **Reverse lookup (sum of squares):** $a^2 + b^2 + c^2 = (a + b + c)^2 - 2(ab + bc + ca)$.
- **Pairwise sum lookup:** $ab + bc + ca = \\frac{(a + b + c)^2 - (a^2 + b^2 + c^2)}{2}$.
- **Worked Pattern:** If $a+b+c = 9$ and $ab+bc+ca = 26$, then $a^2+b^2+c^2 = 81 - 52 = 29$.

### 2. Iterated Square Identities
Given $x + \\frac{1}{x} = k$:
- $x^2 + \\frac{1}{x^2} = k^2 - 2$
- $x^4 + \\frac{1}{x^4} = (k^2 - 2)^2 - 2$
- Similarly for $x - \\frac{1}{x} = m$: $x^2 + \\frac{1}{x^2} = m^2 + 2$, and then $x^4 + \\frac{1}{x^4} = (m^2 + 2)^2 - 2$.
- **Trap check:** Never subtract $2$ twice without squaring in between! Always iterate step by step: $k \\to k^2 - 2 \\to (k^2 - 2)^2 - 2$.`,
    extraEquations: [
      { label: 'Trinomial Expansion Identity', expression: '(a+b+c)^2 = a^2+b^2+c^2+2(ab+bc+ca)' },
      { label: 'Iterated Square Identity', expression: 'x^4 + x^{-4} = (k^2 - 2)^2 - 2 \\quad (k = x + x^{-1})' },
    ],
  },
  'mth101-t04': {
    markdown: `
## Question-Bank Mastery Addendum: Nested Logarithms
Evaluate **nested logarithms** strictly from the **innermost bracket outward**:
$$\\log_a\\!\\left(\\log_b\\!\\left(\\log_c N\\right)\\right)$$
1. Find $u = \\log_c N$ by writing $c^u = N$.
2. Find $v = \\log_b u$ by writing $b^v = u$.
3. Finally evaluate $\\log_a v$.
- **Validity condition:** Every intermediate argument must remain strictly positive ($u > 0$, $v > 0$). If $u = 1$, then $\\log_b 1 = 0$, making an outer $\\log_a 0$ **undefined**.`,
  },
  'mth101-t06': {
    markdown: `
## Question-Bank Mastery Addendum: Consistency & No-Solution Condition
For a $2\\times 2$ linear system $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$:
| Condition | Geometric Meaning | Solution Count |
| :--- | :--- | :--- |
| $\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$ | Intersecting lines | **Unique solution** (consistent, independent) |
| $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$ | Coincident lines | **Infinitely many** (consistent, dependent) |
| $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$ | Parallel distinct lines | **No solution** (inconsistent) |

Set the determinant $a_1 b_2 - a_2 b_1 = 0$ to find the critical parameter $k$, then verify $c_1/c_2$ to distinguish **no solution** from **infinitely many**.`,
  },
  'mth101-t07': {
    markdown: `
## Question-Bank Mastery Addendum: AM–GM Inequality Optimization
For positive real numbers $x_1, x_2, \\dots, x_n > 0$:
$$\\frac{x_1 + x_2 + \\cdots + x_n}{n} \\ge \\sqrt[n]{x_1 x_2 \\cdots x_n}$$
with **equality if and only if** $x_1 = x_2 = \\cdots = x_n$.
- **Two-term minimum pattern:** For $x > 0$, $ax + \\frac{b}{x} \\ge 2\\sqrt{ab}$, attained at $x = \\sqrt{b/a}$.
- **Fixed-sum maximum product:** If $x + y = S$, then $xy \\le (S/2)^2$ when $x = y = S/2$.
- **Exam trap:** AM–GM requires strictly **non-negative** terms; never apply it blindly when $x$ can be negative.`,
    extraEquations: [
      { label: 'AM–GM Inequality (2 terms)', expression: '\\frac{a+b}{2} \\ge \\sqrt{ab} \\quad (a,b \\ge 0)' },
    ],
  },
  'mth101-t08': {
    markdown: `
## Question-Bank Mastery Addendum: Domain Restrictions & Homographic Inverse
### 1. Domain Restrictions
- **Rational denominator:** $q(x) \\neq 0$ (exclude all roots of denominator).
- **Even radical:** $\\sqrt{g(x)}$ requires $g(x) \\ge 0$.
- **Radicals in denominators:** $1/\\sqrt{g(x)}$ requires strict inequality $g(x) > 0$.
- **Logarithms:** $\\log_a(g(x))$ requires $g(x) > 0$.
- **Intersection rule:** Combine all restrictions with **AND** (set intersection).

### 2. Homographic (Möbius) Function Inverse
For $f(x) = \\frac{ax + b}{cx + d}$ (with $ad - bc \\neq 0$):
$$f^{-1}(x) = \\frac{dx - b}{-cx + a} = \\frac{-dx + b}{cx - a}$$
- **Quick shortcut:** Swap $a$ and $d$ and **negate** $b$ and $c$ (equivalently swap $a, d$ with negated signs while keeping $b, c$ positive — always verify $f(f^{-1}(x)) = x$!).
- **Domain of $f^{-1}$** = range of $f$ = $\\mathbb{R} \\setminus \\{a/c\\}$.`,
    extraEquations: [
      { label: 'Homographic Inverse', expression: 'f^{-1}(x) = \\frac{dx - b}{a - cx}, \\quad x \\neq \\frac{a}{c}' },
    ],
  },
  'mth101-t09': {
    markdown: `
## Question-Bank Mastery Addendum: Euclidean Distance in $\\mathbb{R}^2$ and $\\mathbb{C}$
For points $(x_1, y_1)$ and $(x_2, y_2)$ (or complex numbers $z_1 = x_1 + iy_1$, $z_2 = x_2 + iy_2$):
$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = |z_2 - z_1|$$
Always square **differences** before adding; the distance is always $\\ge 0$.`,
  },
  'mth101-t10': {
    markdown: `
## Question-Bank Mastery Addendum: Constructing Equations with Transformed Roots
If $\\alpha, \\beta$ are roots of $ax^2 + bx + c = 0$, so $\\alpha + \\beta = -b/a$ and $\\alpha\\beta = c/a$, build the new equation $x^2 - S_{\\text{new}}x + P_{\\text{new}} = 0$ directly:
- **Shifted roots ($\\alpha + k, \\beta + k$):** substitute $x \\to x - k$, or compute $S_{\\text{new}} = (\\alpha+\\beta)+2k$, $P_{\\text{new}} = \\alpha\\beta + k(\\alpha+\\beta)+k^2$.
- **Scaled roots ($k\\alpha, k\\beta$):** substitute $x \\to x/k$, giving $ax^2 + bkx + ck^2 = 0$.
- **Reciprocal roots ($1/\\alpha, 1/\\beta$):** reverse coefficients → $cx^2 + bx + a = 0$ ($c \\neq 0$).
- **Squared roots ($\\alpha^2, \\beta^2$):** $S_{\\text{new}} = (\\alpha+\\beta)^2 - 2\\alpha\\beta$, $P_{\\text{new}} = (\\alpha\\beta)^2$.`,
  },
  'mth101-t12': {
    markdown: `
## Question-Bank Mastery Addendum: Equating Coefficients Check (Partial Fractions)
After clearing denominators in a partial-fraction identity (e.g., $P(x) = A(x-r_2) + B(x-r_1)$ or quadratic denominator $(Ax+B)(x-r) + C(x^2+px+q)$):
1. Expand the right-hand side and group by powers of $x$ ($x^2, x^1, x^0$).
2. **Equate coefficients** of matching powers on LHS and RHS to obtain a linear system.
3. Always **cross-check** with a quick numerical substitution (such as $x = 0$ or $x = 1$, avoiding denominator roots) to guarantee zero sign errors.`,
  },
  'mth101-t17': {
    markdown: `
## Question-Bank Mastery Addendum: Harmonic $R$-Form Amplitude
Any linear combination $a\\cos\\theta + b\\sin\\theta$ can be rewritten as:
$$a\\cos\\theta + b\\sin\\theta = R\\cos(\\theta - \\alpha) = R\\sin(\\theta + \\phi)$$
where the **harmonic amplitude** is:
$$R = \\sqrt{a^2 + b^2}, \\qquad \\tan\\alpha = \\frac{b}{a}$$
- **Maximum value** = $+R$; **minimum value** = $-R$.
- **Solvability condition:** $a\\cos\\theta + b\\sin\\theta = c$ has real solutions if and only if $|c| \\le \\sqrt{a^2 + b^2}$.`,
    extraEquations: [
      { label: 'Harmonic R-Form Amplitude', expression: 'R = \\sqrt{a^2 + b^2}, \\quad -R \\le a\\cos\\theta + b\\sin\\theta \\le R' },
    ],
  },
  'mth101-t19': {
    markdown: `
## Question-Bank Mastery Addendum: Characteristic Equation (Trace & Determinant)
For any $2\\times 2$ matrix $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$:
- **Trace:** $\\operatorname{tr}(A) = a + d = \\lambda_1 + \\lambda_2$
- **Determinant:** $\\det(A) = ad - bc = \\lambda_1 \\lambda_2$
- **Characteristic equation:**
$$\\det(A - \\lambda I) = \\lambda^2 - \\operatorname{tr}(A)\\,\\lambda + \\det(A) = 0$$
- **Cayley–Hamilton quick check:** $A$ satisfies its own characteristic equation: $A^2 - \\operatorname{tr}(A)\\,A + \\det(A)\\,I = O$.
- **Exam tip:** Use $\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A)$ and $\\lambda_1\\lambda_2 = \\det(A)$ to verify your eigenvalues instantly.`,
    extraEquations: [
      { label: '2×2 Characteristic Equation', expression: '\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0' },
    ],
  },

  // ── MTH 103 ──────────────────────────────────────────────────────────────
  'mth103-t01': {
    markdown: `
## Question-Bank Mastery Addendum: Centroid of a Triangle
For a triangle with vertices $A(x_1, y_1)$, $B(x_2, y_2)$, and $C(x_3, y_3)$, the **centroid** $G$ (intersection of the three medians, dividing each median in ratio $2:1$ from the vertex) is:
$$G\\!\\left(\\frac{x_1 + x_2 + x_3}{3},\\; \\frac{y_1 + y_2 + y_3}{3}\\right)$$`,
    extraEquations: [
      { label: 'Centroid of a Triangle', expression: 'G = \\left(\\frac{x_1+x_2+x_3}{3},\\; \\frac{y_1+y_2+y_3}{3}\\right)' },
    ],
  },
  'mth103-t02': {
    markdown: `
## Question-Bank Mastery Addendum: Reflection Across $y = x$
Reflecting a point $(x, y)$ across the main diagonal line $y = x$ **swaps its coordinates**:
$$(x, y) \\xrightarrow{\\text{reflect across } y=x} (y, x)$$
Similarly, reflecting across $y = -x$ maps $(x, y) \\mapsto (-y, -x)$, across the $x$-axis maps $(x, y) \\mapsto (x, -y)$, and across the $y$-axis maps $(x, y) \\mapsto (-x, y)$.`,
  },
  'mth103-t03': {
    markdown: `
## Question-Bank Mastery Addendum: Area Bounded with Coordinate Axes
A non-vertical, non-horizontal line $\\frac{x}{a} + \\frac{y}{b} = 1$ cuts the $x$-axis at $(a, 0)$ and the $y$-axis at $(0, b)$, forming a right triangle with the coordinate axes whose area is:
$$\\text{Area} = \\frac{1}{2}|ab|$$
Always take the **absolute value** so area is positive even when an intercept is negative.`,
    extraEquations: [
      { label: 'Triangle Area with Coordinate Axes', expression: 'A = \\tfrac{1}{2}|x_{\\text{int}} \\cdot y_{\\text{int}}|' },
    ],
  },
  'mth103-t04': {
    markdown: `
## Question-Bank Mastery Addendum: x-Intercept, Parallelism Parameter & Direct Evaluation
- **$x$-intercept computation:** Set $y = 0$ in $ax + by + c = 0$ (or $y = mx + c$) and solve for $x = -c/a$ (or $-c/m$).
- **Parallelism parameter:** Two lines $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$ are parallel iff their slopes match ($m_1 = m_2$), i.e., $a_1 b_2 = a_2 b_1$ (with distinct constant ratios).
- **Direct function evaluation:** Substitute $x = x_0$ directly into the linear equation $f(x) = mx + c$ to compute $f(x_0) = mx_0 + c$, respecting negative signs.`,
  },
  'mth103-t05': {
    markdown: `
## Question-Bank Mastery Addendum: Unknown Coordinate, 3D Distance & Manhattan Metric
- **Unknown coordinate from distance equation:** Square both sides of $\\sqrt{(x-x_1)^2 + (y-y_1)^2} = d$ to avoid square roots, then solve the resulting quadratic (usually yielding **two** valid values of the unknown coordinate).
- **3D Euclidean distance extension:** For $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$:
$$d_{\\text{3D}} = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$$
- **Manhattan ($L_1$) vs Euclidean ($L_2$) distance:**
$$d_{L_1} = |x_2-x_1| + |y_2-y_1| \\ge \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2} = d_{L_2}$$
Equality holds **only** when the two points share the same $x$- or $y$-coordinate.`,
    extraEquations: [
      { label: '3D Euclidean Distance', expression: 'd = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}' },
      { label: 'Manhattan Distance (L1)', expression: 'd_1 = |x_2-x_1| + |y_2-y_1|' },
    ],
  },
  'mth103-t06': {
    markdown: `
## Question-Bank Mastery Addendum: Radius Squared Extraction
For a circle in general form $x^2 + y^2 + Dx + Ey + F = 0$ (divide through by the common leading coefficient $A$ first if $Ax^2 + Ay^2 + \\cdots = 0$):
- **Centre:** $\\left(-\\frac{D}{2},\\; -\\frac{E}{2}\\right)$
- **Radius squared:**
$$r^2 = \\left(\\frac{D}{2}\\right)^2 + \\left(\\frac{E}{2}\\right)^2 - F = g^2 + f^2 - c$$
If $r^2 > 0$, it is a real circle; $r^2 = 0$ is a point circle; $r^2 < 0$ has no real locus.`,
    extraEquations: [
      { label: 'Circle Radius Squared', expression: 'r^2 = g^2 + f^2 - c \\quad (g=D/2,\\; f=E/2)' },
    ],
  },
  'mth103-t07': {
    markdown: `
## Question-Bank Mastery Addendum: Bearings & Easting / Northing Components
A **three-figure bearing** $\\theta$ is measured **clockwise from True North** ($000^\\circ$ to $360^\\circ$). For a displacement of magnitude $d$ on bearing $\\theta$:
- **Easting (East–West / $x$-component):** $E = d\\sin\\theta$
- **Northing (North–South / $y$-component):** $N = d\\cos\\theta$
- **Trap:** In bearings, **East uses $\\sin\\theta$** and **North uses $\\cos\\theta$** — the opposite of standard polar angles measured anticlockwise from $+x$!`,
    extraEquations: [
      { label: 'Bearing Easting & Northing', expression: 'E = d\\sin\\theta,\\quad N = d\\cos\\theta' },
    ],
  },
  'mth103-t08': {
    markdown: `
## Question-Bank Mastery Addendum: Identity Verification & Sum-to-Product Factorization
### 1. Identity Verification Strategy
Transform the **more complex side** toward the simpler side using Pythagorean identities ($\\sin^2\\theta + \\cos^2\\theta = 1$, $1+\\tan^2\\theta = \\sec^2\\theta$, $1+\\cot^2\\theta = \\csc^2\\theta$), rewrite everything in $\\sin$ and $\\cos$, and never cross-multiply across an unproved equality.

### 2. Sum-to-Product Factorization Formulas
- $\\sin A + \\sin B = 2\\sin\\!\\left(\\frac{A+B}{2}\\right)\\cos\\!\\left(\\frac{A-B}{2}\\right)$
- $\\sin A - \\sin B = 2\\cos\\!\\left(\\frac{A+B}{2}\\right)\\sin\\!\\left(\\frac{A-B}{2}\\right)$
- $\\cos A + \\cos B = 2\\cos\\!\\left(\\frac{A+B}{2}\\right)\\cos\\!\\left(\\frac{A-B}{2}\\right)$
- $\\cos A - \\cos B = -2\\sin\\!\\left(\\frac{A+B}{2}\\right)\\sin\\!\\left(\\frac{A-B}{2}\\right)$`,
  },
  'mth103-t09': {
    markdown: `
## Question-Bank Mastery Addendum: Principal Solution (cos) & Counting Roots in $[0, 2\\pi)$
- **Principal solution for cosine:** $\\cos\\theta = c$ ($|c| \\le 1$) has principal value $\\alpha = \\arccos(c) \\in [0, \\pi]$, and general solution $\\theta = 2n\\pi \\pm \\alpha$.
- **Counting roots in $[0, 2\\pi)$:** For $\\sin(k\\theta) = c$ or $\\cos(k\\theta) = c$ with integer $k > 0$:
  - If $|c| < 1$: **exact count = $2k$** roots in $[0, 2\\pi)$.
  - If $|c| = 1$: **exact count = $k$** roots in $[0, 2\\pi)$.
  - For $\\tan(k\\theta) = c$: **exact count = $2k$** roots in $[0, 2\\pi)$ (since period of $\\tan$ is $\\pi$).
  - If $|c| > 1$ for sine/cosine: **$0$ real roots**.`,
  },
  'mth103-t11': {
    markdown: `
## Question-Bank Mastery Addendum: 3D Dot Product, Cross Product Area, Projection & Orthogonality
For 3D vectors $\\mathbf{a} = (a_1, a_2, a_3)$ and $\\mathbf{b} = (b_1, b_2, b_3)$:
1. **3D Dot Product:** $\\mathbf{a} \\cdot \\mathbf{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$.
2. **Orthogonality Condition:** Two non-zero vectors are perpendicular iff $\\mathbf{a} \\cdot \\mathbf{b} = 0$.
3. **Scalar Projection of $\\mathbf{a}$ onto $\\mathbf{b}$:**
$$\\operatorname{comp}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{b}|}$$
4. **Cross Product Parallelogram Area:**
$$\\mathbf{a} \\times \\mathbf{b} = (a_2 b_3 - a_3 b_2,\\; a_3 b_1 - a_1 b_3,\\; a_1 b_2 - a_2 b_1)$$
$$\\text{Area}_{\\text{parallelogram}} = |\\mathbf{a} \\times \\mathbf{b}|, \\qquad \\text{Area}_{\\text{triangle}} = \\tfrac{1}{2}|\\mathbf{a} \\times \\mathbf{b}|$$`,
    extraEquations: [
      { label: 'Scalar Projection', expression: '\\operatorname{comp}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|}' },
      { label: 'Parallelogram Area', expression: 'A = |\\mathbf{a} \\times \\mathbf{b}|' },
    ],
  },
  'mth103-t12': {
    markdown: `
## Question-Bank Mastery Addendum: Linear Combinations, Maximum Resultant & Equilibrant Magnitude
- **Linear combinations:** Compute $\\alpha\\mathbf{u} + \\beta\\mathbf{v}$ componentwise: $(\\alpha u_1 + \\beta v_1,\\; \\alpha u_2 + \\beta v_2,\\; \\alpha u_3 + \\beta v_3)$.
- **Maximum resultant magnitude:** For two vectors of magnitudes $A, B$, the resultant ranges between $|A - B| \\le R \\le A + B$. Maximum $R_{\\max} = A + B$ occurs at $\\theta = 0^\\circ$ (same direction).
- **Equilibrant magnitude:** The **equilibrant** $\\mathbf{E} = -\\mathbf{R}$ has the **exact same magnitude** as the resultant ($|\\mathbf{E}| = |\\mathbf{R}|$) and points in the **opposite direction** ($180^\\circ$ reversed) so that $\\mathbf{R} + \\mathbf{E} = \\mathbf{0}$.`,
  },
  'mth103-t13': {
    markdown: `
## Question-Bank Mastery Addendum: Rectangular Resolution & Unit Vector Normalization
- **Rectangular resolution:** A vector of magnitude $V$ at angle $\\theta$ above the $+x$-axis decomposes into orthogonal components $V_x = V\\cos\\theta$ and $V_y = V\\sin\\theta$, with $V = \\sqrt{V_x^2 + V_y^2}$ and $\\tan\\theta = V_y / V_x$.
- **Unit vector normalization:** For any non-zero vector $\\mathbf{v}$, the unit vector in the same direction is:
$$\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{|\\mathbf{v}|} = \\frac{v_1\\mathbf{i} + v_2\\mathbf{j} + v_3\\mathbf{k}}{\\sqrt{v_1^2 + v_2^2 + v_3^2}}$$
Check that $|\\hat{\\mathbf{v}}| = 1$.`,
    extraEquations: [
      { label: 'Unit Vector Normalization', expression: '\\hat{\\mathbf{v}} = \\frac{\\mathbf{v}}{|\\mathbf{v}|}' },
    ],
  },
  'mth103-t14': {
    markdown: `
## Question-Bank Mastery Addendum: $0/0$ Factorization Limits & Exponential Limit Definition
- **$0/0$ factorization limits:** When direct substitution yields $0/0$, factor numerator and denominator, cancel the offending zero factor $(x - a)$, then substitute $x = a$ into the simplified expression.
- **Exponential limit definition:**
$$\\lim_{x\\to\\infty}\\left(1 + \\frac{k}{x}\\right)^{mx} = e^{km}, \\qquad \\lim_{h\\to 0}\\frac{e^{kh} - 1}{h} = k$$
Recognizing this standard Euler form avoids messy expansion or L'Hôpital mistakes.`,
    extraEquations: [
      { label: 'Standard Exponential Limit', expression: '\\lim_{x\\to\\infty}\\left(1 + \\frac{k}{x}\\right)^{mx} = e^{km}' },
    ],
  },
  'mth103-t16': {
    markdown: `
## Question-Bank Mastery Addendum: Rectilinear Kinematics ($v = ds/dt$)
Given position $s(t)$ as a function of time $t$:
- **Instantaneous velocity:** $v(t) = \\frac{ds}{dt}$
- **Instantaneous acceleration:** $a(t) = \\frac{dv}{dt} = \\frac{d^2 s}{dt^2}$
- **Momentarily at rest:** Solve $v(t) = 0$; **constant velocity / zero acceleration:** solve $a(t) = 0$.`,
  },
  'mth103-t17': {
    markdown: `
## Question-Bank Mastery Addendum: Exponential/Logarithmic $u$-Substitution & Displacement from Velocity
- **Exponential substitution:** $\\int f'(x)e^{f(x)}\\,dx = e^{f(x)} + C$ (set $u = f(x)$, $du = f'(x)\\,dx$). For $\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + C$.
- **Logarithmic $u$-substitution:** $\\int \\frac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$ (classic recognition pattern!).
- **Displacement from velocity:** Net displacement over $[t_1, t_2]$ is the **signed definite integral**:
$$\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt$$
(Whereas **total distance** integrates $|v(t)|$ by splitting at zeros of $v(t)$.)`,
    extraEquations: [
      { label: 'Logarithmic u-Substitution', expression: '\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C' },
      { label: 'Net Displacement from Velocity', expression: '\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt' },
    ],
  },
};
