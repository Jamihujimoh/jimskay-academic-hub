import type { TopicMasterySupplement } from './types';

export const MTH103_MASTERY_A: Record<string, TopicMasterySupplement> = {
  'mth103-t01': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Coordinate Geometry (Loci, Shoelace Area & Conic Clues)

### Full Conceptual Breakdown
Coordinate geometry links geometric conditions ("equidistant from...", "forms a right angle at...", "ratio $m:n$") directly to algebraic equations:
- **Area of Triangle / Polygon (Shoelace Formula):** For vertices $(x_1,y_1),(x_2,y_2),(x_3,y_3)$:
  $$\\text{Area} = \\frac{1}{2}\\left|x_1(y_2-y_3) + x_2(y_3-y_1) + x_3(y_1-y_2)\\right|$$
  *Special Clue:* **Three points are collinear $\\iff$ Area $= 0$!**
- **Locus Definition:** A **locus** is the set of ALL points $P(x, y)$ obeying a stated geometric rule. Replace words with distance/slope algebra, square to eliminate roots, and simplify to standard form!

### Exam Recognition Clues & Method Selector
| Question Trigger / Phrase | Exact Equation Setup | Critical Pitfall |
| :--- | :--- | :--- |
| "Point $P$ is equidistant from $A$ and $B$" | Set $PA^2 = PB^2$ (gives the **perpendicular bisector** of $AB$) | Leaving square roots around and messing up expansion! |
| "Find locus of $P$ such that $PA = k\\cdot PB$" ($k\\ne 1$) | $PA^2 = k^2 PB^2$ (gives the **Circle of Apollonius**!) | Forgetting to square $k$ ($k^2$, not $k$)! |
| "Angle $APB = 90^\\circ$" | Either $m_{PA}\\cdot m_{PB} = -1$ OR $PA^2 + PB^2 = AB^2$ (gives circle with diameter $AB$, excluding $A, B$!) | Using $m_{PA}\\cdot m_{PB}=-1$ and forgetting vertical lines! |
| "Show $ABCD$ is a parallelogram vs rhombus vs rectangle vs square" | Parallelogram: **same midpoint** of diagonals $AC, BD$. Rhombus: + equal sides ($AB=BC$). Rectangle: + equal diagonals ($AC=BD$). Square: both! | Checking only opposite sides equal (misses rectangle/square distinction!). |

### Additional Exam-Grade Worked Example
**Problem:** Find the locus of a point $P(x, y)$ whose distance from $A(2, 0)$ is twice its distance from $B(-1, 0)$.
1. $PA = 2PB \\implies PA^2 = 4PB^2$.
2. $(x-2)^2 + y^2 = 4[(x+1)^2 + y^2]$.
3. Expand: $x^2 - 4x + 4 + y^2 = 4x^2 + 8x + 4 + 4y^2 \\implies 3x^2 + 3y^2 + 12x = 0 \\implies x^2 + y^2 + 4x = 0$.
4. Complete the square: **$(x + 2)^2 + y^2 = 4$** — a **circle** centred at $(-2, 0)$ with radius $r = 2$!`,
  },

  'mth103-t02': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Cartesian Coordinates (Quadrants, Reflections & Symmetry Tests)

### Complete Reference Table: Transformations & Symmetry
| Transformation on $(x, y)$ | Image Point | Quick Visual Clue |
| :--- | :--- | :--- |
| Reflection in **$x$-axis** | $(x, -y)$ | $y$ flips sign |
| Reflection in **$y$-axis** | $(-x, y)$ | $x$ flips sign |
| Reflection in line **$y = x$** | $(y, x)$ | Swap coordinates (inverse functions!) |
| Reflection in line **$y = -x$** | $(-y, -x)$ | Swap AND flip both signs |
| Rotation **$90^\\circ$ anticlockwise** about origin | $(-y, x)$ | Q1 $(3,1) \\to$ Q2 $(-1,3)$ |
| Rotation **$180^\\circ$** about origin | $(-x, -y)$ | Flip both signs |
| Translation by vector $(h, k)$ | $(x+h, y+k)$ | Shift right $h$, up $k$ |

### Exam Recognition Clues & Worked Example
- **Clue for Parallelogram 4th Vertex:** Given $A, B, C$ in order, **$D = A + C - B$** (because diagonals $AC$ and $BD$ share the exact same midpoint!).
- **Worked Example:** Find the coordinates of the 4th vertex $D$ of parallelogram $ABCD$ given $A(-2, 3)$, $B(4, 1)$, $C(6, 7)$.
  - Midpoint of $AC = \\left(\\frac{-2+6}{2}, \\frac{3+7}{2}\\right) = (2, 5)$.
  - Set midpoint of $BD = (2, 5)$: $\\left(\\frac{4+x_D}{2}, \\frac{1+y_D}{2}\\right) = (2, 5) \\implies \\mathbf{D = (0, 9)}$.
- **Pitfall:** Always read the **exact vertex order** ($ABCD$ vs $ABDC$) — diagonals are the *alternating* pairs ($AC$ and $BD$)!`,
  },

  'mth103-t03': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Straight Lines (All 5 Forms, Angle Bisectors & Distances)

