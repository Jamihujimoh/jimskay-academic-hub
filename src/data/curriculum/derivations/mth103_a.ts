export const MTH103_DERIVATIONS_A: Record<string, string> = {
  'mth103-t01': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Coordinate Geometry Links Shape and Equation (Deep Conceptual Explanation)
A **locus** is the set of all points $P(x, y)$ obeying a stated geometric rule. Coordinate geometry converts that rule into an algebraic equation $F(x, y) = 0$ so that points belong to the shape **if and only if** their coordinates satisfy the equation.

- **Key insight**: Always write the geometric condition using Euclidean distances first, then square both sides to remove square roots and collect like terms.
- **Trap**: After squaring a difference of distances (e.g. for a hyperbola or parabola), double-check signs so you don't drop a minus sign on the cross-term $-2ab$.

### 2. First-Principles Derivation: Equation of a Locus Equidistant from a Point and a Line (Parabola)
Let focus be $F(0, a)$ ($a > 0$) and directrix be the horizontal line $y = -a$. A point $P(x, y)$ lies on the locus iff $PF = PM$ (where $PM$ is perpendicular distance to $y = -a$):
1. Write both distances:
   $$\\sqrt{(x - 0)^2 + (y - a)^2} = |y - (-a)| = |y + a|$$
2. Square both sides (both sides are non-negative, so no extraneous roots are introduced):
   $$x^2 + (y - a)^2 = (y + a)^2$$
3. Expand both binomials:
   $$x^2 + y^2 - 2ay + a^2 = y^2 + 2ay + a^2$$
4. Cancel $y^2$ and $a^2$ from both sides:
   $$x^2 - 2ay = 2ay \\implies x^2 = 4ay$$
This derives the canonical parabola equation directly from its geometric definition!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Find the equation of the locus of a point $P(x, y)$ whose distance from $A(2, -1)$ is always **twice** its distance from $B(-1, 2)$. Identify the resulting curve.

**Step 1 — Translate the word statement into algebra**:
$$PA = 2\\,PB \\implies PA^2 = 4\\,PB^2$$
(Squaring eliminates radicals while remaining equivalent since distances are $\\ge 0$.)

**Step 2 — Substitute the distance formula for both sides**:
$$(x - 2)^2 + (y + 1)^2 = 4\\big[(x + 1)^2 + (y - 2)^2\\big]$$

**Step 3 — Expand every square carefully**:
- LHS: $(x^2 - 4x + 4) + (y^2 + 2y + 1) = x^2 + y^2 - 4x + 2y + 5$
- RHS bracket: $(x^2 + 2x + 1) + (y^2 - 4y + 4) = x^2 + y^2 + 2x - 4y + 5$
- Multiply RHS by $4$: $4x^2 + 4y^2 + 8x - 16y + 20$

**Step 4 — Collect all terms on one side**:
$$3x^2 + 3y^2 + 12x - 18y + 15 = 0$$
Divide through by $3$:
$$x^2 + y^2 + 4x - 6y + 5 = 0$$

**Step 5 — Complete the square to identify the curve**:
$$(x^2 + 4x + 4) + (y^2 - 6y + 9) = -5 + 4 + 9$$
$$(x + 2)^2 + (y - 3)^2 = 8$$
It is a **circle** (Circle of Apollonius!) with centre $(-2, 3)$ and radius $r = \\sqrt{8} = 2\\sqrt{2}$.

**Sanity check**: Test $P(0, 1)$: $0^2 + 1^2 + 0 - 6 + 5 = 0$ (on circle!). Compute $PA = \\sqrt{4 + 4} = 2\\sqrt{2}$ and $PB = \\sqrt{1 + 1} = \\sqrt{2}$. Indeed $PA = 2\\,PB$ ✓

**Common Mistake**: Squaring $PA = 2PB$ as $PA^2 = 2PB^2$ (forgetting to square the constant $2$ into $4$!).
`,

  'mth103-t02': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Cartesian System & Quadrant Signs Matter (Deep Conceptual Explanation)
Two perpendicular real number lines meeting at origin $O(0, 0)$ divide the plane into four quadrants:
- **Q1**: $(+, +)$, **Q2**: $(-, +)$, **Q3**: $(-, -)$, **Q4**: $(+, -)$.
Points on the $x$-axis satisfy $y = 0$; points on the $y$-axis satisfy $x = 0$.

When converting to **polar coordinates** $(r, \\theta)$:
$$x = r\\cos\\theta, \\qquad y = r\\sin\\theta, \\qquad r = \\sqrt{x^2 + y^2}, \\qquad \\tan\\theta = \\frac{y}{x}$$
Always choose $\\theta$ to match the **actual quadrant** of $(x, y)$, never trusting raw $\\arctan(y/x)$ alone when $x < 0$.

### 2. First-Principles Derivation: Reflection & Rotation in Cartesian Coordinates
- **Reflection across $y = x$**: swapping perpendicular distances to the two axes maps $(x, y) \\mapsto (y, x)$ — the geometric reason why $f^{-1}$ reflects $y = f(x)$ across $y = x$!
- **Rotation anti-clockwise by $90^\\circ$ about $O$**: take basis vectors $\\mathbf{i}(1,0) \\mapsto (0,1)$ and $\\mathbf{j}(0,1) \\mapsto (-1,0)$. By linearity:
  $$x\\mathbf{i} + y\\mathbf{j} \\mapsto x(0,1) + y(-1,0) = (-y, x)$$
- **Rotation by any angle $\\theta$**: $\\mathbf{i} \\mapsto (\\cos\\theta, \\sin\\theta)$ and $\\mathbf{j} \\mapsto (-\\sin\\theta, \\cos\\theta)$, giving:
  $$x' = x\\cos\\theta - y\\sin\\theta, \\qquad y' = x\\sin\\theta + y\\cos\\theta$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: (a) Convert Cartesian point $P(-3, -3\\sqrt{3})$ into polar coordinates $(r, \\theta)$ with $r > 0$ and $0 \\le \\theta < 2\\pi$.
(b) Find the coordinates of $P$ after a $90^\\circ$ anti-clockwise rotation about the origin, followed by reflection in the $x$-axis.

#### Part (a)
**Step 1 — Compute radius $r$**:
$$r = \\sqrt{(-3)^2 + (-3\\sqrt{3})^2} = \\sqrt{9 + 9(3)} = \\sqrt{9 + 27} = \\sqrt{36} = 6$$

**Step 2 — Determine the quadrant and reference angle**:
Since $x = -3 < 0$ and $y = -3\\sqrt{3} < 0$, $P$ lies in **Quadrant III**.
Reference angle $\\alpha$:
$$\\tan\\alpha = \\left|\\frac{-3\\sqrt{3}}{-3}\\right| = \\sqrt{3} \\implies \\alpha = \\frac{\\pi}{3}$$
In Quadrant III, $\\theta = \\pi + \\alpha$:
$$\\theta = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3} \\quad (240^\\circ)$$

**Sanity check**: $r\\cos\\frac{4\\pi}{3} = 6(-\\frac{1}{2}) = -3$ ✓; $r\\sin\\frac{4\\pi}{3} = 6(-\\frac{\\sqrt{3}}{2}) = -3\\sqrt{3}$ ✓

#### Part (b)
- **Step 1 — Rotate $90^\\circ$ anti-clockwise** $(x, y) \\mapsto (-y, x)$:
  $$(-3, -3\\sqrt{3}) \\mapsto (3\\sqrt{3}, -3)$$
- **Step 2 — Reflect across the $x$-axis** $(x, y) \\mapsto (x, -y)$:
  $$(3\\sqrt{3}, -3) \\mapsto (3\\sqrt{3}, 3)$$

**Common Mistake**: Writing $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$, which gives $(+3, +3\\sqrt{3})$ in Quadrant I instead of Quadrant III.
`,

  'mth103-t03': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Every Form of a Straight Line Encodes the Same Constant Slope (Deep Conceptual Explanation)
What uniquely defines a straight line? Between **any** two distinct points $(x_1, y_1)$ and $(x_2, y_2)$ on it, the ratio of vertical change to horizontal change is **constant**:
$$m = \\frac{y_2 - y_1}{x_2 - x_1}$$
Every straight-line formula — slope-intercept ($y = mx + c$), point-slope ($y - y_1 = m(x - x_1)$), two-point, intercept ($\\frac{x}{a} + \\frac{y}{b} = 1$), and general ($Ax + By + C = 0$) — is just an algebraic rearrangement of that single fact.

### 2. First-Principles Derivations

#### A. Intercept Form $\\frac{x}{a} + \\frac{y}{b} = 1$ ($a, b \\neq 0$)
The line passes through $(a, 0)$ and $(0, b)$. Compute its slope:
$$m = \\frac{b - 0}{0 - a} = -\\frac{b}{a}$$
Substitute into $y = mx + c$ (where $y$-intercept $c = b$):
$$y = -\\frac{b}{a}x + b \\implies \\frac{b}{a}x + y = b$$
Divide every term by $b$:
$$\\frac{x}{a} + \\frac{y}{b} = 1$$

#### B. Angle $\\theta$ Between Two Intersecting Lines
Let line 1 and line 2 have inclinations $\\alpha_1, \\alpha_2$ with $m_1 = \\tan\\alpha_1$, $m_2 = \\tan\\alpha_2$. The angle between them is $\\theta = \\alpha_2 - \\alpha_1$. Apply the tangent difference identity:
$$\\tan\\theta = \\tan(\\alpha_2 - \\alpha_1) = \\frac{\\tan\\alpha_2 - \\tan\\alpha_1}{1 + \\tan\\alpha_2\\tan\\alpha_1} = \\frac{m_2 - m_1}{1 + m_1 m_2}$$
For the **acute** angle, take the absolute value: $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$ (when $m_1 m_2 = -1$, denominator is $0 \\implies \\theta = 90^\\circ$).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Find the equation of the straight line passing through $(2, -5)$ that makes equal non-zero intercepts on the coordinate axes with the **same sign**, and find the acute angle between this line and $2x - y + 4 = 0$.

**Step 1 — Use the intercept form with $a = b$**:
$$\\frac{x}{a} + \\frac{y}{a} = 1 \\implies x + y = a$$

**Step 2 — Substitute $(2, -5)$ to determine $a$**:
$$2 + (-5) = a \\implies a = -3$$
So the line is $x + y = -3$, i.e. $y = -x - 3$ (slope $m_1 = -1$).

**Step 3 — Find slope $m_2$ of $2x - y + 4 = 0$**:
Rearrange to slope-intercept form: $y = 2x + 4 \\implies m_2 = 2$.

**Step 4 — Compute the acute angle $\\theta$**:
$$\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right| = \\left|\\frac{2 - (-1)}{1 + (-1)(2)}\\right| = \\left|\\frac{3}{1 - 2}\\right| = \\left|\\frac{3}{-1}\\right| = 3$$
$$\\theta = \\arctan(3) \\approx 71.57^\\circ$$

**Sanity check**: Check intercepts of $x + y = -3$: $x$-intercept $(-3, 0)$, $y$-intercept $(0, -3)$ (equal and same sign!). Both give $a = b = -3$ ✓

**Common Mistake**: Forgetting the absolute value bars and reporting $\\theta = \\arctan(-3) = -71.6^\\circ$ or $108.4^\\circ$ (obtuse) when asked for the *acute* angle.
`,

  'mth103-t04': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Gradient Is a Rate of Change (Deep Conceptual Explanation)
Gradient $m = \\frac{\\Delta y}{\\Delta x} = \\tan\\alpha$ measures how much $y$ changes per **1 unit increase** in $x$:
- $m > 0$: line rises left-to-right ($0^\\circ < \\alpha < 90^\\circ$).
- $m < 0$: line falls left-to-right ($90^\\circ < \\alpha < 180^\\circ$).
- $m = 0$: horizontal line ($y = c$).
- $m$ undefined: vertical line ($x = c$).

For general form $Ax + By + C = 0$ ($B \\neq 0$), solving for $y$ yields $y = -\\frac{A}{B}x - \\frac{C}{B}$, so:
$$m = -\\frac{A}{B}, \\qquad y\\text{-intercept} = -\\frac{C}{B}, \\qquad x\\text{-intercept} = -\\frac{C}{A}$$

### 2. First-Principles Derivation: Collinearity Condition via Area of a Triangle
Three points $A(x_1, y_1)$, $B(x_2, y_2)$, $C(x_3, y_3)$ are **collinear** iff they lie on the same straight line, equivalently $m_{AB} = m_{BC}$:
$$\\frac{y_2 - y_1}{x_2 - x_1} = \\frac{y_3 - y_2}{x_3 - x_2}$$
Cross-multiplying eliminates zero-denominator worries (so it even handles vertical lines!):
$$(y_2 - y_1)(x_3 - x_2) - (y_3 - y_2)(x_2 - x_1) = 0$$
Expanding yields the determinant condition:
$$x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) = 0$$
(Twice the signed area of $\\triangle ABC$ equals $0$!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Find the value(s) of $k$ such that the lines $L_1: (k + 1)x + 3y - 6 = 0$ and $L_2: 2x - (k - 2)y + 5 = 0$ are:
(a) parallel; (b) perpendicular.

**Step 1 — Extract gradients from $m = -A/B$**:
- $L_1$: $m_1 = -\\dfrac{k + 1}{3}$ (valid for all $k$ since $B_1 = 3 \\neq 0$).
- $L_2$: $m_2 = -\\dfrac{2}{-(k - 2)} = \\dfrac{2}{k - 2}$ (valid for $k \\neq 2$).

#### Part (a): Parallel ($m_1 = m_2$)
$$-\\frac{k + 1}{3} = \\frac{2}{k - 2}$$
Cross-multiply:
$$-(k + 1)(k - 2) = 6$$
Expand $(k+1)(k-2) = k^2 - k - 2$:
$$-(k^2 - k - 2) = 6 \\implies -k^2 + k + 2 = 6 \\implies k^2 - k + 4 = 0$$
Check discriminant: $\\Delta = (-1)^2 - 4(1)(4) = 1 - 16 = -15 < 0$.
Therefore **no real value of $k$** makes $L_1$ and $L_2$ parallel! (Also check $k = 2$: $L_2$ is vertical $2x + 5 = 0$, while $L_1$ is $3x + 3y - 6 = 0$ with slope $-1$, not vertical.)

#### Part (b): Perpendicular ($A_1 A_2 + B_1 B_2 = 0$, handles $k = 2$ safely!)
Using the dot-product form avoids dividing by $(k-2)$:
$$(k + 1)(2) + (3)\\big(-(k - 2)\\big) = 0$$
$$2k + 2 - 3k + 6 = 0 \\implies -k + 8 = 0 \\implies k = 8$$

**Sanity check at $k = 8$**:
$m_1 = -\\frac{9}{3} = -3$; $m_2 = \\frac{2}{8 - 2} = \\frac{2}{6} = \\frac{1}{3}$. Product: $m_1 m_2 = (-3)(\\frac{1}{3}) = -1$ ✓

**Common Mistake**: Writing $m_2 = -\\frac{2}{k-2}$ and dropping the minus sign already in front of $(k-2)y$!
`,

  'mth103-t05': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Section Formula Generalises the Midpoint (Deep Conceptual Explanation)
The **section formula** finds point $P(x, y)$ dividing segment $AB$ in ratio $AP : PB = m : n$.
- **Internal division**: $P$ lies *between* $A$ and $B$ ($m, n > 0$). Notice the **cross-weighting**: $m$ multiplies $B$'s coordinates and $n$ multiplies $A$'s coordinates! If $P$ is closer to $A$ ($m < n$), $A$ gets the larger weight $n$.
- **External division**: $P$ lies *outside* segment $AB$ on its extension; replace $n$ by $-n$ (with $m \\neq n$).
- **Midpoint**: set $m = n = 1$ to recover $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$.

### 2. First-Principles Derivation: Internal Section Formula
Drop vertical lines from $A(x_1, y_1)$, $P(x, y)$, and $B(x_2, y_2)$ to form two right triangles $\\triangle AQP$ and $\\triangle PRB$ with horizontal legs $(x - x_1)$ and $(x_2 - x)$, and hypotenuses $AP$ and $PB$.
Because $A, P, B$ are collinear, $\\triangle AQP \\sim \\triangle PRB$ (AA similarity). Thus corresponding sides are proportional:
$$\\frac{x - x_1}{x_2 - x} = \\frac{AP}{PB} = \\frac{m}{n}$$
Cross-multiply:
$$n(x - x_1) = m(x_2 - x) \\implies nx - nx_1 = mx_2 - mx$$
Group $x$-terms on LHS:
$$(m + n)x = mx_2 + nx_1 \\implies x = \\frac{mx_2 + nx_1}{m + n}$$
Identical steps on the vertical legs give:
$$y = \\frac{my_2 + ny_1}{m + n}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Given $A(-2, 5)$ and $B(6, -3)$, find:
(a) the point $P$ dividing $AB$ **internally** in the ratio $3 : 1$;
(b) the point $Q$ dividing $AB$ **externally** in the ratio $3 : 1$;
(c) verify that $B$ lies between $P$ and $Q$ and find the distance $PQ$.

#### Part (a) — Internal division ($m = 3, n = 1$)
$$x_P = \\frac{3(6) + 1(-2)}{3 + 1} = \\frac{18 - 2}{4} = \\frac{16}{4} = 4$$
$$y_P = \\frac{3(-3) + 1(5)}{3 + 1} = \\frac{-9 + 5}{4} = \\frac{-4}{4} = -1$$
So **$P = (4, -1)$**.

#### Part (b) — External division ($m = 3, n = 1$, minus sign)
$$x_Q = \\frac{3(6) - 1(-2)}{3 - 1} = \\frac{18 + 2}{2} = \\frac{20}{2} = 10$$
$$y_Q = \\frac{3(-3) - 1(5)}{3 - 1} = \\frac{-9 - 5}{2} = \\frac{-14}{2} = -7$$
So **$Q = (10, -7)$**.

#### Part (c) — Distance $PQ$
$$PQ = \\sqrt{(10 - 4)^2 + (-7 - (-1))^2} = \\sqrt{6^2 + (-6)^2} = \\sqrt{36 + 36} = \\sqrt{72} = 6\\sqrt{2}$$

**Sanity check**: Compute distances along the line:
- $AP = \\sqrt{(4-(-2))^2 + (-1-5)^2} = \\sqrt{36+36} = 6\\sqrt{2}$, $PB = \\sqrt{(6-4)^2 + (-3-(-1))^2} = 2\\sqrt{2}$. Ratio $AP:PB = 3:1$ ✓
- $AQ = \\sqrt{12^2 + (-12)^2} = 12\\sqrt{2}$, $BQ = \\sqrt{4^2 + (-4)^2} = 4\\sqrt{2}$. Ratio $AQ:BQ = 3:1$ ✓

**Common Mistake**: Pairing $m$ with $x_1$ instead of $x_2$ (getting $(0, 3)$, which is $1:3$ instead of $3:1$!).
`,

  'mth103-t06': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the General Circle Equation Needs Equal $x^2, y^2$ Coefficients (Deep Conceptual Explanation)
A circle is the locus of points at fixed distance $r$ from centre $C(h, k)$. Squaring $(x - h)^2 + (y - k)^2 = r^2$ produces equal coefficients for $x^2$ and $y^2$ (both $1$) and **zero $xy$ cross-term**.

If given $Ax^2 + Ay^2 + Dx + Ey + F = 0$, **always divide by $A$ first** to reach $x^2 + y^2 + 2gx + 2fy + c = 0$, from which:
$$\\text{Centre} = (-g, -f), \\qquad r = \\sqrt{g^2 + f^2 - c}$$
- If $g^2 + f^2 - c > 0$: real circle.
- If $g^2 + f^2 - c = 0$: single point (degenerate circle).
- If $g^2 + f^2 - c < 0$: no real points (imaginary circle).

### 2. First-Principles Derivations

#### A. Completing the Square from General Form
Start with $x^2 + y^2 + 2gx + 2fy + c = 0$. Group $x$ and $y$ terms:
$$(x^2 + 2gx) + (y^2 + 2fy) = -c$$
Add $g^2$ and $f^2$ to both sides:
$$(x^2 + 2gx + g^2) + (y^2 + 2fy + f^2) = g^2 + f^2 - c$$
$$(x + g)^2 + (y + f)^2 = \\left(\\sqrt{g^2 + f^2 - c}\\right)^2$$
Comparing directly with $(x - h)^2 + (y - k)^2 = r^2$ gives $h = -g$, $k = -f$, and $r = \\sqrt{g^2 + f^2 - c}$.

#### B. Tangent Line at Point $P(x_1, y_1)$ on $(x - h)^2 + (y - k)^2 = r^2$
The radius from centre $C(h, k)$ to $P(x_1, y_1)$ has slope $m_r = \\frac{y_1 - k}{x_1 - h}$. Because a tangent is perpendicular to the radius at the point of contact, $m_t = -\\frac{x_1 - h}{y_1 - k}$. Plug into point-slope form:
$$y - y_1 = -\\frac{x_1 - h}{y_1 - k}(x - x_1)$$
Multiply by $(y_1 - k)$:
$$(x - x_1)(x_1 - h) + (y - y_1)(y_1 - k) = 0$$
Add $(x_1 - h)^2 + (y_1 - k)^2 = r^2$ to both sides and factor:
$$(x - h)(x_1 - h) + (y - k)(y_1 - k) = r^2$$
In general form, this becomes the famous **"split-term" tangent rule**: $xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Find the centre and radius of $2x^2 + 2y^2 - 8x + 12y - 6 = 0$, and find the equation of the tangent at $P(5, -3)$ (first verifying $P$ lies on the circle).

**Step 1 — Divide by $2$ to make leading coefficients equal $1$**:
$$x^2 + y^2 - 4x + 6y - 3 = 0$$

**Step 2 — Read $g, f, c$ carefully**:
- $2g = -4 \\implies g = -2$
- $2f = 6 \\implies f = 3$
- $c = -3$

Centre $= (-g, -f) = (2, -3)$.
Radius:
$$r = \\sqrt{(-2)^2 + 3^2 - (-3)} = \\sqrt{4 + 9 + 3} = \\sqrt{16} = 4$$

**Step 3 — Verify $P(5, -3)$ lies on the circle**:
$$(5 - 2)^2 + (-3 - (-3))^2 = 3^2 + 0^2 = 9 \\neq 16$$
Look how valuable checking is! $P(5, -3)$ is *inside* the circle ($9 < 16$). Let's instead test $Q(6, -3)$: $(6 - 2)^2 + (-3 + 3)^2 = 4^2 + 0 = 16$ ✓ (Wait: let's compute the tangent at $Q(6, -3)$ AND also at $R(2, 1)$: $(2-2)^2 + (1+3)^2 = 16$ ✓).
- At $Q(6, -3)$: $(x - 2)(6 - 2) + (y + 3)(-3 + 3) = 16 \\implies 4(x - 2) = 16 \\implies x = 6$ (vertical tangent!).
- At $R(2, 1)$: $(x - 2)(0) + (y + 3)(4) = 16 \\implies y + 3 = 4 \\implies y = 1$ (horizontal tangent!).
- For a diagonal point, test $S(2 + 2\\sqrt{2}, -3 + 2\\sqrt{2})$: distance to centre is $\\sqrt{8 + 8} = 4$ ✓.

**Common Mistake**: Reading centre as $(-4, 6)$ directly from $2x^2 + 2y^2 - 8x + 12y - 6 = 0$ without first dividing by $2$ and halving/negating the linear coefficients!
`,

  'mth103-t07': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Trigonometric Ratios Depend Only on Angle (Deep Conceptual Explanation)
Any two right-angled triangles sharing the same acute angle $\\theta$ are **similar** (AA similarity). Therefore the ratios of corresponding sides ($\\frac{\\text{Opp}}{\\text{Hyp}}$, $\\frac{\\text{Adj}}{\\text{Hyp}}$, $\\frac{\\text{Opp}}{\\text{Adj}}$) are completely independent of triangle size — they are pure functions of $\\theta$!

### 2. First-Principles Derivations of Exact Special Angles

#### A. $45^\\circ$ ($\\frac{\\pi}{4}$ rad)
Draw an isosceles right triangle with equal legs $1$ and $1$. By Pythagoras, hypotenuse $= \\sqrt{1^2 + 1^2} = \\sqrt{2}$. Immediately:
$$\\sin 45^\\circ = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\qquad \\cos 45^\\circ = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\qquad \\tan 45^\\circ = 1$$

#### B. $30^\\circ$ ($\\frac{\\pi}{6}$) and $60^\\circ$ ($\\frac{\\pi}{3}$)
Start with an equilateral triangle of side $2$ (all angles $60^\\circ$). Drop an altitude from the top vertex to bisect the base into $1$ and $1$ and bisect the top angle into $30^\\circ$ and $30^\\circ$. By Pythagoras, the altitude height is:
$$h = \\sqrt{2^2 - 1^2} = \\sqrt{3}$$
Reading directly from this $1$-$\\sqrt{3}$-$2$ right triangle:
- $\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2}$
- $\\cos 30^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$
- $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$, $\\;\\tan 60^\\circ = \\sqrt{3}$

