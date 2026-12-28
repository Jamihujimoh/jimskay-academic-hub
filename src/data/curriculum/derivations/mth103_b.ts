export const MTH103_DERIVATIONS_B: Record<string, string> = {
  'mth103-t10': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Calculus Demands Radians Instead of Degrees (Deep Conceptual Explanation)
A degree is an arbitrary human convention ($1/360$ of a turn). A **radian** is a natural geometric ratio: $\\theta = \\frac{s}{r}$ (arc length divided by radius). Because $s$ and $r$ share the same length unit, radians are **dimensionless**!

That is why $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$ and $\\frac{d}{d\\theta}(\\sin\\theta) = \\cos\\theta$ hold **only** in radians — in degrees, an ugly factor of $\\frac{\\pi}{180}$ appears in every derivative!

### 2. First-Principles Derivations

#### A. Arc Length & Sector Area
Since a full circle has circumference $C = 2\\pi r$, angle $2\\pi$ rad, and area $A_{\\text{circle}} = \\pi r^2$, arc length and sector area are directly proportional to the central angle $\\theta$ (in radians):
$$\\frac{s}{2\\pi r} = \\frac{\\theta}{2\\pi} \\implies s = r\\theta$$
$$\\frac{A_{\\text{sector}}}{\\pi r^2} = \\frac{\\theta}{2\\pi} \\implies A_{\\text{sector}} = \\frac{1}{2}r^2\\theta = \\frac{1}{2}rs$$

#### B. Area of a Circular Segment
A chord connecting the ends of a sector of radius $r$ and angle $\\theta$ cuts off an isosceles triangle with two sides $r$ and included angle $\\theta$. Its area is $A_\\triangle = \\frac{1}{2}r^2\\sin\\theta$. Subtracting triangle from sector:
$$A_{\\text{segment}} = A_{\\text{sector}} - A_\\triangle = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$$
(Here $\\theta$ **must** be in radians for the first $\\theta$!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A sector of a circle has radius $r = 10\\text{ cm}$ and central angle $108^\\circ$. Find:
(a) the exact arc length; (b) the perimeter of the sector; (c) the area of the **minor segment** cut off by the chord (to 2 d.p.).

**Step 1 — Convert $108^\\circ$ to radians**:
$$\\theta = 108^\\circ \\times \\frac{\\pi}{180^\\circ} = \\frac{108}{180}\\pi = \\frac{3\\pi}{5}\\text{ rad} \\approx 1.8850\\text{ rad}$$
(Check: divide top and bottom by $36$: $108/36 = 3$, $180/36 = 5$ ✓)

**Step 2 — Exact arc length & sector perimeter**:
$$s = r\\theta = 10 \\times \\frac{3\\pi}{5} = 6\\pi\\text{ cm} \\approx 18.85\\text{ cm}$$
Perimeter includes **both straight radii** plus the arc:
$$P = 2r + s = 20 + 6\\pi\\text{ cm} \\approx 38.85\\text{ cm}$$

**Step 3 — Minor segment area**:
$$A_{\\text{seg}} = \\frac{1}{2}(10)^2\\left(\\frac{3\\pi}{5} - \\sin 108^\\circ\\right) = 50(1.8850 - 0.9511)$$
$$= 50(0.9339) = 46.70\\text{ cm}^2$$

**Sanity check**: Whole sector area $= \\frac{1}{2}(100)(1.8850) = 94.25\\text{ cm}^2$; triangle area $= \\frac{1}{2}(100)(0.9511) = 47.55\\text{ cm}^2$; difference $= 94.25 - 47.55 = 46.70\\text{ cm}^2$ ✓

**Common Mistake**: Substituting $108$ directly into $\\frac{1}{2}r^2(\\theta - \\sin\\theta)$ without converting degrees to radians first!
`,

  'mth103-t11': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Vectors Require Both Magnitude and Direction (Deep Conceptual Explanation)
A **scalar** (mass, temperature, speed) is fully specified by a number with unit. A **vector** (displacement, velocity, force) specifies **magnitude and direction**, represented by an arrow $\\vec{a} = a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k}$.

- Two vectors are **equal** iff all corresponding components match (their starting points don't matter — free vectors).
- A **unit vector** $\\hat{\\mathbf{a}} = \\frac{\\mathbf{a}}{|\\mathbf{a}|}$ has length exactly $1$ and isolates pure direction.
- **Parallel condition**: $\\mathbf{a} \\parallel \\mathbf{b} \\iff \\mathbf{b} = \\lambda\\mathbf{a}$ for some scalar $\\lambda \\neq 0$.

### 2. First-Principles Derivation: Magnitude & Direction Cosines in 3D
To find $|\\mathbf{a}|$ for $\\mathbf{a} = (a_1, a_2, a_3)$, apply Pythagoras twice:
1. Diagonal in the $xy$-plane: $d_{xy}^2 = a_1^2 + a_2^2$.
2. Space diagonal with vertical component $a_3$: $|\\mathbf{a}|^2 = d_{xy}^2 + a_3^2 = a_1^2 + a_2^2 + a_3^2$.
$$|\\mathbf{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$$
The angles $\\alpha, \\beta, \\gamma$ that $\\mathbf{a}$ makes with the positive $x, y, z$ axes define **direction cosines**:
$$\\cos\\alpha = \\frac{a_1}{|\\mathbf{a}|}, \\qquad \\cos\\beta = \\frac{a_2}{|\\mathbf{a}|}, \\qquad \\cos\\gamma = \\frac{a_3}{|\\mathbf{a}|}$$
Square and add all three:
$$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = \\frac{a_1^2 + a_2^2 + a_3^2}{|\\mathbf{a}|^2} = \\frac{|\\mathbf{a}|^2}{|\\mathbf{a}|^2} = 1$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Given $\\mathbf{a} = 2\\mathbf{i} - 3\\mathbf{j} + 6\\mathbf{k}$:
(a) Find $|\\mathbf{a}|$ and the unit vector $\\hat{\\mathbf{a}}$.
(b) Find a vector $\\mathbf{b}$ of magnitude $21$ acting in the **opposite** direction to $\\mathbf{a}$.
(c) Verify the direction-cosine identity.

**Step 1 — Magnitude**:
$$|\\mathbf{a}| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$$

**Step 2 — Unit vector**:
$$\\hat{\\mathbf{a}} = \\frac{\\mathbf{a}}{|\\mathbf{a}|} = \\frac{2}{7}\\mathbf{i} - \\frac{3}{7}\\mathbf{j} + \\frac{6}{7}\\mathbf{k}$$

**Step 3 — Vector $\\mathbf{b}$ (scale by $-21$)**:
$$\\mathbf{b} = -21\\hat{\\mathbf{a}} = -21\\left(\\frac{2}{7}\\mathbf{i} - \\frac{3}{7}\\mathbf{j} + \\frac{6}{7}\\mathbf{k}\\right) = -6\\mathbf{i} + 9\\mathbf{j} - 18\\mathbf{k}$$
Sanity check: $|\\mathbf{b}| = \\sqrt{36 + 81 + 324} = \\sqrt{441} = 21$ ✓

**Step 4 — Direction cosines check**:
$$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = \\left(\\frac{2}{7}\\right)^2 + \\left(-\\frac{3}{7}\\right)^2 + \\left(\\frac{6}{7}\\right)^2 = \\frac{4 + 9 + 36}{49} = \\frac{49}{49} = 1 \\;\\checkmark$$

**Common Mistake**: Writing $\\sqrt{(-3)^2} = -3$ inside the magnitude sum — every squared component is strictly non-negative!
`,

  'mth103-t12': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Geometric & Algebraic Vector Addition (Deep Conceptual Explanation)
- **Triangle Law** (head-to-tail): place tail of $\\mathbf{b}$ at head of $\\mathbf{a}$; the resultant $\\mathbf{a} + \\mathbf{b}$ runs from tail of $\\mathbf{a}$ to head of $\\mathbf{b}$.
- **Parallelogram Law**: place both tails at the origin; $\\mathbf{a} + \\mathbf{b}$ is the diagonal from the origin, and $\\mathbf{a} - \\mathbf{b}$ is the *other* diagonal pointing from the head of $\\mathbf{b}$ to the head of $\\mathbf{a}$.
- **Displacement Vector Rule**: $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$ (**head minus tail**!).

### 2. First-Principles Derivation: Magnitude of the Resultant (Cosine Law Link)
For vectors $\\mathbf{a}$ and $\\mathbf{b}$ placed tail-to-tail with angle $\\theta$ between them, the interior angle opposite $\\mathbf{a} + \\mathbf{b}$ in the head-to-tail triangle is $(180^\\circ - \\theta)$. Apply the Cosine Rule using $\\cos(180^\\circ - \\theta) = -\\cos\\theta$:
$$|\\mathbf{a} + \\mathbf{b}|^2 = |\\mathbf{a}|^2 + |\\mathbf{b}|^2 - 2|\\mathbf{a}||\\mathbf{b}|\\cos(180^\\circ - \\theta)$$
$$= |\\mathbf{a}|^2 + |\\mathbf{b}|^2 + 2|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$$
Notice the **plus sign** when $\\theta$ is the tail-to-tail angle! (For $\\mathbf{a} - \\mathbf{b}$, the sign flips to minus: $|\\mathbf{a} - \\mathbf{b}|^2 = |\\mathbf{a}|^2 + |\\mathbf{b}|^2 - 2|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$.)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Two vectors have magnitudes $|\\mathbf{a}| = 6$ and $|\\mathbf{b}| = 8$ with angle $\\theta = 60^\\circ$ between them. Find $|\\mathbf{a} + \\mathbf{b}|$ and $|\\mathbf{a} - \\mathbf{b}|$, and verify the **Parallelogram Law**: $|\\mathbf{a}+\\mathbf{b}|^2 + |\\mathbf{a}-\\mathbf{b}|^2 = 2(|\\mathbf{a}|^2 + |\\mathbf{b}|^2)$.

**Step 1 — Compute $|\\mathbf{a} + \\mathbf{b}|$** (note $\\cos 60^\\circ = \\frac{1}{2}$):
$$|\\mathbf{a} + \\mathbf{b}|^2 = 6^2 + 8^2 + 2(6)(8)\\left(\\frac{1}{2}\\right) = 36 + 64 + 48 = 148$$
$$|\\mathbf{a} + \\mathbf{b}| = \\sqrt{148} = 2\\sqrt{37} \\approx 12.17$$

**Step 2 — Compute $|\\mathbf{a} - \\mathbf{b}|$**:
$$|\\mathbf{a} - \\mathbf{b}|^2 = 6^2 + 8^2 - 2(6)(8)\\left(\\frac{1}{2}\\right) = 36 + 64 - 48 = 52$$
$$|\\mathbf{a} - \\mathbf{b}| = \\sqrt{52} = 2\\sqrt{13} \\approx 7.21$$

**Step 3 — Verify Parallelogram Law**:
- LHS $= 148 + 52 = 200$.
- RHS $= 2(6^2 + 8^2) = 2(36 + 64) = 2(100) = 200$ ✓

**Common Mistake**: Using the minus sign inside $|\\mathbf{a} + \\mathbf{b}|^2 = a^2 + b^2 - 2ab\\cos\\theta$ with the *tail-to-tail* angle $\\theta$ (which actually gives $|\\mathbf{a} - \\mathbf{b}|^2$!).
`,

  'mth103-t13': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Resolving into Components Simplifies Multi-Vector Problems (Deep Conceptual Explanation)
Adding 3 or 4 angled vectors geometrically with scale drawings is slow and error-prone. Resolving each vector into orthogonal $\\mathbf{i}$ (East/$x$) and $\\mathbf{j}$ (North/$y$) components lets you add all $x$-parts together and all $y$-parts together independently:
$$R_x = \\sum F_i \\cos\\theta_i, \\qquad R_y = \\sum F_i \\sin\\theta_i$$
$$|\\mathbf{R}| = \\sqrt{R_x^2 + R_y^2}, \\qquad \\tan\\theta_R = \\frac{R_y}{R_x}$$
(Angles $\\theta_i$ are measured counter-clockwise from the $+x$-axis so trig signs are automatic!)

### 2. First-Principles Derivation: Scalar Projection & Dot Product Link
Drop a perpendicular from the tip of vector $\\mathbf{a}$ onto the line of vector $\\mathbf{b}$. The right triangle formed has hypotenuse $|\\mathbf{a}|$ and adjacent side:
$$\\text{comp}_{\\mathbf{b}}\\mathbf{a} = |\\mathbf{a}|\\cos\\theta$$
Using $\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$:
$$\\text{comp}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{b}|}, \\qquad \\text{proj}_{\\mathbf{b}}\\mathbf{a} = \\left(\\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{b}|^2}\\right)\\mathbf{b}$$
In particular, $\\mathbf{a} \\perp \\mathbf{b} \\iff \\mathbf{a} \\cdot \\mathbf{b} = 0$!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Given $\\mathbf{u} = 3\\mathbf{i} - 4\\mathbf{j}$ and $\\mathbf{v} = 5\\mathbf{i} + 12\\mathbf{j}$, find:
(a) the exact angle $\\theta$ between $\\mathbf{u}$ and $\\mathbf{v}$;
(b) the scalar and vector projection of $\\mathbf{u}$ onto $\\mathbf{v}$.

**Step 1 — Compute dot product and both magnitudes**:
$$\\mathbf{u} \\cdot \\mathbf{v} = (3)(5) + (-4)(12) = 15 - 48 = -33$$
$$|\\mathbf{u}| = \\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5, \\qquad |\\mathbf{v}| = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$$

**Step 2 — Find angle $\\theta$**:
$$\\cos\\theta = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{|\\mathbf{u}||\\mathbf{v}|} = \\frac{-33}{5 \\times 13} = -\\frac{33}{65} \\approx -0.5077$$
Since $\\cos\\theta < 0$, $\\theta$ is **obtuse**:
$$\\theta = \\arccos(-0.5077) \\approx 120.51^\\circ$$

**Step 3 — Scalar & vector projections of $\\mathbf{u}$ onto $\\mathbf{v}$**:
$$\\text{comp}_{\\mathbf{v}}\\mathbf{u} = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{|\\mathbf{v}|} = \\frac{-33}{13} \\approx -2.54$$
(Negative sign means the shadow of $\\mathbf{u}$ points *opposite* to $\\mathbf{v}$!)
$$\\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\frac{-33}{13^2}(5\\mathbf{i} + 12\\mathbf{j}) = -\\frac{165}{169}\\mathbf{i} - \\frac{396}{169}\\mathbf{j}$$

**Common Mistake**: Dividing by $|\\mathbf{u}|$ instead of $|\\mathbf{v}|$ when projecting $\\mathbf{u}$ **onto $\\mathbf{v}$**. Always divide by the magnitude of the vector you project **onto**!
`,

  'mth103-t14': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Limits Measure Approach, Not Arrival (Deep Conceptual Explanation)
$\\lim_{x \\to a} f(x) = L$ means we can make $f(x)$ arbitrarily close to $L$ simply by keeping $x$ sufficiently close to $a$ (with **$x \\neq a$**). The actual value $f(a)$ doesn't even need to exist!

A two-sided limit exists **if and only if** both one-sided limits exist and agree:
$$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L$$
When direct substitution gives the indeterminate form $\\frac{0}{0}$, do **not** declare "undefined" — factor, rationalise the conjugate, or use standard trig limits to cancel the hidden zero factor!

### 2. First-Principles Derivations

#### A. Geometric Proof of $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$ (Squeeze Theorem)
For $0 < \\theta < \\frac{\\pi}{2}$ on the unit circle, compare three nested areas:
$$\\text{Area}(\\triangle OAP) < \\text{Area}(\\text{sector } OAP) < \\text{Area}(\\triangle OAT)$$
$$\\frac{1}{2}(1)(\\sin\\theta) < \\frac{1}{2}(1)^2\\theta < \\frac{1}{2}(1)(\\tan\\theta)$$
Multiply by $\\frac{2}{\\sin\\theta}$ ($> 0$):
$$1 < \\frac{\\theta}{\\sin\\theta} < \\frac{1}{\\cos\\theta}$$
Take reciprocals (reversing inequalities):
$$\\cos\\theta < \\frac{\\sin\\theta}{\\theta} < 1$$
As $\\theta \\to 0^+$, $\\cos\\theta \\to 1$. Since $\\frac{\\sin\\theta}{\\theta}$ is even, the same holds for $\\theta \\to 0^-$. By the **Squeeze Theorem**, $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$. $\\blacksquare$

#### B. Derived Limit: $\\lim_{\\theta \\to 0} \\frac{1 - \\cos\\theta}{\\theta} = 0$
Multiply top and bottom by $(1 + \\cos\\theta)$:
$$\\frac{1 - \\cos\\theta}{\\theta} \\cdot \\frac{1 + \\cos\\theta}{1 + \\cos\\theta} = \\frac{1 - \\cos^2\\theta}{\\theta(1 + \\cos\\theta)} = \\frac{\\sin^2\\theta}{\\theta(1 + \\cos\\theta)} = \\left(\\frac{\\sin\\theta}{\\theta}\\right)\\left(\\frac{\\sin\\theta}{1 + \\cos\\theta}\\right)$$
As $\\theta \\to 0$: $(1) \\times \\left(\\frac{0}{1 + 1}\\right) = 0$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Evaluate:
(a) $\\displaystyle \\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4}$ $\\qquad$ (b) $\\displaystyle \\lim_{x \\to 0} \\frac{\\sin 5x}{3x}$ $\\qquad$ (c) $\\displaystyle \\lim_{x \\to \\infty} \\frac{3x^2 - 5x + 1}{2x^2 + 7}$

#### Part (a) — Rationalise the numerator
Direct substitution gives $\\frac{2 - 2}{4 - 4} = \\frac{0}{0}$ (indeterminate). Multiply by conjugate $\\frac{\\sqrt{x} + 2}{\\sqrt{x} + 2}$:
$$\\lim_{x \\to 4} \\frac{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{x} + 2)} = \\lim_{x \\to 4} \\frac{\\cancel{x - 4}}{\\cancel{(x - 4)}(\\sqrt{x} + 2)} = \\frac{1}{\\sqrt{4} + 2} = \\frac{1}{4}$$