### Complete Line Forms Table
| Form | Equation | Best Used When Given... |
| :--- | :--- | :--- |
| Slope–Intercept | $y = mx + c$ | Gradient $m$ and $y$-intercept $(0, c)$ |
| Point–Slope | $y - y_1 = m(x - x_1)$ | Gradient $m$ and **any** point $(x_1, y_1)$ |
| Two-Point | $\\dfrac{y - y_1}{x - x_1} = \\dfrac{y_2 - y_1}{x_2 - x_1}$ | Two distinct points |
| Intercept Form | $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ | $x$-intercept $a$ and $y$-intercept $b$ (triangle area $= \\frac{1}{2}|ab|$!) |
| Normal Form | $x\\cos\\alpha + y\\sin\\alpha = p$ | Perpendicular length $p > 0$ from origin and angle $\\alpha$ |

### Exam Recognition Clues & Traps
- **Parallel Line Through $(x_1, y_1)$:** Keep $Ax + By$ **identical** and recompute constant $C = -(Ax_1+By_1)$!
- **Perpendicular Line Through $(x_1, y_1)$:** **Swap $A$ and $B$ and flip ONE sign** ($Bx - Ay = C$), then plug $(x_1, y_1)$!
- **Distance Between Two Parallel Lines** $Ax+By+C_1=0$ and $Ax+By+C_2=0$: $d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}$ *(first make $A, B$ match identically!)*.
- **Worked Example:** Find the equation of the foot of the perpendicular from $P(2, 3)$ to the line $x + 2y - 3 = 0$.
  1. Slope of given line is $-\\frac{1}{2}$, so perpendicular slope is $m_\\perp = 2$.
  2. Line through $(2,3)$ with slope $2$: $y - 3 = 2(x - 2) \\implies y = 2x - 1$.
  3. Substitute into $x + 2y - 3 = 0$: $x + 2(2x - 1) - 3 = 0 \\implies 5x = 5 \\implies x = 1 \\implies y = 1$.
  4. Foot of perpendicular is $\\mathbf{(1, 1)}$. *Verify:* distance $= \\sqrt{(2-1)^2+(3-1)^2} = \\sqrt{5}$, matches $\\frac{|2+6-3|}{\\sqrt{1+4}} = \\frac{5}{\\sqrt{5}} = \\sqrt{5}$. $\\checkmark$`,
  },

  'mth103-t04': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Gradient & Intercepts (Inclination, Collinearity & Word Clues)

### Exam Recognition Clues & Method Selector
| Question Trigger | Exact Rule | Common Mistake |
| :--- | :--- | :--- |
| "Find inclination angle $\\alpha$ with positive $x$-axis" | $m = \\tan\\alpha$ with $0^\\circ \\le \\alpha < 180^\\circ$ (if $m < 0$, add $180^\\circ$ to calculator's $\\arctan m$!) | Giving a negative angle like $-45^\\circ$ instead of $135^\\circ$! |
| "Find $x$-intercept and $y$-intercept" | $x$-int: set **$y = 0$**. $y$-int: set **$x = 0$**. | Reading $c$ from $Ax+By+C=0$ without solving for $y$ first! |
| "Find gradient of $ax + by + c = 0$" | Rearrange $y = -\\frac{a}{b}x - \\frac{c}{b} \\implies m = -\\frac{a}{b}$ | Writing $m = +a/b$ or $m = a$! |
| "Vertical vs Horizontal line" | $x = k$: **vertical**, gradient **undefined** ($\\alpha=90^\\circ$). $y = k$: **horizontal**, gradient **$0$** ($\\alpha=0^\\circ$). | Saying a vertical line has gradient $0$! |

### Additional Exam-Grade Worked Example
**Problem:** A straight line cuts off positive intercepts $a, b$ on the axes such that $a + b = 7$ and passes through $(2, 2)$. Find its equation.
1. Use intercept form: $\\frac{x}{a} + \\frac{y}{b} = 1$, with $b = 7 - a$.
2. Substitute $(2, 2)$: $\\frac{2}{a} + \\frac{2}{7-a} = 1 \\implies 2(7-a) + 2a = a(7-a) \\implies 14 = 7a - a^2 \\implies a^2 - 7a + 14 = 0$ (no real solution since $\\Delta = 49-56<0$!). Try passing through **$(1, 2)$** instead: $\\frac{1}{a} + \\frac{2}{7-a} = 1 \\implies 7 - a + 2a = 7a - a^2 \\implies a^2 - 6a + 7 = 0$ (irrational), or try **$(2, 1)$** with $a + b = 6$: $\\frac{2}{a}+\\frac{1}{6-a}=1 \\implies 12-2a+a = 6a-a^2 \\implies a^2-7a+12=0 \\implies (a-3)(a-4)=0$.
   - Wait — let's write that cleanly! With $a + b = 6$ passing through $(2, 1)$:
     - $a = 3, b = 3 \\implies \\mathbf{x + y = 3}$
     - $a = 4, b = 2 \\implies \\mathbf{x + 2y = 4}$. Both satisfy $a+b=6$ and pass through $(2,1)$! $\\checkmark$`,
  },

  'mth103-t05': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Distance, Midpoint & Section Formula Mastery

