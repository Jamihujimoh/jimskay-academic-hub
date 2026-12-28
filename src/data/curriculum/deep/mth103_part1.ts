import type { DeepTopicNote } from './mth101_part1';

export const MTH103_DEEP_PART1: Record<string, DeepTopicNote> = {
  'mth103-t01': {
    estimatedMinutes: 45,
    objectives: [
      'Translate geometric locus descriptions into exact Cartesian equations (lines, circles, parabolas, ellipses, hyperbolas).',
      'Classify second-degree equations $Ax^2 + Cy^2 + Dx + Ey + F = 0$ into conic sections by their coefficients.',
      'Solve multi-constraint locus problems involving equidistant points, fixed ratios (Apollonius circle), and right-angle subtending.',
    ],
    fullNoteMarkdown: `## 1. Foundations of Analytic (Coordinate) Geometry
**Coordinate Geometry** fuses Euclidean geometry with algebra by associating every point in a plane with an ordered pair $(x, y) \\in \\mathbb{R}^2$. Any geometric condition satisfied by a moving point $P(x, y)$ defines a **locus** — an algebraic equation in $x$ and $y$.

### Master Conic Locus Classification ($Ax^2 + Cy^2 + Dx + Ey + F = 0$)
| Curve | Standard Form | Coefficient Signature | Geometric Locus Definition |
| :--- | :--- | :--- | :--- |
| **Straight Line** | $ax + by + c = 0$ | $A = C = 0$ | Constant slope / zero curvature |
| **Circle** | $(x-h)^2 + (y-k)^2 = r^2$ | $A = C \\ne 0$ | Fixed distance $r$ from center $(h, k)$ |
| **Parabola** | $y^2 = 4ax$ or $x^2 = 4ay$ | $AC = 0$ (one squared term) | Equidistant from focus & directrix ($e = 1$) |
| **Ellipse** | $\\dfrac{(x-h)^2}{a^2} + \\dfrac{(y-k)^2}{b^2} = 1$ | $A \\ne C,\\; AC > 0$ (same sign) | Sum of focal distances $= 2a$ ($0 < e < 1$) |
| **Hyperbola** | $\\dfrac{(x-h)^2}{a^2} - \\dfrac{(y-k)^2}{b^2} = 1$ | $AC < 0$ (opposite signs) | Diff of focal distances $= 2a$ ($e > 1$) |

## 2. Systematic Method for Finding a Locus
1. Assign coordinates $P(x, y)$ to the moving point.
2. Express the geometric condition algebraically using distance, slope, or area formulas.
3. Square (if radicals appear) and simplify until all radicals/denominators are eliminated.
4. Check for **excluded points** (e.g., collinear points where a triangle degenerates or zero denominators in slope conditions).

## 3. Complex Step-by-Step Worked Examples

### Worked Example 1 — Circle of Apollonius (Fixed Distance Ratio)
**Problem:** Find the locus of a point $P(x, y)$ that moves so that its distance from $A(2, 0)$ is **twice** its distance from $B(-1, 3)$. Identify the curve, center, and radius.

**Solution:**
Condition: $|PA| = 2|PB| \\implies |PA|^2 = 4|PB|^2$:
$$(x - 2)^2 + (y - 0)^2 = 4\\bigl[(x + 1)^2 + (y - 3)^2\\bigr]$$
Expand both sides carefully:
$$x^2 - 4x + 4 + y^2 = 4(x^2 + 2x + 1 + y^2 - 6y + 9)$$
$$x^2 + y^2 - 4x + 4 = 4x^2 + 4y^2 + 8x - 24y + 40$$
Move everything to the RHS and divide by $3$:
$$3x^2 + 3y^2 + 12x - 24y + 36 = 0 \\implies x^2 + y^2 + 4x - 8y + 12 = 0$$
Complete the square:
$$(x + 2)^2 + (y - 4)^2 = -12 + 4 + 16 = 8$$
The locus is a **circle** with center $\\mathbf{(-2, 4)}$ and radius $\\mathbf{r = 2\\sqrt{2}}$.

### Worked Example 2 — Locus Defined by a Perpendicularity Constraint
**Problem:** Find the locus of $P(x, y)$ such that the lines joining $P$ to $A(-3, 2)$ and $B(5, -4)$ are perpendicular. Identify the excluded points.

**Solution:**
Slope product $m_{PA} \\cdot m_{PB} = -1$:
$$\\left(\\frac{y - 2}{x + 3}\\right)\\left(\\frac{y + 4}{x - 5}\\right) = -1 \\implies (y - 2)(y + 4) = -(x + 3)(x - 5)$$
$$(y^2 + 2y - 8) + (x^2 - 2x - 15) = 0 \\implies x^2 + y^2 - 2x + 2y - 23 = 0$$
Complete the square: $(x - 1)^2 + (y + 1)^2 = 25$.
This is the **circle on diameter $AB$**, centered at midpoint $(1, -1)$ with radius $5$, **excluding** endpoints $A(-3, 2)$ and $B(5, -4)$!

### Worked Example 3 — Focus–Directrix Locus (Parabola)
**Problem:** Derive the locus of $P(x, y)$ equidistant from the focus $F(0, 3)$ and the directrix line $y = -3$.

**Solution:**
$$\\sqrt{x^2 + (y - 3)^2} = |y + 3| \\implies x^2 + y^2 - 6y + 9 = y^2 + 6y + 9 \\implies \\mathbf{x^2 = 12y}$$
(Upward-opening parabola with vertex $(0, 0)$ and focal length $a = 3$.)

## 4. Common Mistakes & Exam Traps
1. **Forgetting to exclude endpoints** when deriving loci via slope formulas.
2. **Squaring only one side** in ratio locus problems ($|PA| = 2|PB| \\implies |PA|^2 = \\mathbf{4}|PB|^2$, NOT $2|PB|^2$!).

## 5. Self-Check Practice Exercises
1. **Identify the curve $4x^2 + 9y^2 - 16x + 18y - 11 = 0$.**
   - *Solution:* $4(x-2)^2 + 9(y+1)^2 = 36 \\implies \\dfrac{(x-2)^2}{9} + \\dfrac{(y+1)^2}{4} = 1$ (**ellipse**, center $(2, -1)$, semi-axes $a=3, b=2$).`,
    keyEquations: [
      { label: 'Focus–Directrix Condition', expression: '|PF| = e \\cdot d(P, \\text{directrix})' },
      { label: 'Standard Ellipse', expression: '\\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1' },
    ],
    examTips: [
      'Always verify whether $A = C$ (circle), $AC > 0$ (ellipse), $AC < 0$ (hyperbola), or $AC = 0$ (parabola) immediately upon seeing a second-degree locus.',
    ],
  },

  'mth103-t02': {
    estimatedMinutes: 35,
    objectives: [
      'Locate and transform coordinates in 2D quadrants and 3D octants using axis shifts (translation of origin).',
      'Apply symmetry tests ($x$-axis, $y$-axis, origin) to analyze plane curves.',
      'Compute 3D distances, plane projections, and coordinate-axis angles.',
    ],
    fullNoteMarkdown: `## 1. 2D Quadrants, 3D Octants & Symmetry
In $\\mathbb{R}^2$, orthogonal axes divide the plane into 4 quadrants: I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$.
In $\\mathbb{R}^3$, three mutually perpendicular axes $(x, y, z)$ divide space into **8 octants**, and a point $P(x, y, z)$ has perpendicular distances:
- To $xy$-plane: $|z|$; to $yz$-plane: $|x|$; to $xz$-plane: $|y|$.
- To $x$-axis: $\\sqrt{y^2 + z^2}$; to $y$-axis: $\\sqrt{x^2 + z^2}$; to $z$-axis: $\\sqrt{x^2 + y^2}$.
- To origin $O(0, 0, 0)$: $|OP| = \\sqrt{x^2 + y^2 + z^2}$.

### Translation of Axes (Origin Shift)
If the origin is shifted to $O'(h, k)$ while keeping axes parallel:
$$x = X + h, \\qquad y = Y + k \\qquad \\iff \\qquad X = x - h, \\quad Y = y - k$$

### Polar–Cartesian Conversion (2D)
$$x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\qquad r = \\sqrt{x^2 + y^2}, \\quad \\tan\\theta = \\frac{y}{x}$$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Eliminating Linear Terms by Translation of Axes
**Problem:** Find the new origin $(h, k)$ that eliminates both first-degree terms in $2x^2 - 3y^2 - 8x - 18y - 25 = 0$, and state the simplified equation.

**Solution:**
Substitute $x = X + h$, $y = Y + k$:
$$2(X+h)^2 - 3(Y+k)^2 - 8(X+h) - 18(Y+k) - 25 = 0$$
Collect the linear coefficients of $X$ and $Y$ and set both to $0$:
- Coeff of $X$: $4h - 8 = 0 \\implies \\mathbf{h = 2}$.
- Coeff of $Y$: $-6k - 18 = 0 \\implies \\mathbf{k = -3}$.
Substitute $(h, k) = (2, -3)$ for the constant term:
$$2(4) - 3(9) - 8(2) - 18(-3) - 25 = 8 - 27 - 16 + 54 - 25 = -6$$
Transformed equation:
$$2X^2 - 3Y^2 = 6 \\implies \\mathbf{\\frac{X^2}{3} - \\frac{Y^2}{2} = 1} \\quad (\\text{hyperbola centered at } (2, -3))$$

### Worked Example 2 — 3D Octant & Projection Geometry
**Problem:** For $P(3, -4, 12)$, find: (a) distance from origin, (b) distance from the $y$-axis, (c) coordinates of its reflection in the $xz$-plane.

**Solution:**
- **(a)** $|OP| = \\sqrt{3^2 + (-4)^2 + 12^2} = \\sqrt{9 + 16 + 144} = \\sqrt{169} = \\mathbf{13}$.
- **(b)** Distance from $y$-axis $= \\sqrt{x^2 + z^2} = \\sqrt{9 + 144} = \\sqrt{153} = \\mathbf{3\\sqrt{17}}$.
- **(c)** Reflection in $xz$-plane negates only the $y$-coordinate: $\\mathbf{P'(3, 4, 12)}$.

### Worked Example 3 — Polar to Cartesian Curve Identification
**Problem:** Convert the polar equation $r = 6\\cos\\theta - 8\\sin\\theta$ to Cartesian form and identify the curve.

**Solution:**
Multiply both sides by $r$:
$$r^2 = 6(r\\cos\\theta) - 8(r\\sin\\theta) \\implies x^2 + y^2 = 6x - 8y$$
$$(x - 3)^2 + (y + 4)^2 = 25$$
A **circle** with center $\\mathbf{(3, -4)}$ and radius $\\mathbf{5}$ passing through the origin!

## 3. Common Mistakes & Exam Traps
1. **Sign flip in axis translation:** Moving the origin to $(h, k)$ substitutes $x = X \\mathbf{+} h$, NOT $x = X - h$.
2. **Distance to $x$-axis in 3D:** It is $\\sqrt{y^2 + z^2}$ (NOT $|x|$!).

## 4. Self-Check Practice Exercises
1. **Convert $(-2, 2\\sqrt{3})$ to polar coordinates $(r, \\theta)$ with $\\theta \\in [0, 2\\pi)$.**
   - *Solution:* $r = \\sqrt{4+12} = 4$; Quadrant II $\\implies \\theta = \\mathbf{\\frac{2\\pi}{3}}$.`,
    keyEquations: [
      { label: '3D Origin Distance', expression: '|OP| = \\sqrt{x^2 + y^2 + z^2}' },
      { label: 'Polar–Cartesian Link', expression: 'x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad r^2 = x^2 + y^2' },
    ],
    examTips: [
      'Always check the quadrant before assigning $\\theta$ in polar conversions — $\\arctan(y/x)$ alone only covers Quadrants I and IV!',
    ],
  },

  'mth103-t03': {
    estimatedMinutes: 50,
    objectives: [
      'Convert effortlessly between all 6 forms of a straight line (including normal form $x\\cos\\alpha + y\\sin\\alpha = p$).',
      'Find intersections, concurrency conditions, angles between lines, and perpendicular distance formulas.',
      'Derive angle bisectors and family-of-lines equations passing through an intersection point.',
    ],
    fullNoteMarkdown: `## 1. All Six Forms of a Straight Line
| Form | Equation | When to Use |
| :--- | :--- | :--- |
| **Slope–Intercept** | $y = mx + c$ | Given gradient $m$ and $y$-intercept $c$ |
| **Point–Slope** | $y - y_1 = m(x - x_1)$ | Given gradient $m$ and one point |
| **Two–Point** | $\\dfrac{y-y_1}{y_2-y_1} = \\dfrac{x-x_1}{x_2-x_1}$ | Given two distinct points |
| **Double Intercept** | $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ | Given $x$-int $(a, 0)$ & $y$-int $(0, b)$ |
| **General Form** | $Ax + By + C = 0$ | Slope $m = -A/B$; parallel/perp transformations |
| **Normal Form** | $x\\cos\\alpha + y\\sin\\alpha = p$ | $p \\ge 0$ = perpendicular distance from origin |

### Family of Lines & Angle Bisectors
- **Family through intersection of $L_1 = 0$ and $L_2 = 0$:** $L_1 + \\lambda L_2 = 0$ ($\\lambda \\in \\mathbb{R}$).
- **Angle Bisectors of $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$:**
  $$\\frac{a_1 x + b_1 y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm \\frac{a_2 x + b_2 y + c_2}{\\sqrt{a_2^2 + b_2^2}}$$

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Family of Lines Through an Intersection
**Problem:** Find the equation of the line passing through the intersection of $2x + 3y - 7 = 0$ and $x - y + 4 = 0$ that is perpendicular to $5x - 2y + 1 = 0$, *without computing the intersection point first*!

**Solution:**
Write the family: $(2x + 3y - 7) + \\lambda(x - y + 4) = 0$:
$$(2 + \\lambda)x + (3 - \\lambda)y + (4\\lambda - 7) = 0$$
Its slope is $m = -\\dfrac{2 + \\lambda}{3 - \\lambda}$.
The given line $5x - 2y + 1 = 0$ has slope $\\frac{5}{2}$, so perpendicular slope is $-\\frac{2}{5}$:
$$-\\frac{2 + \\lambda}{3 - \\lambda} = -\\frac{2}{5} \\implies 5(2 + \\lambda) = 2(3 - \\lambda) \\implies 10 + 5\\lambda = 6 - 2\\lambda \\implies \\lambda = -\\frac{4}{7}$$
Substitute $\\lambda = -\\frac{4}{7}$ and multiply by $7$:
$$7(2x + 3y - 7) - 4(x - y + 4) = 0 \\implies \\mathbf{10x + 25y - 65 = 0 \\iff 2x + 5y - 13 = 0}$$

### Worked Example 2 — Equations of Both Lines at Given Angle to a Line
**Problem:** Find equations of the two lines passing through $(2, 3)$ that make an angle of $45^\\circ$ with the line $x - 2y = 5$.

**Solution:**
Slope of given line: $m_1 = \\frac{1}{2}$. Let required slope be $m$. Using $\\tan 45^\\circ = 1$:
$$\\left|\\frac{m - \\frac{1}{2}}{1 + \\frac{1}{2}m}\\right| = 1 \\implies \\frac{2m - 1}{2 + m} = \\pm 1$$
- **Case $+$:** $2m - 1 = 2 + m \\implies \\mathbf{m = 3}$. Line: $y - 3 = 3(x - 2) \\implies \\mathbf{3x - y - 3 = 0}$.
- **Case $-$:** $2m - 1 = -2 - m \\implies 3m = -1 \\implies \\mathbf{m = -\\frac{1}{3}}$. Line: $y - 3 = -\\frac{1}{3}(x - 2) \\implies \\mathbf{x + 3y - 11 = 0}$.
Notice $(3)(-1/3) = -1$ — the two lines are mutually perpendicular ✓ (since $45^\\circ + 45^\\circ = 90^\\circ$!).

### Worked Example 3 — Normal Form Conversion
**Problem:** Convert $\\sqrt{3}x - y + 8 = 0$ into normal form $x\\cos\\alpha + y\\sin\\alpha = p$ ($p > 0$).

**Solution:**
Rewrite with positive constant on RHS: $-\\sqrt{3}x + y = 8$.
Divide by $\\sqrt{(-\\sqrt{3})^2 + 1^2} = 2$:
$$-\\frac{\\sqrt{3}}{2}x + \\frac{1}{2}y = 4$$
So $p = \\mathbf{4}$, $\\cos\\alpha = -\\frac{\\sqrt{3}}{2}$, $\\sin\\alpha = \\frac{1}{2}$ (Quadrant II) $\\implies \\mathbf{\\alpha = 150^\\circ}$!

## 3. Common Mistakes & Exam Traps
1. **Using only the $+$ sign in $\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$:** That misses the second line!
2. **Keeping $p < 0$ in normal form:** Always multiply through by $-1$ if RHS is negative so $p \\ge 0$.

## 4. Self-Check Practice Exercises
1. **Find $k$ so that lines $x + y - 3 = 0$, $2x - y = 0$, and $kx + 3y - 7 = 0$ are concurrent.**
   - *Solution:* First two intersect at $(1, 2)$. Plug into third: $k(1) + 6 - 7 = 0 \\implies \\mathbf{k = 1}$.`,
    keyEquations: [
      { label: 'Point–Line Distance', expression: 'd = \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}' },
      { label: 'Angle Between Lines', expression: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|' },
    ],
    examTips: [
      'A line **parallel** to $Ax + By + C = 0$ is $Ax + By + k = 0$; a line **perpendicular** is $Bx - Ay + k = 0$ (swap coefficients and negate one!).',
    ],
  },

  'mth103-t04': {
    estimatedMinutes: 35,
    objectives: [
      'Compute gradients, inclinations, $x$-/$y$-intercepts, and test collinearity using slopes.',
      'Solve triangle area problems constrained by coordinate intercepts and constant-sum/product intercept conditions.',
    ],
    fullNoteMarkdown: `## 1. Gradient, Inclination & Intercept Theory
For any non-vertical line through $(x_1, y_1)$ and $(x_2, y_2)$:
$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta, \\qquad \\theta \\in [0^\\circ, 180^\\circ)$$
- **Positive slope ($m > 0$):** acute angle $0^\\circ < \\theta < 90^\\circ$ (rises left → right).
- **Negative slope ($m < 0$):** obtuse angle $90^\\circ < \\theta < 180^\\circ$ (falls left → right).
- **Horizontal ($m = 0$):** $\\theta = 0^\\circ$; **Vertical ($m$ undef.):** $\\theta = 90^\\circ$.

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Line Through a Point Whose Intercepts Sum to a Fixed Value
**Problem:** Find the equation(s) of the straight line through $(3, 2)$ whose $x$- and $y$-intercepts have **sum $10$**.

**Solution:**
Let intercepts be $a$ and $b$, so $a + b = 10 \\implies b = 10 - a$.
Substitute $(3, 2)$ into $\\dfrac{x}{a} + \\dfrac{y}{10 - a} = 1$:
$$3(10 - a) + 2a = a(10 - a) \\implies 30 - a = 10a - a^2 \\implies a^2 - 11a + 30 = 0$$
$$(a - 5)(a - 6) = 0 \\implies a = 5 \\text{ or } a = 6$$
- $a = 5, b = 5$: $\\dfrac{x}{5} + \\dfrac{y}{5} = 1 \\implies \\mathbf{x + y = 5}$.
- $a = 6, b = 4$: $\\dfrac{x}{6} + \\dfrac{y}{4} = 1 \\implies \\mathbf{2x + 3y = 12}$.

### Worked Example 2 — Proving Collinearity with Parameters
**Problem:** Find $k$ so that $A(k, 2 - 2k)$, $B(-k + 1, 2k)$, and $C(-4 - k, 6 - 2k)$ are collinear.

**Solution:**
Set $m_{AB} = m_{AC}$:
- $m_{AB} = \\dfrac{2k - (2 - 2k)}{(-k + 1) - k} = \\dfrac{4k - 2}{1 - 2k} = -2$ (constant for $k \\ne \\frac{1}{2}$!).
- $m_{AC} = \\dfrac{(6 - 2k) - (2 - 2k)}{(-4 - k) - k} = \\dfrac{4}{-4 - 2k} = \\dfrac{-2}{k + 2}$.
Equate slopes: $\\dfrac{-2}{k + 2} = -2 \\implies k + 2 = 1 \\implies \\mathbf{k = -1}$ (plus check $k = \\frac{1}{2}$, where $A$ and $B$ both have $x = \\frac{1}{2}$: $A(\\frac{1}{2}, 1), B(\\frac{1}{2}, 1)$ coincide!).

### Worked Example 3 — Triangle Area Formed With Coordinate Axes
**Problem:** Find the line through $(2, -3)$ forming a triangle of area $12$ square units in Quadrant IV.

**Solution:**
In Quadrant IV, $a > 0$ and $b < 0$. Area $= \\frac{1}{2}|ab| = 12 \\implies -ab = 24 \\implies b = -\\dfrac{24}{a}$.
Plug $(2, -3)$ into $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$:
$$\\frac{2}{a} + \\frac{-3}{-24/a} = 1 \\implies \\frac{2}{a} + \\frac{a}{8} = 1 \\implies a^2 - 8a + 16 = 0 \\implies (a - 4)^2 = 0$$
Unique solution: $a = 4, b = -6 \\implies \\dfrac{x}{4} - \\dfrac{y}{6} = 1 \\implies \\mathbf{3x - 2y = 12}$.

## 3. Common Mistakes & Exam Traps
1. **Reporting $\\arctan(-1) = -45^\\circ$ instead of $135^\\circ$:** Standard angle of inclination $\\theta$ is measured counterclockwise in $[0^\\circ, 180^\\circ)$.

## 4. Self-Check Practice Exercises
1. **Find the inclination of the line $\\sqrt{3}x + y = 7$.**
   - *Solution:* $m = -\\sqrt{3} = \\tan\\theta \\implies \\mathbf{\\theta = 120^\\circ}$.`,
    keyEquations: [
      { label: 'Gradient & Inclination', expression: 'm = \\frac{y_2-y_1}{x_2-x_1} = \\tan\\theta' },
      { label: 'Double-Intercept Form', expression: '\\frac{x}{a} + \\frac{y}{b} = 1' },
    ],
    examTips: [
      'Always watch for the sign of the $y$-intercept in $ax + by = c$: it is $c/b$, NOT $-c/b$!',
    ],
  },

  'mth103-t05': {
    estimatedMinutes: 40,
    objectives: [
      'Compute 2D/3D distances, midpoints, and internal/external section-division points.',
      'Find the ratio in which a line segment is cut by an axis or another straight line.',
      'Verify triangle/quadrilateral types rigorously using distance and midpoint tests.',
    ],
    fullNoteMarkdown: `## 1. Distance, Midpoint & Section Formulas
For $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$:
- **Distance:** $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$.
- **Internal Division in ratio $m:n$:**
  $$P = \\left(\\frac{nx_1 + mx_2}{m + n},\\; \\frac{ny_1 + my_2}{m + n},\\; \\frac{nz_1 + mz_2}{m + n}\\right)$$
- **External Division in ratio $m:n$ ($m \\ne n$):** Replace $+$ with $-$!
- **Ratio Unknown Trick:** Assume ratio $k : 1$ — solves with just **one variable $k$** ($k > 0$ internal, $k < 0$ external)!

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Ratio in Which an Oblique Line Divides a Segment
**Problem:** Find the ratio in which the line $3x + 2y - 11 = 0$ divides the line segment joining $A(1, 2)$ and $B(5, 6)$, and state whether the division is internal or external.

**Solution:**
Let the line divide $AB$ at $P$ in ratio $k : 1$:
$$P = \\left(\\frac{5k + 1}{k + 1},\\; \\frac{6k + 2}{k + 1}\\right)$$
Substitute $P$ into $3x + 2y - 11 = 0$:
$$3(5k + 1) + 2(6k + 2) - 11(k + 1) = 0$$
$$15k + 3 + 12k + 4 - 11k - 11 = 0 \\implies 16k - 4 = 0 \\implies k = \\mathbf{\\frac{1}{4}}$$
Since $k > 0$, the division is **internal** in the ratio $\\mathbf{1 : 4}$.
Intersection point: $P = \\left(\\frac{9/4}{5/4}, \\frac{14/4}{5/4}\\right) = \\left(\\frac{9}{5}, \\frac{14}{5}\\right)$.

### Worked Example 2 — Finding the Fourth Vertex of a Parallelogram & Classifying It
**Problem:** Three consecutive vertices of a parallelogram $ABCD$ are $A(1, 1)$, $B(4, 2)$, and $C(5, 5)$. Find $D$ and test whether $ABCD$ is a rhombus.

**Solution:**
Diagonals of a parallelogram bisect each other, so $\\text{Mid}(AC) = \\text{Mid}(BD)$:
$$\\left(\\frac{1 + 5}{2},\\; \\frac{1 + 5}{2}\\right) = \\left(\\frac{4 + x_D}{2},\\; \\frac{2 + y_D}{2}\\right) \\implies (3, 3) = \\left(\\frac{4+x_D}{2}, \\frac{2+y_D}{2}\\right)$$
Hence $x_D = 2, y_D = 4 \\implies \\mathbf{D(2, 4)}$.
Check adjacent side lengths:
- $|AB| = \\sqrt{(4-1)^2 + (2-1)^2} = \\sqrt{10}$.
- $|BC| = \\sqrt{(5-4)^2 + (5-2)^2} = \\sqrt{10}$.
Since $|AB| = |BC|$, $ABCD$ **IS a rhombus**! (Check if square: diagonal $|AC| = \\sqrt{32} \\ne |BD| = \\sqrt{8}$, so *not* a square.)

### Worked Example 3 — Trisection Points in 3D Space
**Problem:** Find both points that trisect the segment from $A(2, -1, 4)$ to $B(8, 5, -2)$.

**Solution:**
- **Point $P$ ($1:2$):** $\\left(\\frac{2(2)+1(8)}{3}, \\frac{2(-1)+1(5)}{3}, \\frac{2(4)+1(-2)}{3}\\right) = \\mathbf{(4, 1, 2)}$.
- **Point $Q$ ($2:1$):** Midpoint of $PB = \\left(\\frac{4+8}{2}, \\frac{1+5}{2}, \\frac{2-2}{2}\\right) = \\mathbf{(6, 3, 0)}$.

## 3. Common Mistakes & Exam Traps
1. **Swapping $m$ and $n$:** Remember $m$ multiplies the *far* endpoint $B(x_2, y_2)$ and $n$ multiplies $A(x_1, y_1)$!

## 4. Self-Check Practice Exercises
1. **In what ratio does the $xz$-plane divide the segment from $(2, -3, 1)$ to $(5, 6, 4)$?**
   - *Solution:* On $xz$-plane, $y = 0 \\implies 6k - 3 = 0 \\implies k = \\frac{1}{2}$, so **internal $1:2$**.`,
    keyEquations: [
      { label: 'Section Formula (m:n)', expression: 'P = \\left(\\frac{nx_1+mx_2}{m+n},\\; \\frac{ny_1+my_2}{m+n}\\right)' },
      { label: '3D Distance', expression: 'd = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}' },
    ],
    examTips: [
      'Always use the single-parameter **$k:1$** ratio trick whenever the division ratio itself is unknown!',
    ],
  },

  'mth103-t06': {
    estimatedMinutes: 55,
    objectives: [
      'Convert between standard and general circle equations and determine center, radius, and real/imaginary circles.',
      'Find equations of circles passing through 3 points, tangent to axes, or orthogonal to another circle.',
      'Derive tangent, normal, chord-length, and radical-axis equations for circles.',
    ],
    fullNoteMarkdown: `## 1. Standard & General Circle Forms
- **Standard:** $(x - h)^2 + (y - k)^2 = r^2$ (center $(h, k)$, radius $r$).
- **General:** $x^2 + y^2 + 2gx + 2fy + c = 0$:
  $$\\text{Center } C(-g, -f), \\qquad r = \\sqrt{g^2 + f^2 - c}$$
  - $g^2 + f^2 - c > 0$: real circle; $= 0$: point circle; $< 0$: imaginary (no real points).
- **Diameter Form** (endpoints $(x_1, y_1)$ and $(x_2, y_2)$): $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.

### Tangents, Normals & Circle–Circle Conditions
- **Tangent at $P(x_1, y_1)$ on circle:** $xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$.
- **Length of tangent from external $P(x_1, y_1)$:** $L = \\sqrt{x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c}$.
- **Condition for $y = mx + k$ to touch $x^2 + y^2 = r^2$:** $k^2 = r^2(1 + m^2)$.
- **Orthogonal circles ($90^\\circ$ intersection):** $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$.
- **Radical axis (common chord when intersecting):** $S_1 - S_2 = 0$.

## 2. Complex Step-by-Step Worked Examples

### Worked Example 1 — Circle Through Three Non-Collinear Points
**Problem:** Find the equation of the circle passing through $A(1, 0)$, $B(0, 1)$, and $C(2, 3)$.

**Solution:**
Substitute each point into $x^2 + y^2 + 2gx + 2fy + c = 0$:
1. $(1, 0)$: $1 + 2g + c = 0 \\implies 2g + c = -1$
2. $(0, 1)$: $1 + 2f + c = 0 \\implies 2f + c = -1$ (so **$g = f$**!)
3. $(2, 3)$: $4 + 9 + 4g + 6f + c = 0 \\implies 10g + c = -13$ (since $f = g$).
Subtract (1) from (3): $8g = -12 \\implies \\mathbf{g = f = -\\frac{3}{2}}$.
Then $c = -1 - 2(-\\frac{3}{2}) = \\mathbf{2}$.
Circle equation:
$$\\mathbf{x^2 + y^2 - 3x - 3y + 2 = 0}$$
Center $\\left(\\frac{3}{2}, \\frac{3}{2}\\right)$, radius $r = \\sqrt{\\frac{9}{4} + \\frac{9}{4} - 2} = \\mathbf{\\frac{\\sqrt{10}}{2}}$.

### Worked Example 2 — Tangents from an External Point & Chord Length
**Problem:** Find the length of the tangent from $P(7, 1)$ to the circle $x^2 + y^2 - 4x + 2y - 20 = 0$, and determine whether the line $3x + 4y - 27 = 0$ is a tangent, secant, or exterior line.

**Solution:**
1. Rewrite circle: $(x - 2)^2 + (y + 1)^2 = 25$ → center $C(2, -1)$, radius $r = 5$.
2. Tangent length from $P(7, 1)$:
   $$L = \\sqrt{7^2 + 1^2 - 4(7) + 2(1) - 20} = \\sqrt{49 + 1 - 28 + 2 - 20} = \\sqrt{4} = \\mathbf{2}$$
   Check: $|PC|^2 = 5^2 + 2^2 = 29 = r^2 + L^2 = 25 + 4$ ✓!
3. Distance from center $C(2, -1)$ to line $3x + 4y - 27 = 0$:
   $$d = \\frac{|3(2) + 4(-1) - 27|}{\\sqrt{9 + 16}} = \\frac{|6 - 4 - 27|}{5} = \\frac{25}{5} = \\mathbf{5} = r$$
   Since **$d = r$**, the line is an exact **TANGENT** to the circle!

### Worked Example 3 — Orthogonality Condition
**Problem:** Find $k$ so that circles $x^2 + y^2 + 4x - 6y + k = 0$ and $x^2 + y^2 - 2x + 4y - 5 = 0$ cut orthogonally.

**Solution:**
Read $g_1 = 2, f_1 = -3, c_1 = k$ and $g_2 = -1, f_2 = 2, c_2 = -5$.
Apply $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$:
$$2(2)(-1) + 2(-3)(2) = k - 5 \\implies -4 - 12 = k - 5 \\implies \\mathbf{k = -11}$$

## 3. Common Mistakes & Exam Traps
1. **Not dividing by the coefficient of $x^2$ and $y^2$ first** (e.g., $2x^2 + 2y^2 - 8x + 4y - 6 = 0$ MUST be divided by $2$ before reading $g, f, c$!).
2. **Writing the center as $(g, f)$ instead of $(-g, -f)$** — remember the negative signs!

## 4. Self-Check Practice Exercises
1. **Find the tangent to $x^2 + y^2 - 2x + 4y - 20 = 0$ at $(4, 2)$.**
   - *Solution:* $g=-1, f=2, c=-20$. Tangent: $4x + 2y - (x+4) + 2(y+2) - 20 = 0 \\implies \\mathbf{3x + 4y - 20 = 0}$.`,
    keyEquations: [
      { label: 'General Circle', expression: 'x^2 + y^2 + 2gx + 2fy + c = 0, \\quad r = \\sqrt{g^2+f^2-c}' },
      { label: 'Orthogonality Condition', expression: '2g_1g_2 + 2f_1f_2 = c_1 + c_2' },
    ],
    examTips: [
      'Always test line–circle tangency using **$d(\\text{center}, \\text{line}) = r$** — far faster than computing a quadratic discriminant!',
    ],
  },
};