#### Part (b) — Match argument of sine
Multiply and divide by $5$ so the denominator matches $5x$:
$$\\lim_{x \\to 0} \\frac{\\sin 5x}{3x} = \\frac{5}{3}\\lim_{x \\to 0} \\frac{\\sin 5x}{5x} = \\frac{5}{3}(1) = \\frac{5}{3}$$

#### Part (c) — Divide numerator and denominator by highest power $x^2$
$$\\lim_{x \\to \\infty} \\frac{3 - \\frac{5}{x} + \\frac{1}{x^2}}{2 + \\frac{7}{x^2}} = \\frac{3 - 0 + 0}{2 + 0} = \\frac{3}{2}$$

**Common Mistake**: Concluding $\\frac{0}{0} = 1$ or $\\frac{0}{0} = 0$. Indeterminate means **more algebra is required**!
`,

  'mth103-t15': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. What Differentiation Actually Measures (Deep Conceptual Explanation)
The derivative $f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$ is the **instantaneous rate of change** of $f$ with respect to $x$, and geometrically the **exact gradient of the tangent line** at $(x, f(x))$.
Remember: **differentiability implies continuity**, but the converse is false (e.g. $f(x) = |x|$ is continuous at $0$ yet has a sharp corner there, so $f'(0)$ does not exist).

### 2. First-Principles Derivations

#### A. Power Rule from First Principles ($f(x) = x^n$, $n \\in \\mathbb{N}$)
$$f'(x) = \\lim_{h \\to 0} \\frac{(x + h)^n - x^n}{h}$$
Expand $(x + h)^n$ by the Binomial Theorem:
$$(x + h)^n = x^n + nx^{n-1}h + \\binom{n}{2}x^{n-2}h^2 + \\cdots + h^n$$
Subtract $x^n$ and divide every remaining term by $h$:
$$f'(x) = \\lim_{h \\to 0} \\left(nx^{n-1} + \\binom{n}{2}x^{n-2}h + \\cdots + h^{n-1}\\right)$$
Every term containing $h$ vanishes as $h \\to 0$:
$$f'(x) = nx^{n-1}$$

#### B. Product Rule from First Principles
Add and subtract the bridge term $u(x + h)v(x)$ in the numerator:
$$\\frac{u(x+h)v(x+h) - u(x)v(x)}{h} = u(x+h)\\frac{v(x+h) - v(x)}{h} + v(x)\\frac{u(x+h) - u(x)}{h}$$
Take $\\lim_{h \\to 0}$ (since $u$ is differentiable, it is continuous so $u(x+h) \\to u(x)$):
$$(uv)' = uv' + vu'$$

#### C. Derivative of $\\sin x$ from First Principles
$$\\frac{d}{dx}(\\sin x) = \\lim_{h \\to 0} \\frac{\\sin(x+h) - \\sin x}{h} = \\lim_{h \\to 0} \\frac{\\sin x\\cos h + \\cos x\\sin h - \\sin x}{h}$$
Group $\\sin x$ terms:
$$= \\sin x \\underbrace{\\lim_{h \\to 0}\\frac{\\cos h - 1}{h}}_{=\\,0} + \\cos x \\underbrace{\\lim_{h \\to 0}\\frac{\\sin h}{h}}_{=\\,1} = \\cos x$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) Differentiate $f(x) = \\frac{1}{x}$ from **first principles**.
(b) Find $\\frac{dy}{dx}$ for $y = x^2 e^{3x} \\sin(2x)$ using the product and chain rules.

#### Part (a) — First principles
$$f'(x) = \\lim_{h \\to 0} \\frac{\\frac{1}{x + h} - \\frac{1}{x}}{h}$$
Combine the numerator fractions over $x(x + h)$:
$$= \\lim_{h \\to 0} \\frac{\\frac{x - (x + h)}{x(x + h)}}{h} = \\lim_{h \\to 0} \\frac{-\\cancel{h}}{\\cancel{h}\\,x(x + h)} = \\lim_{h \\to 0} \\frac{-1}{x(x + h)} = -\\frac{1}{x^2}$$
Matches the power rule: $(x^{-1})' = -1\\cdot x^{-2} = -\\frac{1}{x^2}$ ✓

#### Part (b) — Triple product rule $(uvw)' = u'vw + uv'w + uvw'$
Set $u = x^2$, $v = e^{3x}$, $w = \\sin(2x)$. Compute each individual derivative (with chain rule!):
- $u' = 2x$
- $v' = 3e^{3x}$
- $w' = 2\\cos(2x)$

Substitute into $(uvw)'$:
$$\\frac{dy}{dx} = 2x e^{3x}\\sin(2x) + x^2(3e^{3x})\\sin(2x) + x^2 e^{3x}\\big(2\\cos(2x)\\big)$$
Factor out $xe^{3x}$:
$$\\frac{dy}{dx} = xe^{3x}\\big[(2 + 3x)\\sin(2x) + 2x\\cos(2x)\\big]$$

**Common Mistake**: Writing $\\frac{d}{dx}(uv) = u'v'$ (differentiating each factor and multiplying) or forgetting the inner chain-rule factors $3$ and $2$!
`,

  'mth103-t16': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why $f'(x) = 0$ and $f''(x)$ Classify Turning Points (Deep Conceptual Explanation)