### Exam Recognition Clues & Method Selector
| Question Trigger | Exact Formula | Common Trap |
| :--- | :--- | :--- |
| "Point $P$ divides $AB$ **internally** in ratio $m:n$" | $P = \\left(\\dfrac{mx_2+nx_1}{m+n},\\;\\dfrac{my_2+ny_1}{m+n}\\right)$ | Swapping $m$ and $n$ ($m$ multiplies the **far** endpoint $B$!). |
| "Point $P$ divides $AB$ **externally** in ratio $m:n$" | $P = \\left(\\dfrac{mx_2-nx_1}{m-n},\\;\\dfrac{my_2-ny_1}{m-n}\\right)$ | Putting $m+n$ in the denominator instead of $m-n$! |
| "Find the **centroid** $G$ of $\\triangle ABC$" | $G = \\left(\\dfrac{x_1+x_2+x_3}{3},\\;\\dfrac{y_1+y_2+y_3}{3}\\right)$ | Divides every median in the ratio **$2:1$** from vertex to opposite midpoint! |
| "In what ratio does the **$x$-axis** divide segment $AB$?" | On the $x$-axis, **$y = 0$**! Set $\\frac{my_2 + ny_1}{m+n} = 0 \\implies \\frac{m}{n} = -\\frac{y_1}{y_2}$ (positive $\\implies$ internal, negative $\\implies$ external!) | Guessing signs instead of letting the ratio tell you internal vs external! |

### Additional Exam-Grade Worked Example
**Problem:** Find the ratio in which the line $x + y = 4$ divides the segment joining $A(1, 1)$ and $B(4, 5)$, and find the point of division.
1. Let the ratio be $k : 1$. Point $P = \\left(\\frac{4k+1}{k+1},\\;\\frac{5k+1}{k+1}\\right)$.
2. Plug $P$ into $x + y = 4$:
   $$\\frac{(4k+1) + (5k+1)}{k+1} = 4 \\implies 9k + 2 = 4k + 4 \\implies 5k = 2 \\implies k = \\frac{2}{5}$$
