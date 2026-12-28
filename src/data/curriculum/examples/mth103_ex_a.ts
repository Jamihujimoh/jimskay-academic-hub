export const MTH103_EXAMPLES_A: Record<string, string> = {
  'mth103-t01': `

## Step-by-Step Worked Examples Bank: Coordinate Geometry

### Example 1 — Triangle Area & Collinearity Using the Shoelace Formula
**Problem:** Find the area of $\\triangle ABC$ with vertices $A(-2, 1)$, $B(4, 3)$, $C(2, -5)$.

**Step-by-Step Solution:**
- **Step 1 — Apply the Shoelace Formula:**
  $$\\text{Area} = \\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$$
- **Step 2 — Substitute carefully (watch double minus signs!):**
  - $x_1(y_2 - y_3) = (-2)(3 - (-5)) = (-2)(8) = -16$
  - $x_2(y_3 - y_1) = 4(-5 - 1) = 4(-6) = -24$
  - $x_3(y_1 - y_2) = 2(1 - 3) = 2(-2) = -4$
- **Step 3 — Sum, take absolute value, divide by $2$:**
  $$\\text{Area} = \\frac{1}{2}|-16 - 24 - 4| = \\frac{1}{2}(44) = \\mathbf{22\\text{ sq. units}}$$

### Example 2 — Locus Forming a Right Angle
**Problem:** Find the locus of point $P(x, y)$ such that $PA$ is perpendicular to $PB$, given $A(-3, 0)$ and $B(3, 0)$.

**Step-by-Step Solution:**
- **Step 1 — Express orthogonality using Pythagoras ($PA^2 + PB^2 = AB^2$, safer than slopes!):**
  - $PA^2 = (x + 3)^2 + y^2$, $PB^2 = (x - 3)^2 + y^2$, $AB^2 = 6^2 = 36$.
- **Step 2 — Substitute and expand:**
  $$(x^2 + 6x + 9 + y^2) + (x^2 - 6x + 9 + y^2) = 36$$
- **Step 3 — Simplify:** $2x^2 + 2y^2 + 18 = 36 \\implies \\mathbf{x^2 + y^2 = 9}$ (excluding $A, B$ themselves — Thales' semicircle theorem!).`,

  'mth103-t02': `

## Step-by-Step Worked Examples Bank: Cartesian Coordinates

### Example 1 — Multi-Step Transformation of a Point
**Problem:** A point $P(4, -2)$ is reflected in the line $y = x$, then rotated $90^\\circ$ anticlockwise about the origin, then translated by $(-3, 5)$. Find the final image $P'''$.

**Step-by-Step Solution:**
- **Step 1 — Reflect $(x, y)$ in $y = x \\to (y, x)$:** $P(4, -2) \\to P'(-2, 4)$.
- **Step 2 — Rotate $(x, y)$ by $90^\\circ$ anticlockwise $\\to (-y, x)$:** $P'(-2, 4) \\to P''(-4, -2)$.
- **Step 3 — Translate by $(-3, 5)$:** $P''' = (-4 - 3,\\; -2 + 5) = \\mathbf{(-7, 3)}$.

### Example 2 — Classifying a Quadrilateral From 4 Vertices
**Problem:** Classify quadrilateral $ABCD$ with $A(0,0), B(3,4), C(8,4), D(5,0)$.

**Step-by-Step Solution:**
- **Step 1 — Check side lengths:**
  - $AB = \\sqrt{3^2+4^2} = 5$ | $BC = \\sqrt{5^2+0^2} = 5$ | $CD = \\sqrt{(-3)^2+(-4)^2} = 5$ | $DA = 5$.
- **Step 2 — Check diagonals:**
  - $AC = \\sqrt{8^2+4^2} = \\sqrt{80}$ | $BD = \\sqrt{2^2+(-4)^2} = \\sqrt{20}$ (unequal $\\implies$ NOT a square!).
- **Final Answer:** All 4 sides equal, diagonals unequal $\\implies$ **$ABCD$ is a rhombus**!`,

  'mth103-t03': `

## Step-by-Step Worked Examples Bank: Straight Lines

### Example 1 — Distance Between Two Parallel Lines
**Problem:** Find the exact perpendicular distance between $3x - 4y + 7 = 0$ and $6x - 8y - 11 = 0$.

**Step-by-Step Solution:**
- **Step 1 — Equalize coefficients of $x$ and $y$ FIRST (divide eq. 2 by $2$!):**
  $$3x - 4y - 5.5 = 0$$
- **Step 2 — Apply $d = \\dfrac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$:**
  $$d = \\frac{|7 - (-5.5)|}{\\sqrt{3^2 + (-4)^2}} = \\frac{12.5}{5} = \\mathbf{2.5\\text{ units}}$$

### Example 2 — Finding the Image (Reflection) of a Point in a Line
**Problem:** Find the reflection $P'$ of $P(4, 1)$ across the line $x - y + 1 = 0$.

**Step-by-Step Solution:**
- **Step 1 — Line slope is $+1$, so perpendicular line through $P(4, 1)$ has slope $-1$:**
  $$y - 1 = -1(x - 4) \\implies y = 5 - x$$
- **Step 2 — Find the foot of perpendicular $M$ (intersection with $x - y + 1 = 0$):**
  $$x - (5 - x) + 1 = 0 \\implies 2x = 4 \\implies x = 2,\\; y = 3 \\implies M = (2, 3)$$
- **Step 3 — $M$ is the midpoint of $PP'$, so $P' = 2M - P$:**
  $$P' = (2(2) - 4,\\; 2(3) - 1) = \\mathbf{(0, 5)}$$
- **Check:** Midpoint of $(4,1)$ and $(0,5)$ is $(2,3)$, which lies on $x-y+1=0$ ($2-3+1=0$). $\\checkmark$`,

  'mth103-t04': `

## Step-by-Step Worked Examples Bank: Gradient & Intercepts

### Example 1 — Inclination Angle & Perpendicular Line
**Problem:** Find the angle of inclination $\\alpha$ of $x + \\sqrt{3}y - 6 = 0$ with the positive $x$-axis, and find its $x$- and $y$-intercepts.

**Step-by-Step Solution:**
- **Step 1 — Rearrange into $y = mx + c$:**
  $$y = -\\frac{1}{\\sqrt{3}}x + \\frac{6}{\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}x + 2\\sqrt{3} \\implies m = -\\frac{1}{\\sqrt{3}}$$
- **Step 2 — Solve $\\tan\\alpha = -\\frac{1}{\\sqrt{3}}$ with $0^\\circ \\le \\alpha < 180^\\circ$:**
  Reference angle is $30^\\circ$; since $m < 0$, $\\alpha$ is **obtuse (Q2)**: $\\alpha = 180^\\circ - 30^\\circ = \\mathbf{150^\\circ}$.
- **Step 3 — Intercepts:**
  - $x$-int ($y=0$): $x = 6 \\implies \\mathbf{(6, 0)}$.
  - $y$-int ($x=0$): $\\sqrt{3}y = 6 \\implies \\mathbf{(0, 2\\sqrt{3})}$.

### Example 2 — Finding Unknown Parameter for Perpendicular Lines
**Problem:** For what value of $k$ is the line passing through $(k, 3)$ and $(2, -1)$ perpendicular to $2x + 3y - 5 = 0$?

**Step-by-Step Solution:**
- **Step 1 — Find slope of given line:** $m_1 = -\\frac{2}{3}$.
- **Step 2 — Required perpendicular slope:** $m_2 = -\\frac{1}{m_1} = +\\frac{3}{2}$.
- **Step 3 — Equate slopes:** $\\dfrac{3 - (-1)}{k - 2} = \\dfrac{3}{2} \\implies \\dfrac{4}{k - 2} = \\dfrac{3}{2} \\implies 3(k - 2) = 8 \\implies \\mathbf{k = \\frac{14}{3}}$.`,

  'mth103-t05': `

## Step-by-Step Worked Examples Bank: Distance & Midpoint

### Example 1 — Internal vs External Division Comparison
**Problem:** Given $A(2, -1)$ and $B(8, 5)$, find the point dividing $AB$ in the ratio $2 : 1$ **(a)** internally and **(b)** externally.

**Step-by-Step Solution:**
- **Step 1 — Internal ($m=2, n=1$, sum $=3$):**
  $$P = \\left(\\frac{2(8) + 1(2)}{2 + 1},\\; \\frac{2(5) + 1(-1)}{2 + 1}\\right) = \\left(\\frac{18}{3},\\; \\frac{9}{3}\\right) = \\mathbf{(6, 3)}$$
- **Step 2 — External ($m=2, n=1$, difference $=1$):**
  $$Q = \\left(\\frac{2(8) - 1(2)}{2 - 1},\\; \\frac{2(5) - 1(-1)}{2 - 1}\\right) = \\left(\\frac{14}{1},\\; \\frac{11}{1}\\right) = \\mathbf{(14, 11)}$$
- **Sanity check:** $B(8,5)$ lies between $P(6,3)$ and $Q(14,11)$, and $BQ = 2\\cdot PB$! $\\checkmark$

### Example 2 — Finding a Point on the $x$-Axis Equidistant From Two Points
**Problem:** Find the point $P(x, 0)$ on the $x$-axis equidistant from $A(2, -5)$ and $B(-2, 9)$.

**Step-by-Step Solution:**
- **Step 1 — Set $PA^2 = PB^2$:** $(x - 2)^2 + (-5)^2 = (x + 2)^2 + 9^2$.
- **Step 2 — Expand ($x^2$ cancels on both sides!):**
  $$x^2 - 4x + 4 + 25 = x^2 + 4x + 4 + 81 \\implies -8x = 56 \\implies x = -7$$
- **Final Answer:** $\\mathbf{P(-7, 0)}$. *Check:* $PA^2 = 81+25 = 106$; $PB^2 = 25+81 = 106$. $\\checkmark$`,

  'mth103-t06': `

## Step-by-Step Worked Examples Bank: Equations of Circles

### Example 1 — Circle Touching the $x$-Axis With Known Centre & Point
**Problem:** Find the equation of the circle with centre $(3, 4)$ that touches the $x$-axis, and find the length of the tangent from $(10, 4)$ to this circle.

**Step-by-Step Solution:**
- **Step 1 — Determine radius from tangency to $x$-axis:** $r = |y_{\\text{centre}}| = |4| = 4$.
- **Step 2 — Write standard equation:** $(x - 3)^2 + (y - 4)^2 = 16 \\implies \\mathbf{x^2 + y^2 - 6x - 8y + 9 = 0}$.
- **Step 3 — Length of tangent from $P(10, 4)$ using $L = \\sqrt{S(x_1, y_1)}$:**
  $$L = \\sqrt{10^2 + 4^2 - 6(10) - 8(4) + 9} = \\sqrt{100 + 16 - 60 - 32 + 9} = \\sqrt{33} \\approx \\mathbf{5.74\\text{ units}}$$
  *(Right-triangle check: $d = 10-3 = 7$, $r = 4 \\implies L = \\sqrt{49 - 16} = \\sqrt{33}$. $\\checkmark$)*

### Example 2 — Finding the Common Chord & Length of Two Circles
**Problem:** Find the equation of the common chord of $C_1: x^2 + y^2 = 16$ and $C_2: x^2 + y^2 - 8x = 0$.

**Step-by-Step Solution:**
- **Step 1 — Subtract $S_1 - S_2 = 0$ (both already have coeff $1$ on $x^2, y^2$!):**
  $$-16 - (-8x) = 0 \\implies 8x = 16 \\implies \\mathbf{x = 2}$$
- **Step 2 — Substitute $x = 2$ back into $x^2 + y^2 = 16$:**
  $$4 + y^2 = 16 \\implies y = \\pm 2\\sqrt{3}$$
- **Final Answer:** Common chord line is **$x = 2$**; its length is $2\\sqrt{3} - (-2\\sqrt{3}) = \\mathbf{4\\sqrt{3}}$.`,

  'mth103-t07': `

## Step-by-Step Worked Examples Bank: Trigonometric Ratios

### Example 1 — Evaluating Exact Multi-Angle Expressions Without a Calculator
**Problem:** Find the exact value of $\\dfrac{\\sin 150^\\circ \\cos 240^\\circ}{\\tan 315^\\circ \\sec 300^\\circ}$.

**Step-by-Step Solution:**
- **Step 1 — Find each value via reference angle + CAST quadrant:**
  - $\\sin 150^\\circ$ (Q2, $+$, ref $30^\\circ$) $= +\\frac{1}{2}$
  - $\\cos 240^\\circ$ (Q3, $-$, ref $60^\\circ$) $= -\\frac{1}{2}$
  - $\\tan 315^\\circ$ (Q4, $-$, ref $45^\\circ$) $= -1$
  - $\\sec 300^\\circ = 1/\\cos 300^\\circ$ (Q4, $+$, ref $60^\\circ$) $= +2$
- **Step 2 — Substitute and simplify:**
  $$\\frac{(1/2)(-1/2)}{(-1)(2)} = \\frac{-1/4}{-2} = \\mathbf{\\frac{1}{8}}$$

### Example 2 — Given One Ratio & Quadrant, Find All Others
**Problem:** Given $\\tan\\theta = -\\frac{8}{15}$ and $\\frac{\\pi}{2} < \\theta < \\pi$ (Q2), find $\\sin\\theta$, $\\cos\\theta$, and $\\sin 2\\theta$.

**Step-by-Step Solution:**
- **Step 1 — Reference right triangle:** opp $= 8$, adj $= 15 \\implies$ hyp $= \\sqrt{64 + 225} = \\sqrt{289} = 17$.
- **Step 2 — Stamp Q2 signs (only $\\sin, \\csc$ positive!):**
  $$\\sin\\theta = +\\frac{8}{17}, \\qquad \\cos\\theta = -\\frac{15}{17}$$
- **Step 3 — Compute $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$:**
  $$\\sin 2\\theta = 2\\left(\\frac{8}{17}\\right)\\left(-\\frac{15}{17}\\right) = \\mathbf{-\\frac{240}{289}}$$`,

  'mth103-t08': `

## Step-by-Step Worked Examples Bank: Trigonometric Identities

### Example 1 — Conjugate Multiplication Proof
**Problem:** Prove that $\\sqrt{\\dfrac{1 + \\sin\\theta}{1 - \\sin\\theta}} = \\sec\\theta + \\tan\\theta$ for acute $\\theta$.

**Step-by-Step Solution:**
- **Step 1 — Multiply inside the square root by conjugate $(1 + \\sin\\theta)$:**
  $$\\text{LHS} = \\sqrt{\\frac{(1 + \\sin\\theta)^2}{1 - \\sin^2\\theta}} = \\sqrt{\\frac{(1 + \\sin\\theta)^2}{\\cos^2\\theta}}$$
- **Step 2 — Since $\\theta$ is acute, both $(1+\\sin\\theta) > 0$ and $\\cos\\theta > 0$:**
  $$= \\frac{1 + \\sin\\theta}{\\cos\\theta} = \\frac{1}{\\cos\\theta} + \\frac{\\sin\\theta}{\\cos\\theta} = \\mathbf{\\sec\\theta + \\tan\\theta} \\quad \\square$$

### Example 2 — Exact Evaluation Using Compound-Angle Identity
**Problem:** Find the exact value of $\\cos 75^\\circ$ and $\\tan 15^\\circ$ (rationalised).

**Step-by-Step Solution:**
- **Step 1 — $\\cos 75^\\circ = \\cos(45^\\circ + 30^\\circ)$:**
  $$= \\cos 45^\\circ\\cos 30^\\circ - \\sin 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2} = \\mathbf{\\frac{\\sqrt{6} - \\sqrt{2}}{4}}$$
- **Step 2 — $\\tan 15^\\circ = \\tan(45^\\circ - 30^\\circ)$:**
  $$= \\frac{1 - 1/\\sqrt{3}}{1 + 1/\\sqrt{3}} = \\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1} = \\frac{(\\sqrt{3}-1)^2}{3 - 1} = \\frac{4 - 2\\sqrt{3}}{2} = \\mathbf{2 - \\sqrt{3}}$$`,

  'mth103-t09': `

## Step-by-Step Worked Examples Bank: Trigonometric Equations

### Example 1 — Stretched Domain Multiple-Angle Equation
**Problem:** Solve $\\sin(2x - 30^\\circ) = \\frac{\\sqrt{3}}{2}$ for $0^\\circ \\le x \\le 360^\\circ$.

**Step-by-Step Solution:**
- **Step 1 — Stretch the interval for $u = 2x - 30^\\circ$:**
  $-30^\\circ \\le 2x - 30^\\circ \\le 690^\\circ$.
- **Step 2 — Reference angle is $60^\\circ$; $\\sin > 0$ in Q1 & Q2 (add $360^\\circ$ for next cycle!):**
  $$u = 60^\\circ,\\; 120^\\circ,\\; 420^\\circ,\\; 480^\\circ$$
  *(Check: $480+360=840 > 690$, stop! Previous: $120-360=-240 < -30$, stop!)*
- **Step 3 — Solve $x = \\frac{u + 30^\\circ}{2}$ for every value:**
  $$\\mathbf{x = 45^\\circ,\\; 75^\\circ,\\; 225^\\circ,\\; 255^\\circ}$$

### Example 2 — Factorising Without Losing Roots
**Problem:** Solve $\\tan x \\sin x = \\tan x$ for $0 \\le x < 2\\pi$.

**Step-by-Step Solution:**
- **Step 1 — NEVER divide by $\\tan x$! Move everything to LHS and factor:**
  $$\\tan x(\\sin x - 1) = 0 \\implies \\tan x = 0 \\text{ or } \\sin x = 1$$
- **Step 2 — Solve each factor carefully (watch domain of $\\tan x$!):**
  - $\\tan x = 0 \\implies \\mathbf{x = 0,\\; \\pi}$.
  - $\\sin x = 1 \\implies x = \\frac{\\pi}{2}$ — **WAIT: $\\tan(\\frac{\\pi}{2})$ IS UNDEFINED!! REJECT $x = \\frac{\\pi}{2}$!!**
- **Final Answer:** $\\mathbf{x = 0,\\; \\pi}$ only! *(Classic examiner trap — checking domain saves 2 full marks!)*`,
};