- **Stationary points** occur where the tangent is horizontal: $f'(x) = 0$.
- **Second Derivative Test**:
  - $f''(c) < 0$: gradient is *decreasing* (from $+$ to $0$ to $-$) $\\implies$ curve is concave down $\\implies$ **local maximum**.
  - $f''(c) > 0$: gradient is *increasing* (from $-$ to $0$ to $+$) $\\implies$ curve is concave up $\\implies$ **local minimum**.
  - $f''(c) = 0$: **inconclusive**! Use the first-derivative sign chart around $c$ (e.g. $f(x) = x^4$ has a min, while $f(x) = x^3$ has an inflection point).

### 2. First-Principles Justification: Tangent, Normal & Related Rates
At point $(x_0, y_0)$ on $y = f(x)$, tangent gradient is $m_t = f'(x_0)$, so:
- **Tangent**: $y - y_0 = f'(x_0)(x - x_0)$.
- **Normal** (perpendicular to tangent): $y - y_0 = -\\frac{1}{f'(x_0)}(x - x_0)$ (for $f'(x_0) \\neq 0$).
- **Related rates**: differentiate a geometric constraint with respect to time $t$ via the Chain Rule: $\\frac{dV}{dt} = \\frac{dV}{dr}\\frac{dr}{dt}$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A farmer has $120\\text{ m}$ of fencing to enclose a rectangular plot against a straight wall (so fencing covers only **3 sides**). Find the dimensions giving the **maximum area**, and verify it is a true maximum.