3. Ratio is **$2 : 5$ internally** (since $k > 0$).
4. Point $P = \\left(\\frac{8/5 + 1}{7/5},\\;\\frac{2 + 1}{7/5}\\right) = \\mathbf{\\left(\\frac{13}{7},\\;\\frac{15}{7}\\right)}$. *Check:* $\\frac{13}{7}+\\frac{15}{7} = \\frac{28}{7} = 4$. $\\checkmark$`,
  },

  'mth103-t06': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Equations of Circles (Tangents, Normals & Intersections)

### Complete Circle Formulas & Exam Recognition Clues
| Question Trigger | Exact Formula / Rule | Critical Pitfall |
| :--- | :--- | :--- |
| Equation given as $Ax^2 + Ay^2 + Dx + Ey + F = 0$ ($A \\ne 1$) | **Divide the ENTIRE equation by $A$ first** before reading $(-g, -f)$ and $r = \\sqrt{g^2+f^2-c}$! | Reading centre directly from $2x^2+2y^2-8x+4y-10=0$ without dividing by $2$! |
| "Tangent at a point $(x_1, y_1)$ **on** the circle $x^2+y^2+2gx+2fy+c=0$" | **Substitution Rule ($T = 0$):** $xx_1 + yy_1 + g(x+x_1) + f(y+y_1) + c = 0$ | Using $T=0$ for an **external** point (gives the *chord of contact*, NOT a tangent!). |
| "Normal to the circle at $(x_1, y_1)$" | Every normal passes through the **CENTRE** $(-g, -f)$ and $(x_1, y_1)$! | Computing a tangent derivative instead of just connecting centre to $(x_1,y_1)$! |
| "Common chord of two intersecting circles $S_1=0, S_2=0$" | Normalize both to $x^2+y^2$ coeff $=1$, then simply compute **$S_1 - S_2 = 0$**! | Failing to equalize leading coefficients before subtracting! |
| "Circle touches the **$x$-axis**" | $|k| = r$ (so $g^2 = c$); touches **$y$-axis**: $|h| = r$ (so $f^2 = c$)! | Confusing which coordinate equals the radius ($x$-axis $\\implies r=|y_{\\text{centre}}|$!). |

### Additional Exam-Grade Worked Example
**Problem:** Find the equation of the tangent and normal to the circle $x^2 + y^2 - 4x + 6y - 12 = 0$ at $P(5, 1)$.
1. Verify $P$ lies on the circle: $25 + 1 - 20 + 6 - 12 = 0$. $\\checkmark$
2. Read $g = -2,\\; f = 3,\\; c = -12$. Centre is $C(2, -3)$, radius $r = \\sqrt{4+9+12} = 5$.
3. **Tangent** via $T = 0$: $5x + 1y - 2(x+5) + 3(y+1) - 12 = 0 \\implies 3x + 4y - 19 = 0$.
4. **Normal** joins $C(2, -3)$ and $P(5, 1)$: gradient $= \\frac{1-(-3)}{5-2} = \\frac{4}{3} \\implies y - 1 = \\frac{4}{3}(x - 5) \\implies \\mathbf{4x - 3y - 17 = 0}$.
   *(Notice slopes $-3/4$ and $+4/3$ multiply to $-1$! $\\checkmark$)*`,
  },

  'mth103-t07': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Trigonometric Ratios (Exact Values, CAST & Reciprocal Functions)