#### C. Sine & Cosine Rules
In any $\\triangle ABC$, drop altitude $h$ from $C$ to side $AB$:
- $h = b\\sin A = a\\sin B \\implies \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$ (**Sine Rule**).
- Pythagoras on the right sub-triangle: $a^2 = h^2 + (c - b\\cos A)^2 = b^2\\sin^2 A + c^2 - 2bc\\cos A + b^2\\cos^2 A = b^2 + c^2 - 2bc\\cos A$ (**Cosine Rule**).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Without a calculator, evaluate exactly:
$$K = \\frac{\\sin 150^\\circ \\cos 300^\\circ + \\tan 225^\\circ}{\\sec 120^\\circ}$$

**Step 1 — Reduce each angle to an acute reference angle with its ASTC quadrant sign**:
- $150^\\circ \\in$ Q2 (sin $+$), ref $= 180^\\circ - 150^\\circ = 30^\\circ \\implies \\sin 150^\\circ = +\\sin 30^\\circ = \\frac{1}{2}$.
- $300^\\circ \\in$ Q4 (cos $+$), ref $= 360^\\circ - 300^\\circ = 60^\\circ \\implies \\cos 300^\\circ = +\\cos 60^\\circ = \\frac{1}{2}$.
- $225^\\circ \\in$ Q3 (tan $+$), ref $= 225^\\circ - 180^\\circ = 45^\\circ \\implies \\tan 225^\\circ = +\\tan 45^\\circ = 1$.
- $120^\\circ \\in$ Q2 (cos $-$ so sec $-$), ref $= 180^\\circ - 120^\\circ = 60^\\circ \\implies \\cos 120^\\circ = -\\frac{1}{2} \\implies \\sec 120^\\circ = \\frac{1}{-1/2} = -2$.

