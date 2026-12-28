import type { TopicMasterySupplement } from './types';

export const MTH103_MASTERY_B: Record<string, TopicMasterySupplement> = {
  'mth103-t10': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Angles & Radians (Arc, Sector, Segment & Small-Angle Approximations)

### Complete Radians & Mensuration Formula Sheet
| Quantity | Exact Formula ($\\theta$ in **RADIANS**) | Common Mistake |
| :--- | :--- | :--- |
| Conversion | $\\text{rad} = \\text{deg} \\times \\frac{\\pi}{180}$ | Using degree mode on calculus/radian questions! |
| Arc length $s$ | $s = r\\theta$ | Using $\\theta$ in degrees without multiplying by $\\frac{\\pi}{180}$! |
| Sector area $A$ | $A = \\frac{1}{2}r^2\\theta = \\frac{1}{2}rs$ | Forgetting the $\\frac{1}{2}$! |
| **Minor segment area** | $A_{\\text{seg}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$ | Mixing degrees in $\\theta$ and radians in $\\sin\\theta$! |
| **Small-angle approximations** ($\\theta$ small, in **rad**) | $\\sin\\theta \\approx \\theta,\\; \\tan\\theta \\approx \\theta,\\; \\cos\\theta \\approx 1 - \\frac{\\theta^2}{2}$ | Using $\\cos\\theta \\approx 1 - \\theta$ (wrong! First term is quadratic $\\frac{\\theta^2}{2}$!). |

### Additional Exam-Grade Worked Example
**Problem:** A chord $AB$ of length $12\\,\\text{cm}$ sits in a circle of radius $10\\,\\text{cm}$. Find (a) the central angle $\\theta$ in radians, (b) the minor segment area, and (c) the perimeter of the minor segment.
1. Split chord in half to form a right triangle ($6$ opposite, $10$ hypotenuse):
   $$\\sin\\left(\\frac{\\theta}{2}\\right) = \\frac{6}{10} = 0.6 \\implies \\frac{\\theta}{2} = \\arcsin(0.6) = 0.6435\\,\\text{rad} \\implies \\mathbf{\\theta = 1.2870\\,\\text{rad}}$$
2. Minor segment area: $A = \\frac{1}{2}(10)^2(1.2870 - \\sin 1.2870) = 50(1.2870 - 0.9600) = \\mathbf{16.35\\,\\text{cm}^2}$.
   *(Check $\\sin 1.2870 = 2(0.6)(0.8) = 0.96$ exact!)*
3. Segment perimeter $= \\text{chord} + \\text{arc} = 12 + 10(1.2870) = \\mathbf{24.87\\,\\text{cm}}$.`,
  },

  'mth103-t11': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Vectors (Unit Vectors, Direction Cosines & Position Vectors)

### Exam Recognition Clues & Key Formulas
- **Displacement Vector $\\overrightarrow{AB}$:** **HEAD minus TAIL** $= \\vec{b} - \\vec{a}$ (NOT $\\vec{a} - \\vec{b}$!).
- **Unit Vector in direction of $\\vec{a}$:** $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$ (a vector of magnitude $k$ parallel to $\\vec{a}$ is $k\\hat{a}$; antiparallel is $-k\\hat{a}$!).
- **Direction Cosines:** $\\cos\\alpha = \\frac{a_x}{|\\vec{a}|},\\; \\cos\\beta = \\frac{a_y}{|\\vec{a}|},\\; \\cos\\gamma = \\frac{a_z}{|\\vec{a}|}$, always obeying **$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$**!
- **Collinearity Test (3 points $A, B, C$):** Show $\\overrightarrow{AB} = \\lambda\\overrightarrow{AC}$ for some scalar $\\lambda \\in \\mathbb{R}$.
- **Vector Equation of a Line** through $A(\\vec{a})$ parallel to $\\vec{d}$: $\\vec{r} = \\vec{a} + t\\vec{d}$.

### Additional Exam-Grade Worked Example
**Problem:** Given $\\vec{a} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}$, find (a) its unit vector $\\hat{a}$, (b) its direction cosines, and (c) a vector of length $21$ opposite to $\\vec{a}$.
1. $|\\vec{a}| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4+9+36} = \\sqrt{49} = 7$.
2. $\\hat{a} = \\mathbf{\\frac{2}{7}\\hat{i} - \\frac{3}{7}\\hat{j} + \\frac{6}{7}\\hat{k}}$.
3. Direction cosines: $\\cos\\alpha = \\frac{2}{7},\\; \\cos\\beta = -\\frac{3}{7},\\; \\cos\\gamma = \\frac{6}{7}$. *Check:* $\\frac{4+9+36}{49} = 1$. $\\checkmark$
4. Vector of length $21$ opposite to $\\vec{a}$: $-21\\hat{a} = -3(2\\hat{i}-3\\hat{j}+6\\hat{k}) = \\mathbf{-6\\hat{i} + 9\\hat{j} - 18\\hat{k}}$.`,
  },

  'mth103-t12': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Vector Addition & Subtraction (Resultants, Bearings & Relative Velocity)

### Exam Recognition Clues & Method Selector
| Question Trigger | Exact Law / Method | Critical Pitfall |
| :--- | :--- | :--- |
| Two vectors at arbitrary angle $\\theta$ (tail-to-tail) | **Cosine Rule (magnitude):** $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$ (NOTE: **$+$** sign for addition, **$-$** sign for subtraction!) | Using $-2AB\\cos\\theta$ for addition (that's the interior triangle angle $180^\\circ-\\theta$!). |
| 3 or more forces/displacements at different angles | **Component Method:** sum $R_x = \\sum F_i\\cos\\theta_i$ and $R_y = \\sum F_i\\sin\\theta_i$, then $R = \\sqrt{R_x^2+R_y^2}$ and $\\tan\\phi = R_y/R_x$ | Putting angle from **North (bearing)** into $\\cos\\theta$ for $x$ instead of converting to standard $+x$-axis angle! |
| **Relative velocity** ("velocity of $A$ relative to $B$") | $\\vec{v}_{A/B} = \\vec{v}_A - \\vec{v}_B$ | Subtracting in reverse order! Remember: *relative to $B$* means **subtract $B$**! |
| **Condition for equilibrium** of forces | $\\vec{R} = \\vec{0} \\implies \\sum F_x = 0$ AND $\\sum F_y = 0$ | Setting only magnitudes equal without checking directions! |

### Additional Exam-Grade Worked Example
**Problem:** A boat capable of $10\\,\\text{m/s}$ in still water heads straight North across a river flowing East at $6\\,\\text{m/s}$ of width $200\\,\\text{m}$. Find (a) resultant speed & direction, (b) crossing time, and (c) downstream drift.
1. $\\vec{v}_{\\text{res}} = 6\\hat{i} + 10\\hat{j}$. Speed $= \\sqrt{36+100} = \\sqrt{136} = \\mathbf{11.66\\,\\text{m/s}}$.
   Bearing from North: $\\tan\\theta = \\frac{6}{10} = 0.6 \\implies \\theta = 31.0^\\circ$ East of North (bearing $031^\\circ$).
2. Crossing time depends **ONLY** on perpendicular ($y$) component: $t = \\frac{200}{10} = \\mathbf{20\\,\\text{s}}$.
3. Downstream drift $= v_x \\cdot t = 6 \\times 20 = \\mathbf{120\\,\\text{m}}$.`,
  },

  'mth103-t13': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Vector Components, Dot Product & Cross Product Mastery

### Complete Comparison: Dot Product vs Cross Product
| Feature | Dot (Scalar) Product $\\vec{a}\\cdot\\vec{b}$ | Cross (Vector) Product $\\vec{a}\\times\\vec{b}$ |
| :--- | :--- | :--- |
| Output type | **Scalar** (number) | **Vector** $\\perp$ to BOTH $\\vec{a}$ and $\\vec{b}$ |
| Magnitude formula | $|\\vec{a}||\\vec{b}|\\cos\\theta$ | $|\\vec{a}||\\vec{b}|\\sin\\theta$ |
| Zero test | $\\vec{a}\\cdot\\vec{b} = 0 \\iff \\mathbf{\\text{PERPENDICULAR}}$ | $\\vec{a}\\times\\vec{b} = \\vec{0} \\iff \\mathbf{\\text{PARALLEL}}$ |
| Commutativity | Commutative ($\\vec{a}\\cdot\\vec{b} = \\vec{b}\\cdot\\vec{a}$) | **Anti-commutative** ($\\vec{a}\\times\\vec{b} = -\\vec{b}\\times\\vec{a}$) |
| Geometric meaning | **Projection** of $\\vec{a}$ onto $\\vec{b}$: $\\text{comp}_{\\vec{b}}\\vec{a} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ | **Area of parallelogram** $= |\\vec{a}\\times\\vec{b}|$; **Triangle area** $= \\frac{1}{2}|\\vec{a}\\times\\vec{b}|$ |
| Physics applications | Work $W = \\vec{F}\\cdot\\vec{d}$, Flux | Torque $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$, Magnetic force $q\\vec{v}\\times\\vec{B}$ |

### Additional Exam-Grade Worked Example
**Problem:** Find the area of the triangle with vertices $A(1, 0, 2)$, $B(2, 3, 1)$, and $C(0, 1, 4)$, and find a unit vector perpendicular to the plane $ABC$.
1. $\\overrightarrow{AB} = (1, 3, -1)$, $\\overrightarrow{AC} = (-1, 1, 2)$.
2. Cross product:
   $$\\overrightarrow{AB}\\times\\overrightarrow{AC} = \\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\1&3&-1\\\\-1&1&2\\end{vmatrix} = (6 - (-1))\\hat{i} - (2 - 1)\\hat{j} + (1 - (-3))\\hat{k} = \\mathbf{7\\hat{i} - \\hat{j} + 4\\hat{k}}$$
3. Magnitude $= \\sqrt{49 + 1 + 16} = \\sqrt{66}$.
4. Triangle area $= \\frac{1}{2}|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = \\mathbf{\\frac{\\sqrt{66}}{2}\\,\\text{sq. units}}$.
5. Unit normal vector: $\\mathbf{\\hat{n} = \\pm\\frac{7\\hat{i} - \\hat{j} + 4\\hat{k}}{\\sqrt{66}}}$. *(Always check $\\hat{n}\\cdot\\overrightarrow{AB} = (7-3-4)/\\sqrt{66} = 0$. $\\checkmark$)*`,
  },

  'mth103-t14': {
    addedMinutes: 35,
    masteryMarkdown: `

## Deep Mastery Guide: Limits & Continuity (All 6 Indeterminate-Killing Methods)

### Full Conceptual Breakdown: Always Plug In First!
Step 0 of **every** limit problem is **direct substitution**!
- If you get a finite number (e.g. $\\frac{5}{3}$ or $\\frac{0}{4} = 0$), **STOP — that IS the answer!**
- If you get $\\frac{\\text{nonzero}}{0}$, the limit **does not exist** (vertical asymptote: check left/right signs $\\pm\\infty$!).
- If you get $\\mathbf{\\frac{0}{0}}$ or $\\mathbf{\\frac{\\infty}{\\infty}}$, it is **indeterminate** — deploy the exact matching weapon below:

### Exam Recognition Clues & Weapon Selector
| Form of Limit | Exact Weapon to Deploy | Critical Pitfall |
| :--- | :--- | :--- |
| $\\frac{P(x)}{Q(x)} \\to \\frac{0}{0}$ (polynomials) | **Factor & cancel** $(x - a)$ (use Factor Theorem if cubic!) | Stopping after cancelling without re-substituting $x=a$! |
| Radicals $\\frac{\\sqrt{x+a}-b}{x-c} \\to \\frac{0}{0}$ | Multiply top & bottom by the **conjugate** $\\sqrt{x+a}+b$ | Expanding the *non-conjugate* factor (keep it factored so $(x-c)$ cancels cleanly!). |
| $x \\to \\pm\\infty$ of rational function | **Divide every term by the highest power of $x$ in the denominator** | Wrong shortcut: deg num $<$ deg den $\\implies 0$; equal deg $\\implies$ ratio of leading coeffs; deg num $>$ deg den $\\implies \\pm\\infty$! |
| Trig limit as $x \\to 0$ | Use **$\\lim_{u\\to 0}\\frac{\\sin u}{u} = 1$**, $\\lim_{u\\to 0}\\frac{\\tan u}{u} = 1$, **$\\lim_{u\\to 0}\\frac{1-\\cos u}{u^2} = \\frac{1}{2}$** | Applying $\\frac{\\sin x}{x} \\to 1$ as $x \\to \\infty$ (as $x\\to\\infty$, $\\frac{\\sin x}{x} \\to 0$ by Squeeze Theorem!). |
| **Piecewise** function at boundary $x=c$ | Compute **LHL** $\\lim_{x\\to c^-}f(x)$ AND **RHL** $\\lim_{x\\to c^+}f(x)$; limit exists iff **LHL $=$ RHL**! (Continuous iff **also $= f(c)$**!) | Checking only one side! |
| **L'Hôpital's Rule** (when allowed for $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$) | Differentiate numerator and denominator **SEPARATELY**: $\\lim \\frac{f'(x)}{g'(x)}$ | Applying the Quotient Rule instead of differentiating top & bottom separately, OR applying it when it isn't $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$! |

### Additional Exam-Grade Worked Examples
**Example A — Radical Conjugate Limit:**
Evaluate $\\lim_{x\\to 3} \\frac{\\sqrt{x+6} - 3}{x^2 - 9}$.
1. Direct sub gives $\\frac{3-3}{9-9} = \\frac{0}{0}$.
2. Multiply by conjugate $\\sqrt{x+6}+3$:
   $$\\lim_{x\\to 3} \\frac{(x+6) - 9}{(x-3)(x+3)(\\sqrt{x+6}+3)} = \\lim_{x\\to 3} \\frac{x-3}{(x-3)(x+3)(\\sqrt{x+6}+3)}$$
3. Cancel $(x-3)$ and plug $x=3$:
   $$= \\frac{1}{(6)(3+3)} = \\mathbf{\\frac{1}{36}}$$

**Example B — Trig Limit with $1 - \\cos kx$:**
Evaluate $\\lim_{x\\to 0} \\frac{1 - \\cos 4x}{x\\sin 2x}$.
- Rewrite $1 - \\cos 4x = 2\\sin^2(2x)$:
  $$\\lim_{x\\to 0} \\frac{2\\sin^2(2x)}{x\\sin 2x} = \\lim_{x\\to 0} \\frac{2\\sin(2x)}{x} = 4\\lim_{x\\to 0}\\frac{\\sin 2x}{2x} = 4(1) = \\mathbf{4}$$

**Example C — Continuity Parameter Question:**
Find $k$ so $f(x) = \\begin{cases} \\frac{x^2-4}{x-2}, & x \\ne 2 \\\\ kx - 2, & x = 2 \\end{cases}$ is continuous at $x = 2$.
- $\\lim_{x\\to 2} \\frac{(x-2)(x+2)}{x-2} = 4$. Need $f(2) = 4 \\implies 2k - 2 = 4 \\implies \\mathbf{k = 3}$.`,
  },

  'mth103-t15': {
    addedMinutes: 35,
    masteryMarkdown: `

## Deep Mastery Guide: Differentiation (All Rules, Implicit, Parametric & First Principles)

### Complete Derivative Rules Matrix
| Function Type | Rule / Derivative | Common Exam Trap |
| :--- | :--- | :--- |
| Product $u\\cdot v$ | $u'v + uv'$ | Writing $u'v'$ (FATAL error!) |
| Quotient $u/v$ | $\\dfrac{v u' - u v'}{v^2}$ | Reversing numerator order (sign error!) |
| Chain $f(g(x))$ | $f'(g(x))\\cdot g'(x)$ | Forgetting the **inner derivative** $g'(x)$ (e.g. $\\frac{d}{dx}\\sin(3x)=3\\cos(3x)$!) |
| $\\ln(f(x))$ | $\\dfrac{f'(x)}{f(x)}$ | Dropping $f'(x)$ in the numerator! |
| $a^x$ ($a>0$) | $a^x \\ln a$ | Writing $x a^{x-1}$ (that's power rule, not exponential!) |
| $x^x$ (variable base **AND** exponent!) | **Logarithmic differentiation:** $\\ln y = x\\ln x \\implies \\frac{1}{y}\\frac{dy}{dx} = 1 + \\ln x \\implies y' = x^x(1+\\ln x)$ | Using power rule OR exponential rule directly on $x^x$ — BOTH are wrong! |
| Implicit $F(x, y) = 0$ | Differentiate wrt $x$, attach **$\\frac{dy}{dx}$** to every $y$ term, group & isolate $\\frac{dy}{dx}$! | Forgetting product rule on $xy$ ($\\to y + x\\frac{dy}{dx}$)! |
| Parametric $x(t), y(t)$ | $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$; **2nd derivative:** $\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(dy/dx)}{dx/dt}$ | Computing $\\frac{d^2y/dt^2}{d^2x/dt^2}$ for the 2nd derivative — WRONG! |

### Additional Exam-Grade Worked Examples
**Example A — Implicit Differentiation:**
Find $\\frac{dy}{dx}$ for $x^3 + 3x^2y + y^3 = 8$.
1. Differentiate term by term:
   $$3x^2 + \\left(6xy + 3x^2\\frac{dy}{dx}\\right) + 3y^2\\frac{dy}{dx} = 0$$
2. Divide by $3$ and isolate $\\frac{dy}{dx}$:
   $$(x^2 + y^2)\\frac{dy}{dx} = -(x^2 + 2xy) \\implies \\mathbf{\\frac{dy}{dx} = -\\frac{x^2 + 2xy}{x^2 + y^2}}$$

**Example B — First Principles Proof of $\\frac{d}{dx}\\left(\\frac{1}{x}\\right) = -\\frac{1}{x^2}$:**
$$f'(x) = \\lim_{h\\to 0} \\frac{\\frac{1}{x+h} - \\frac{1}{x}}{h} = \\lim_{h\\to 0} \\frac{x - (x+h)}{hx(x+h)} = \\lim_{h\\to 0} \\frac{-1}{x(x+h)} = \\mathbf{-\\frac{1}{x^2}}$$

**Example C — Logarithmic Differentiation:**
Differentiate $y = (\\sin x)^x$.
- $\\ln y = x\\ln(\\sin x) \\implies \\frac{1}{y}\\frac{dy}{dx} = \\ln(\\sin x) + x\\cdot\\frac{\\cos x}{\\sin x} = \\ln(\\sin x) + x\\cot x$.
- Multiply by $y$: $\\mathbf{\\frac{dy}{dx} = (\\sin x)^x\\left[\\ln(\\sin x) + x\\cot x\\right]}$.`,
  },

  'mth103-t16': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Applications of Differentiation (Extrema, Optimisation, Related Rates & Kinematics)

### Exam Recognition Clues & Method Selector
| Question Trigger | Exact Step-by-Step Procedure | Critical Pitfall |
| :--- | :--- | :--- |
| "Classify stationary points" | Solve $f'(x) = 0$. Check $f''(x)$: **$<0$** $\\implies$ local **max**; **$>0$** $\\implies$ local **min**; **$=0$** $\\implies$ use **1st-derivative sign test** (could still be max/min OR inflection!) | Assuming $f''(x)=0$ **automatically** means point of inflection (counterexample: $f(x)=x^4$ has a minimum at $0$!). |
| "Optimise (maximise volume / minimise cost/surface area)" | 1. Write **objective** $Q$. 2. Use **constraint** to write $Q$ in **ONE variable**. 3. Solve $Q'(x)=0$. 4. **Verify** max/min with $Q''(x)$! | Leaving out the $Q''(x)$ verification loses 2 marks every exam! |
| **Related Rates** ("increasing at rate $\\frac{dr}{dt}$, find $\\frac{dV}{dt}$") | Write formula linking variables, differentiate **implicitly wrt $t$**, plug known numerical values **LAST**! | Plugging numbers in *before* differentiating (makes the derivative zero!). |
| **Small change / Linear approximation** | $\\delta y \\approx \\frac{dy}{dx}\\delta x$; percentage error $\\approx \\frac{\\delta y}{y}\\times 100\\%$ | Mixing up absolute change ($\\delta y$) and percentage change! |

### Additional Exam-Grade Worked Example
**Problem (Optimisation — Open-Top Box):** A closed cylindrical metal can must hold a fixed volume $V = 250\\pi\\,\\text{cm}^3$. Find the radius $r$ and height $h$ that **minimise** the total surface area $A$.
1. Constraint: $\\pi r^2 h = 250\\pi \\implies h = \\frac{250}{r^2}$.
2. Objective: $A(r) = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + \\frac{500\\pi}{r}$.
3. Set $A'(r) = 0$: $4\\pi r - \\frac{500\\pi}{r^2} = 0 \\implies r^3 = 125 \\implies \\mathbf{r = 5\\,\\text{cm}}$.
4. Height: $h = \\frac{250}{25} = \\mathbf{10\\,\\text{cm}}$ *(classic rule: for minimum area of a closed cylinder, **$h = 2r$**!)*.
5. Verify minimum: $A''(r) = 4\\pi + \\frac{1000\\pi}{r^3} > 0$ at $r = 5$ $\\implies$ **confirmed minimum**! $\\checkmark$`,
  },

  'mth103-t17': {
    addedMinutes: 35,
    masteryMarkdown: `

## Deep Mastery Guide: Basic Integration (Substitution, Parts, Trig & Definite Areas)

### Complete Integration Decision Tree (Which Method?)
| Integrand Looks Like... | Exact Technique | Common Trap |
| :--- | :--- | :--- |
| $\\int (ax+b)^n\\,dx$ ($n\\ne -1$) | $\\dfrac{(ax+b)^{n+1}}{a(n+1)} + C$ | Forgetting to divide by the inner derivative **$a$**! |
| $\\int \\dfrac{f'(x)}{f(x)}\\,dx$ | $\\ln|f(x)| + C$ | Forgetting absolute value bars or the constant $C$! |
| $\\int g(f(x))\\cdot f'(x)\\,dx$ | **$u$-Substitution:** let $u = f(x)$, $du = f'(x)\\,dx$ (change limits too for definite integrals!) | Changing variable to $u$ while keeping the old **$x$-limits**! |
| $\\int x e^x,\\; x\\sin x,\\; \\ln x,\\; x\\ln x$ | **Integration by Parts:** $\\int u\\,dv = uv - \\int v\\,du$ (pick $u$ using **LIATE**: **L**og, **I**nverse trig, **A**lgebraic, **T**rig, **E**xponential!) | Picking $u = e^x$ instead of $u = x$ (makes the integral harder!). |
| $\\int \\frac{P(x)}{(x-a)(x-b)}\\,dx$ | **Partial Fractions** (divide first if improper!), then integrate into $\\ln$ terms | Skipping polynomial long division when $\\deg P \\ge \\deg Q$! |
| **Area between two curves** $y=f(x)$ & $y=g(x)$ | First find **intersection points** $a, b$, then integrate $\\int_a^b |f(x) - g(x)|\\,dx$ (TOP minus BOTTOM!) | Integrating across an $x$-axis crossing without splitting into positive & negative parts! |

### Additional Exam-Grade Worked Examples
**Example A — Integration by Parts:**
Evaluate $\\int x^2 \\ln x\\,dx$.
- By **LIATE**, choose $u = \\ln x \\implies du = \\frac{1}{x}\\,dx$; $dv = x^2\\,dx \\implies v = \\frac{x^3}{3}$.
- Apply formula:
  $$\\int x^2\\ln x\\,dx = \\frac{x^3}{3}\\ln x - \\int \\frac{x^3}{3}\\cdot\\frac{1}{x}\\,dx = \\frac{x^3}{3}\\ln x - \\frac{1}{3}\\int x^2\\,dx = \\mathbf{\\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C}$$

**Example B — Definite $u$-Substitution (with Limit Change!):**
Evaluate $\\int_0^1 x\\sqrt{x^2 + 3}\\,dx$.
- Let $u = x^2 + 3 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}du$.
- New limits: $x=0 \\implies u=3$; $x=1 \\implies u=4$.
- Integrate:
  $$\\frac{1}{2}\\int_3^4 u^{1/2}\\,du = \\frac{1}{2}\\cdot\\frac{2}{3}\\left[u^{3/2}\\right]_3^4 = \\frac{1}{3}(4^{3/2} - 3^{3/2}) = \\mathbf{\\frac{8 - 3\\sqrt{3}}{3}}$$`,
  },
};