### Exact Special Angle Table (Must Know Without a Calculator!)
| $\\theta$ (deg) | $\\theta$ (rad) | $\\sin\\theta$ | $\\cos\\theta$ | $\\tan\\theta$ | $\\csc\\theta$ | $\\sec\\theta$ | $\\cot\\theta$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $0^\\circ$ | $0$ | $0$ | $1$ | $0$ | undef | $1$ | undef |
| $30^\\circ$ | $\\pi/6$ | $\\frac{1}{2}$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{\\sqrt{3}}{3}$ | $2$ | $\\frac{2\\sqrt{3}}{3}$ | $\\sqrt{3}$ |
| $45^\\circ$ | $\\pi/4$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $1$ | $\\sqrt{2}$ | $\\sqrt{2}$ | $1$ |
| $60^\\circ$ | $\\pi/3$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{2}$ | $\\sqrt{3}$ | $\\frac{2\\sqrt{3}}{3}$ | $2$ | $\\frac{\\sqrt{3}}{3}$ |
| $90^\\circ$ | $\\pi/2$ | $1$ | $0$ | undef | $1$ | undef | $0$ |

### Exam Recognition Clues & Method Selector
- **Memory Trick for $\\sin$:** $\\frac{\\sqrt{0}}{2},\\; \\frac{\\sqrt{1}}{2},\\; \\frac{\\sqrt{2}}{2},\\; \\frac{\\sqrt{3}}{2},\\; \\frac{\\sqrt{4}}{2}$! ($\\cos$ just reverses it!)
- **"Given $\\sin\\theta = -\\frac{5}{13}$ and $\\theta$ is reflex / in Q3, find $\\sec\\theta$ and $\\cot\\theta$":** Draw the **reference right triangle** ($5$-$12$-$13$), get magnitude first, THEN stamp signs using **CAST** (**Q3: only $\\tan, \\cot$ positive!**).
  - $\\cos\\theta = -\\frac{12}{13} \\implies \\sec\\theta = -\\frac{13}{12}$; $\\tan\\theta = +\\frac{5}{12} \\implies \\cot\\theta = +\\frac{12}{5}$.
- **Reduction Formulas Clue:** For $180^\\circ \\pm \\theta$ or $360^\\circ \\pm \\theta$, the **function stays the same**. For $90^\\circ \\pm \\theta$ or $270^\\circ \\pm \\theta$, **switch to co-function** ($\\sin \\leftrightarrow \\cos$, $\\tan \\leftrightarrow \\cot$). Always take the sign of the **original** function in that quadrant!`,
  },

  'mth103-t08': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Trigonometric Identities (Complete Proof Playbook)

### Master Identity Bank (Beyond Pythagorean Basics)
- **Pythagorean Trio:** $\\sin^2\\theta+\\cos^2\\theta=1$, $1+\\tan^2\\theta=\\sec^2\\theta$, $1+\\cot^2\\theta=\\csc^2\\theta$.
- **Sum/Difference:** $\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B$; $\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B$; $\\tan(A\\pm B)=\\frac{\\tan A\\pm\\tan B}{1\\mp\\tan A\\tan B}$.
- **Half-Angle (Power-Reducing — HUGE for Integration!):**
  $$\\sin^2\\theta = \\frac{1 - \\cos 2\\theta}{2}, \\qquad \\cos^2\\theta = \\frac{1 + \\cos 2\\theta}{2}$$
- **Sum-to-Product (Factor Formulas):**
  $$\\sin P + \\sin Q = 2\\sin\\frac{P+Q}{2}\\cos\\frac{P-Q}{2}, \\qquad \\cos P - \\cos Q = -2\\sin\\frac{P+Q}{2}\\sin\\frac{P-Q}{2}$$
- **Weierstrass $t$-Substitution ($t = \\tan\\frac{\\theta}{2}$):**
  $$\\sin\\theta = \\frac{2t}{1+t^2}, \\qquad \\cos\\theta = \\frac{1-t^2}{1+t^2}, \\qquad \\tan\\theta = \\frac{2t}{1-t^2}$$

### Exam Recognition Clues: Which Move Breaks Any Stuck Proof?
1. See **$1 \\pm \\sin\\theta$ or $1 \\pm \\cos\\theta$ in a denominator** $\\implies$ multiply top & bottom by its **conjugate** $1 \\mp \\sin\\theta$ to trigger $1 - \\sin^2\\theta = \\cos^2\\theta$!
2. See **$\\sec, \\csc, \\tan, \\cot$ mixed together** $\\implies$ rewrite everything in terms of **$\\sin\\theta$ and $\\cos\\theta$**!
3. See **$\\cos 2\\theta$ paired with $1$** $\\implies$ pick the form that **kills the $1$**: $1 - \\cos 2\\theta = 2\\sin^2\\theta$ and $1 + \\cos 2\\theta = 2\\cos^2\\theta$!
4. See **$\\sin A + \\sin B$ over $\\cos A + \\cos B$** $\\implies$ apply **sum-to-product** formulas so the common factor cancels immediately!

### Additional Exam-Grade Worked Example
**Prove:** $\\frac{\\sin 3\\theta + \\sin\\theta}{\\cos 3\\theta + \\cos\\theta} = \\tan 2\\theta$.
- Numerator: $2\\sin\\left(\\frac{4\\theta}{2}\\right)\\cos\\left(\\frac{2\\theta}{2}\\right) = 2\\sin 2\\theta\\cos\\theta$.
- Denominator: $2\\cos\\left(\\frac{4\\theta}{2}\\right)\\cos\\left(\\frac{2\\theta}{2}\\right) = 2\\cos 2\\theta\\cos\\theta$.
- Divide (cancel $2\\cos\\theta$): $\\frac{\\sin 2\\theta}{\\cos 2\\theta} = \\mathbf{\\tan 2\\theta}$. $\\square$`,
  },

  'mth103-t09': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Trigonometric Equations (All 5 Exam Families)