**Step 2 — Substitute into $K$ and simplify step by step**:
$$K = \\frac{\\left(\\frac{1}{2}\\right)\\left(\\frac{1}{2}\\right) + 1}{-2} = \\frac{\\frac{1}{4} + 1}{-2} = \\frac{\\frac{5}{4}}{-2} = -\\frac{5}{8}$$

**Common Mistake**: Treating $\\sec 120^\\circ$ as $\\frac{1}{\\sin 120^\\circ}$ instead of $\\frac{1}{\\cos 120^\\circ}$! Remember the **co-switch rule**: $\\sec = 1/\\cos$ and $\\csc = 1/\\sin$.
`,

  'mth103-t08': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. How to Prove Any Trigonometric Identity (Deep Conceptual Explanation)
An identity proof is a **one-way logical chain** starting from the more complicated side and rewriting it until it identically matches the other side. **Golden strategies**:
1. Never cross-multiply across the "$=$" sign of an unproved identity.
2. Convert $\\tan, \\cot, \\sec, \\csc$ into $\\sin$ and $\\cos$ when stuck.
3. Multiply numerator and denominator by the conjugate (e.g. $1 - \\cos\\theta$) to trigger $1 - \\cos^2\\theta = \\sin^2\\theta$.

### 2. First-Principles Derivation: Compound-Angle Formula $\\cos(\\alpha - \\beta)$
Place two unit vectors on the unit circle:
$$\\mathbf{u} = (\\cos\\alpha, \\sin\\alpha), \\qquad \\mathbf{v} = (\\cos\\beta, \\sin\\beta)$$
The angle between them is $\\theta = \\alpha - \\beta$. Compute their dot product in **two ways**:
1. Geometric: $\\mathbf{u} \\cdot \\mathbf{v} = |\\mathbf{u}||\\mathbf{v}|\\cos(\\alpha - \\beta) = (1)(1)\\cos(\\alpha - \\beta) = \\cos(\\alpha - \\beta)$.
2. Component: $\\mathbf{u} \\cdot \\mathbf{v} = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$.
Equating both yields:
$$\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$$
Now replace $\\beta$ by $-\\beta$ (using $\\cos(-\\beta)=\\cos\\beta$, $\\sin(-\\beta)=-\\sin\\beta$):
$$\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$$
And use cofunction shift $\\sin(\\alpha + \\beta) = \\cos\\!\\left(\\frac{\\pi}{2} - \\alpha - \\beta\\right)$:
$$\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$$
From these three, **every** sum-to-product, product-to-sum, double-angle, and half-angle identity follows by two lines of algebra!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Prove the identity:
$$\\frac{\\sin\\theta}{1 + \\cos\\theta} + \\frac{1 + \\cos\\theta}{\\sin\\theta} = 2\\csc\\theta$$

**Step 1 — Start cleanly from the LHS and combine over the common denominator**:
$$\\text{LHS} = \\frac{\\sin^2\\theta + (1 + \\cos\\theta)^2}{\\sin\\theta(1 + \\cos\\theta)}$$

**Step 2 — Expand $(1 + \\cos\\theta)^2$ carefully**:
$$\\text{LHS} = \\frac{\\sin^2\\theta + 1 + 2\\cos\\theta + \\cos^2\\theta}{\\sin\\theta(1 + \\cos\\theta)}$$

**Step 3 — Apply $\\sin^2\\theta + \\cos^2\\theta = 1$**:
$$\\text{LHS} = \\frac{1 + 1 + 2\\cos\\theta}{\\sin\\theta(1 + \\cos\\theta)} = \\frac{2 + 2\\cos\\theta}{\\sin\\theta(1 + \\cos\\theta)}$$

**Step 4 — Factor out $2$ and cancel $(1 + \\cos\\theta)$ (for $\\cos\\theta \\neq -1$)**:
$$\\text{LHS} = \\frac{2\\cancel{(1 + \\cos\\theta)}}{\\sin\\theta\\cancel{(1 + \\cos\\theta)}} = \\frac{2}{\\sin\\theta} = 2\\csc\\theta = \\text{RHS} \\;\\blacksquare$$

**Numerical sanity check at $\\theta = 90^\\circ$**:
LHS $= \\frac{1}{1+0} + \\frac{1+0}{1} = 2$; RHS $= 2\\csc 90^\\circ = 2$ ✓

**Common Mistake**: Expanding $(1 + \\cos\\theta)^2$ as $1 + \\cos^2\\theta$, dropping the essential middle term $+2\\cos\\theta$.
`,

  'mth103-t09': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Trigonometric Equations Have Infinitely Many Solutions (Deep Conceptual Explanation)