**Step 1 — Define variables and write the constraint**:
Let $x$ = width perpendicular to the wall (2 sides needed) and $y$ = length parallel to the wall (1 side needed).
$$2x + y = 120 \\implies y = 120 - 2x \\qquad (0 < x < 60)$$

**Step 2 — Express objective function $A$ in a single variable $x$**:
$$A(x) = xy = x(120 - 2x) = 120x - 2x^2$$

**Step 3 — Differentiate and set $A'(x) = 0$**:
$$A'(x) = 120 - 4x = 0 \\implies 4x = 120 \\implies x = 30\\text{ m}$$

**Step 4 — Confirm maximum using the second derivative**:
$$A''(x) = -4 < 0 \\implies \\text{strictly concave down} \\implies \\textbf{global maximum!}$$

**Step 5 — Find $y$ and maximum area**:
$$y = 120 - 2(30) = 60\\text{ m}, \\qquad A_{\\max} = 30 \\times 60 = 1800\\text{ m}^2$$

**Sanity check**: Test neighbouring widths: at $x = 29, y = 62 \\implies A = 1798\\text{ m}^2 < 1800$; at $x = 31, y = 58 \\implies A = 1798\\text{ m}^2 < 1800$ ✓

**Common Mistake**: Using $2x + 2y = 120$ (forgetting that the existing wall supplies the 4th side!).
`,

  'mth103-t17': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Integration Reverses Differentiation & Computes Area (Deep Conceptual Explanation)
Integration has two faces united by the **Fundamental Theorem of Calculus (FTC)**:
1. **Indefinite integral** $\\int f(x)\\,dx = F(x) + C$: the family of all antiderivatives ($F'(x) = f(x)$). The constant $+C$ is mandatory because $\\frac{d}{dx}(C) = 0$.
2. **Definite integral** $\\int_a^b f(x)\\,dx = F(b) - F(a)$: the **net signed area** under $y = f(x)$ from $a$ to $b$ (regions *below* the $x$-axis count negatively!).

### 2. First-Principles Derivations

#### A. Power Rule for Integration (Reverse of Power Rule)
Differentiate $\\frac{x^{n+1}}{n+1} + C$ (valid for $n \\neq -1$):
$$\\frac{d}{dx}\\left(\\frac{x^{n+1}}{n+1} + C\\right) = \\frac{(n+1)x^n}{n+1} + 0 = x^n$$
Therefore $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\neq -1$).
When $n = -1$, division by $0$ fails — instead $\\frac{d}{dx}(\\ln|x|) = \\frac{1}{x}$, so $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.

#### B. Intuitive Derivation of FTC
Let $A(x) = \\int_a^x f(t)\\,dt$ be the area accumulated up to $x$. Advancing by a tiny step $h$ adds a thin strip of approximate width $h$ and height $f(x)$, so $\\Delta A \\approx f(x)h$. Dividing by $h$ and letting $h \\to 0$ gives $A'(x) = f(x)$, meaning $A(x)$ is an antiderivative of $f(x)$! Since $A(a) = 0$, $A(b) = F(b) - F(a)$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) Evaluate $\\int 2x(x^2 + 3)^4\\,dx$ by substitution.
(b) Find the **total unsigned area** bounded by $y = x^2 - 4$, the $x$-axis, and $x = 0$ to $x = 3$.

#### Part (a) — $u$-substitution
**Step 1 — Choose inner function $u$ and differentiate**:
Let $u = x^2 + 3 \\implies \\frac{du}{dx} = 2x \\implies du = 2x\\,dx$.

**Step 2 — Substitute into the integral**:
$$\\int (x^2 + 3)^4 \\cdot (2x\\,dx) = \\int u^4\\,du = \\frac{u^5}{5} + C$$

**Step 3 — Substitute back in terms of $x$**:
$$= \\frac{(x^2 + 3)^5}{5} + C$$
Sanity check (differentiate): $\\frac{1}{5} \\cdot 5(x^2 + 3)^4(2x) = 2x(x^2 + 3)^4$ ✓

#### Part (b) — Total area (split at the $x$-intercept!)
**Step 1 — Find where $y = x^2 - 4$ crosses the $x$-axis inside $[0, 3]$**:
$x^2 - 4 = 0 \\implies x = 2$ (since $x = -2$ is outside $[0, 3]$).
- On $[0, 2]$: $y \\le 0$ (below axis $\\implies$ take absolute value!).
- On $[2, 3]$: $y \\ge 0$ (above axis).

**Step 2 — Compute both definite integrals separately**:
Antiderivative: $F(x) = \\frac{x^3}{3} - 4x$.
- Region 1 ($[0, 2]$): $F(2) - F(0) = \\left(\\frac{8}{3} - 8\\right) - 0 = -\\frac{16}{3}$. Unsigned area $= \\left|-\\frac{16}{3}\\right| = \\frac{16}{3}$.
- Region 2 ($[2, 3]$): $F(3) - F(2) = (9 - 12) - \\left(-\\frac{16}{3}\\right) = -3 + \\frac{16}{3} = \\frac{7}{3}$.

**Step 3 — Add unsigned areas**:
$$\\text{Total Area} = \\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}\\text{ sq. units}$$

**Common Mistake**: Computing $\\int_0^3 (x^2 - 4)\\,dx = -3$ directly, which lets the negative area cancel the positive area and even produces a negative "area"!
`,
};