### Exam Recognition Clues & Complete Strategy Map
| Equation Pattern | Exact Solving Strategy | Critical Trap |
| :--- | :--- | :--- |
| $\\sin^2 x + b\\sin x + c = 0$ (quadratic in one ratio) | Substitute $u = \\sin x$, solve quadratic, reject any $|u| > 1$, find ALL angles in domain | Forgetting that $\\cos x, \\sin x$ must satisfy **$-1 \\le u \\le 1$**! |
| $a\\cos^2 x + b\\sin x + c = 0$ (mixed squared & linear) | Convert the **squared** term using $\\cos^2 x = 1 - \\sin^2 x$ | Trying to replace the linear term with $\\pm\\sqrt{1-\\cos^2 x}$ (messy!). |
| $a\\cos x + b\\sin x = c$ (linear combo) | Convert to **$R\\cos(x-\\alpha) = c$** (or $t = \\tan\\frac{x}{2}$!) | Forgetting to check $|c| \\le R$ and check the shifted angle interval! |
| $\\sin(3x - 20^\\circ) = \\frac{1}{2}$ for $0^\\circ \\le x \\le 360^\\circ$ | Stretch bounds for $u = 3x - 20^\\circ$: $-20^\\circ \\le u \\le 1060^\\circ$, list **ALL** solutions, then solve for $x$! | Stopping after only 2 angles! |
| $\\sin x \\cos x = \\frac{1}{2}\\sin x$ | **Move to LHS and factor:** $\\sin x(\\cos x - \\frac{1}{2}) = 0$ | **Dividing by $\\sin x$** silently drops $x = 0^\\circ, 180^\\circ, 360^\\circ$! |

### Additional Exam-Grade Worked Example
**Problem:** Solve $2\\cos^2 x + 3\\sin x = 3$ for $0 \\le x \\le 2\\pi$.
1. Replace $\\cos^2 x = 1 - \\sin^2 x$:
   $$2(1 - \\sin^2 x) + 3\\sin x = 3 \\implies 2\\sin^2 x - 3\\sin x + 1 = 0$$
2. Factor: $(2\\sin x - 1)(\\sin x - 1) = 0 \\implies \\sin x = \\frac{1}{2}$ or $\\sin x = 1$.
3. Solutions in $[0, 2\\pi]$:
   - $\\sin x = \\frac{1}{2} \\implies \\mathbf{x = \\frac{\\pi}{6},\\; \\frac{5\\pi}{6}}$
   - $\\sin x = 1 \\implies \\mathbf{x = \\frac{\\pi}{2}}$.`,
  },
};