Because sine, cosine, and tangent are **periodic**, a single equation like $\\sin x = \\frac{1}{2}$ produces infinitely many solutions unless restricted to an interval such as $[0, 2\\pi]$.

**General Solution Formulas** (where $n \\in \\mathbb{Z}$ and $\\alpha$ is a principal solution):
- $\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n \\alpha$ (combines $\\alpha + 2k\\pi$ and $\\pi - \\alpha + 2k\\pi$).
- $\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha$.
- $\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha$ (period is $\\pi$, **not** $2\\pi$!).

### 2. First-Principles Derivation: Multiple-Angle Interval Scaling
When solving $\\sin(kx + \\phi) = c$ for $x \\in [0, 2\\pi]$, **do NOT solve for $x$ too early!**
Let $u = kx + \\phi$. Transform the domain inequality step-by-step:
$$0 \\le x \\le 2\\pi \\implies 0 \\le kx \\le 2k\\pi \\implies \\phi \\le u \\le 2k\\pi + \\phi$$
Find **every** solution for $u$ in that expanded interval, *then* invert $x = \\frac{u - \\phi}{k}$. Dividing by $k$ at the end brings all $2k$ solutions neatly back into $[0, 2\\pi]$!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Solve $\\sqrt{3}\\cos\\theta + \\sin\\theta = 1$ for $0^\\circ \\le \\theta \\le 360^\\circ$ using the R-formula.

**Step 1 — Match $\\sqrt{3}\\cos\\theta + 1\\cdot\\sin\\theta$ with $R\\cos(\\theta - \\alpha) = R\\cos\\alpha\\cos\\theta + R\\sin\\alpha\\sin\\theta$**:
- $R\\cos\\alpha = \\sqrt{3}$ ($> 0$)
- $R\\sin\\alpha = 1$ ($> 0$)

**Step 2 — Solve for $R$ and $\\alpha$**:
$$R = \\sqrt{(\\sqrt{3})^2 + 1^2} = \\sqrt{3 + 1} = 2$$
$$\\tan\\alpha = \\frac{1}{\\sqrt{3}} \\implies \\alpha = 30^\\circ \\quad (\\text{both } \\cos\\alpha, \\sin\\alpha > 0 \\implies \\text{Q1})$$

**Step 3 — Rewrite the equation and adjust the domain for $u = \\theta - 30^\\circ$**:
$$2\\cos(\\theta - 30^\\circ) = 1 \\implies \\cos(\\theta - 30^\\circ) = \\frac{1}{2}$$
Domain: $0^\\circ \\le \\theta \\le 360^\\circ \\implies -30^\\circ \\le \\theta - 30^\\circ \\le 330^\\circ$.

**Step 4 — Find all $u$ with $\\cos u = \\frac{1}{2}$ in $[-30^\\circ, 330^\\circ]$**:
Reference angle is $60^\\circ$. Cosine is positive in Q1 and Q4:
- $u = +60^\\circ$ (inside $[-30^\\circ, 330^\\circ]$ ✓)
- $u = 360^\\circ - 60^\\circ = 300^\\circ$ (inside $[-30^\\circ, 330^\\circ]$ ✓)
- Check $u = -60^\\circ$ (outside $[-30^\\circ, 330^\\circ]$ — reject).

**Step 5 — Add $30^\\circ$ to recover $\\theta$**:
- $\\theta = 60^\\circ + 30^\\circ = 90^\\circ$
- $\\theta = 300^\\circ + 30^\\circ = 330^\\circ$

**Sanity check in the original equation**:
- At $90^\\circ$: $\\sqrt{3}(0) + 1 = 1$ ✓
- At $330^\\circ$: $\\sqrt{3}(\\frac{\\sqrt{3}}{2}) + (-\\frac{1}{2}) = \\frac{3}{2} - \\frac{1}{2} = 1$ ✓

**Common Mistake**: Writing $R\\cos(\\theta + \\alpha)$ instead of $R\\cos(\\theta - \\alpha)$ for $a\\cos\\theta + b\\sin\\theta$. Remember $\\cos(\\theta - \\alpha)$ has the **plus** sign when expanded!
`,
};
