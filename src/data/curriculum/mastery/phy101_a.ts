import type { TopicMasterySupplement } from './types';

export const PHY101_MASTERY_A: Record<string, TopicMasterySupplement> = {
  'phy101-t01': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Introduction to Physics (Errors, Uncertainties & Significant Figures)

### Exam Recognition Clues & Propagation Rules Table
| Operation | Uncertainty Rule | Example |
| :--- | :--- | :--- |
| Addition / Subtraction ($Z = A \\pm B$) | **Add ABSOLUTE uncertainties:** $\\Delta Z = \\Delta A + \\Delta B$ | Never subtract uncertainties even for $A - B$! |
| Multiplication / Division ($Z = A\\cdot B$ or $A/B$) | **Add FRACTIONAL/PERCENTAGE uncertainties:** $\\frac{\\Delta Z}{Z} = \\frac{\\Delta A}{A} + \\frac{\\Delta B}{B}$ | Speed $= d/t$: $\\%v = \\%d + \\%t$ |
| Power law ($Z = k\\,A^n B^m$) | **Multiply by absolute exponent:** $\\frac{\\Delta Z}{Z} = |n|\\frac{\\Delta A}{A} + |m|\\frac{\\Delta B}{B}$ | Area of sphere $4\\pi r^2 \\implies \\%A = 2\\%r$ |

### Additional Exam-Grade Worked Example
**Problem:** In determining $g$ from a simple pendulum $T = 2\\pi\\sqrt{L/g}$, $L = (100.0 \\pm 0.5)\\,\\text{cm}$ and $T = (2.00 \\pm 0.02)\\,\\text{s}$. Find the percentage uncertainty in $g$.
1. Rearrange: $g = \\frac{4\\pi^2 L}{T^2} \\implies \\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T}$.
2. Compute: $\\frac{0.5}{100.0}\\times 100\\% + 2\\left(\\frac{0.02}{2.00}\\times 100\\%\\right) = 0.5\\% + 2(1.0\\%) = \\mathbf{2.5\\%}$.
*(Exam Clue: The squared variable $T$ dominates the error — reducing $\\Delta T$ by timing 20 oscillations cuts error drastically!)*`,
  },

  'phy101-t02': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Physical Quantities & SI Units (Vernier, Micrometer & Prefix Mastery)

### Instrument Reading Clues (Practical & CBT Exam Favorites!)
- **Vernier Caliper (least count $= 0.01\\,\\text{cm} = 0.1\\,\\text{mm}$):** Reading $= \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - \\text{Zero Error}$.
- **Micrometer Screw Gauge (least count $= 0.01\\,\\text{mm}$):** Reading $= \\text{Sleeve} + (\\text{Thimble} \\times 0.01\\,\\text{mm}) - \\text{Zero Error}$.
- **Zero Error Sign Trap:** Positive zero error (pointer/zero slightly *right* / *below*) $\\implies$ **SUBTRACT** it; Negative zero error $\\implies$ **ADD** its magnitude!
- **SI Conversion Traps:**
  - $1\\,\\text{g/cm}^3 = \\mathbf{1000\\,\\text{kg/m}^3}$ (multiply by $10^3$!)
  - $1\\,\\text{km/h} = \\frac{1}{3.6}\\,\\text{m/s} = \\frac{5}{18}\\,\\text{m/s}$
  - $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$; $1\\,\\text{cm}^3 = 10^{-6}\\,\\text{m}^3$.

### Additional Worked Example
A micrometer has main sleeve reading $4.5\\,\\text{mm}$, thimble reading $28$, and negative zero error $-0.03\\,\\text{mm}$. Find the true diameter.
- Raw reading $= 4.5 + 28(0.01) = 4.78\\,\\text{mm}$.
- True reading $= 4.78 - (-0.03) = \\mathbf{4.81\\,\\text{mm}}$.`,
  },

  'phy101-t03': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Dimensions & Dimensional Analysis (Derivations & Hidden Limits)

### High-Yield Derived Dimensions Table (Memorize Fast!)
| Quantity | Formula | Dimension $[M^a L^b T^c]$ |
| :--- | :--- | :--- |
| Force ($F$) | $ma$ | $MLT^{-2}$ |
| Energy / Work / Torque | $Fd$ | $ML^2T^{-2}$ |
| Power ($P$) | $W/t$ | $ML^2T^{-3}$ |
| Pressure / Stress / Modulus | $F/A$ | $ML^{-1}T^{-2}$ |
| Gravitational Constant ($G$) | $Fr^2/(m_1m_2)$ | $M^{-1}L^3T^{-2}$ |
| Dynamic Viscosity ($\\eta$) | $F/(A\\,dv/dy)$ | $ML^{-1}T^{-1}$ |
| Surface Tension ($\\gamma$) | $F/L$ | $MT^{-2}$ |
| Planck's Constant ($h$) | $E/f$ | $ML^2T^{-1}$ |

### Exam Recognition Clues & Limitations
- **Clue — Exponential/Trig Arguments:** Anything inside $\\sin(\\cdot),\\; e^{(\\cdot)},\\; \\ln(\\cdot)$ is strictly **DIMENSIONLESS** ($M^0L^0T^0$)!
- **4 Limitations Examiners Always Ask:** Cannot find (1) dimensionless numerical constants ($2\\pi, \\frac{1}{2}$), (2) equations with sums/differences of terms ($s = ut+\\frac{1}{2}at^2$ only checks homogeneity), (3) formulas involving $>3$ variables for $M,L,T$, or (4) trig/log/exponential forms.
- **Worked Example (Deriving Stokes' Law):** Drag force $F \\propto \\eta^a r^b v^c$.
  $$MLT^{-2} = (ML^{-1}T^{-1})^a (L)^b (LT^{-1})^c = M^a L^{-a+b+c} T^{-a-c}$$
  Equate exponents: $a = 1$; $-a-c = -2 \\implies c = 1$; $-1+b+1 = 1 \\implies b = 1$. Hence **$F = k\\eta r v$** (exact constant $k = 6\\pi$).`,
  },

  'phy101-t04': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Scalars & Vectors (Physics Context & Exam Clues)

### Essential Physics Distinction Table
| Scalar (magnitude only) | Vector (magnitude + direction) | Common Exam Trap |
| :--- | :--- | :--- |
| Distance ($d \\ge 0$) | Displacement ($\\vec{s}$, can be $0$ or $-$) | Full circle lap: distance $=2\\pi r$, displacement $= \\mathbf{0}$! |
| Speed ($v$) | Velocity ($\\vec{v}$) | Constant speed in a circle $\\implies$ **accelerating** (direction changes!) |
| Mass ($m$) | Weight ($\\vec{W} = m\\vec{g}$) | Mass constant on Moon; weight drops to $1/6$! |
| Work / Energy ($W = \\vec{F}\\cdot\\vec{d}$) | Torque ($\\vec{\\tau} = \\vec{r}\\times\\vec{F}$) | Same unit ($\\text{N}\\cdot\\text{m}$), yet Work is **scalar** and Torque is **vector**! |
| Electric current ($I$) | Electric field ($\\vec{E}$) | Current obeys KCL (scalar sum), **NOT** vector addition! |`,
  },

  'phy101-t05': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Vector Addition & Resolution (Inclined Planes & Lami's Theorem)

### Exam Recognition Clues
- **Inclined Plane Resolution Trick:** ALWAYS tilt your axes **parallel** ($x$) and **perpendicular** ($y$) to the slope! For a block of weight $mg$ on angle $\\theta$ to horizontal:
  - Parallel **down slope:** **$mg\\sin\\theta$** (*"sine slides!"*)
  - Perpendicular **into slope:** **$mg\\cos\\theta$**
- **Lami's Theorem (3 concurrent forces in equilibrium):**
  $$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$$
  where $\\alpha, \\beta, \\gamma$ are the angles **opposite** $F_1, F_2, F_3$ respectively!
- **Worked Example:** A $100\\,\\text{N}$ lamp hangs symmetrically from two ropes each making $30^\\circ$ with the ceiling. Find tension $T$.
  - Vertical equilibrium: $2T\\sin 30^\\circ = 100 \\implies 2T(0.5) = 100 \\implies \\mathbf{T = 100\\,\\text{N}}$. *(Notice horizontal parts $T\\cos 30^\\circ$ cancel!)*`,
  },

  'phy101-t06': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Motion in One Dimension (Graphs, Multi-Stage & Calculus Kinematics)

### Exam Recognition Clues & Method Selector
| Question Clue | Exact Formula / Strategy | Critical Pitfall |
| :--- | :--- | :--- |
| "Constant acceleration" (explicitly or free fall) | Pick the SUVAT equation **missing the variable not mentioned**: $v=u+at$ (no $s$), $s=ut+\\frac{1}{2}at^2$ (no $v$), $v^2=u^2+2as$ (no $t$), $s=\\frac{u+v}{2}t$ (no $a$) | Using SUVAT when acceleration $a(t)$ is a function of time! |
| "$a(t)$ or $v(t)$ given as a function of $t$" | **Differentiate** going down ($x \\to v \\to a$); **integrate** going up ($a \\to v \\to x$)! | Forgetting the integration constant $+C$ (use initial $v_0, x_0$!). |
| "Distance travelled in the **$n$-th second**" | $s_n = u + \\frac{a}{2}(2n - 1)$ (i.e. $s(n) - s(n-1)$) | Plugging $t=n$ into $ut+\\frac{1}{2}at^2$ (gives total distance in *first* $n$ seconds!). |
| **Velocity–Time ($v$–$t$) graph** | **Slope $= a$**; **signed area $= \\text{displacement}$**; **total $|\\text{area}| = \\text{distance}$** | Adding negative area below $t$-axis for distance instead of taking its absolute value! |
| "Two bodies **meet** / overtake" | Set **$x_1(t) = x_2(t)$** using a common origin & clock! | Forgetting a head-start delay ($t - t_0$)! |

### Additional Exam-Grade Worked Example
**Problem:** A stone is dropped from rest from a bridge. Another stone is thrown vertically **downward** $1.0\\,\\text{s}$ later at $15\\,\\text{m/s}$. Take $g = 10\\,\\text{m/s}^2$. When and how far below the bridge do they meet?
1. Let $t$ be time after stone 1 is dropped (so stone 2 has fallen for $t - 1$).
2. Set downward distances equal:
   $$\\frac{1}{2}(10)t^2 = 15(t-1) + \\frac{1}{2}(10)(t-1)^2$$
   $$5t^2 = 15t - 15 + 5(t^2 - 2t + 1) = 5t^2 + 5t - 10$$
3. $5t^2$ cancels! $5t = 10 \\implies \\mathbf{t = 2.0\\,\\text{s}}$ after stone 1 is dropped.
4. Depth below bridge: $y = 5(2.0)^2 = \\mathbf{20.0\\,\\text{m}}$. *Check stone 2 ($1.0\\,\\text{s}$):* $15(1) + 5(1)^2 = 20.0\\,\\text{m}$. $\\checkmark$`,
  },

  'phy101-t07': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Motion in Two Dimensions (Parametric Vectors & River/Wind Crossing)

### Exam Recognition Clues
- **Independent Axes Principle:** $x$ and $y$ motions share **ONLY time $t$**! Write $\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}$, then $\\vec{v}(t) = \\dot{x}\\hat{i} + \\dot{y}\\hat{j}$ and $\\vec{a}(t) = \\ddot{x}\\hat{i} + \\ddot{y}\\hat{j}$.
- **Minimum Crossing Time vs Shortest Path (River):**
  - **Shortest time:** Point boat **straight across** ($\\theta=90^\\circ$ to bank) $\\implies t_{\\min} = \\frac{W}{v_{\\text{boat}}}$.
  - **Shortest path (zero drift):** Point **upstream** at $\\sin\\phi = \\frac{v_{\\text{river}}}{v_{\\text{boat}}}$ (requires $v_{\\text{boat}} > v_{\\text{river}}$!).
- **Worked Example:** A particle has $\\vec{r}(t) = (3t^2 - 2t)\\hat{i} + (4t^3)\\hat{j}$ (m). Find speed and acceleration magnitude at $t = 1\\,\\text{s}$.
  - $\\vec{v}(t) = (6t - 2)\\hat{i} + 12t^2\\hat{j} \\implies \\vec{v}(1) = 4\\hat{i} + 12\\hat{j} \\implies |\\vec{v}| = \\sqrt{16+144} = \\mathbf{12.65\\,\\text{m/s}}$.
  - $\\vec{a}(t) = 6\\hat{i} + 24t\\hat{j} \\implies \\vec{a}(1) = 6\\hat{i} + 24\\hat{j} \\implies |\\vec{a}| = \\sqrt{36+576} = \\mathbf{24.74\\,\\text{m/s}^2}$.`,
  },

  'phy101-t08': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Projectile Motion (Elevated Launch, Trajectory & Max Range)

### Complete Projectile Formula Sheet (Same-Level Launch, neglect air drag)
- **Horizontal:** $a_x = 0,\\; v_x = u\\cos\\theta = \\text{const},\\; x = (u\\cos\\theta)t$
- **Vertical:** $a_y = -g,\\; v_y = u\\sin\\theta - gt,\\; y = (u\\sin\\theta)t - \\frac{1}{2}gt^2$
- **Time of flight:** $T = \\frac{2u\\sin\\theta}{g}$ | **Max height:** $H = \\frac{u^2\\sin^2\\theta}{2g}$ | **Range:** $R = \\frac{u^2\\sin 2\\theta}{g}$
- **Key Ratio Shortcut:** $\\mathbf{\\frac{H}{R} = \\frac{1}{4}\\tan\\theta}$ (when $H = R$, $\\tan\\theta = 4 \\implies \\theta \\approx 76^\\circ$!)
- **Equation of Trajectory:** $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$
- **Complementary Angles Clue:** $\\theta$ and $(90^\\circ - \\theta)$ give the **EXACT SAME horizontal range $R$**!

### Additional Exam-Grade Worked Example (Launch From a Cliff!)
**Problem:** A ball is thrown from a $45\\,\\text{m}$ high cliff at $25\\,\\text{m/s}$ at $37^\\circ$ above horizontal ($\\sin 37^\\circ=0.6,\\; \\cos 37^\\circ=0.8,\\; g=10\\,\\text{m/s}^2$). Find (a) time to hit ground, (b) horizontal range, (c) impact speed.
1. $u_x = 25(0.8) = 20\\,\\text{m/s}$; $u_y = 25(0.6) = 15\\,\\text{m/s}$.
2. Set $y = -45$ (ground is $45\\,\\text{m}$ **below** launch!):
   $$-45 = 15t - 5t^2 \\implies 5t^2 - 15t - 45 = 0 \\implies t^2 - 3t - 9 = 0$$
   $$t = \\frac{3 + \\sqrt{9 + 36}}{2} = \\frac{3 + 6.708}{2} = \\mathbf{4.85\\,\\text{s}}$$ *(reject negative root!)*
3. Range: $x = u_x t = 20(4.854) = \\mathbf{97.1\\,\\text{m}}$.
4. Impact speed (energy check is instant!): $v = \\sqrt{u^2 + 2gh} = \\sqrt{625 + 900} = \\sqrt{1525} = \\mathbf{39.1\\,\\text{m/s}}$. *(Trap: NEVER use $T = \\frac{2u\\sin\\theta}{g}$ for cliff launches!)*`,
  },

  'phy101-t09': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Newton's Laws of Motion (Elevators, Atwood Machines & Connected Bodies)

### Exam Recognition Clues & Instant Shortcuts
- **Apparent Weight in an Elevator (scale reads Normal Force $N$):**
  - Accelerating **UP** (or slowing down moving down): $N = m(g + a)$ (feels *heavier*!)
  - Accelerating **DOWN** (or slowing down moving up): $N = m(g - a)$ (feels *lighter*!)
  - Constant velocity: $N = mg$ | Free fall ($a = g$): **$N = 0$** (weightlessness!).
- **Connected Blocks / Pulley (System Method):**
  - Treat ALL connected blocks as **one system** first: $a = \\frac{F_{\\text{net, driving}}}{\\sum m}$!
  - Then draw an FBD of **ONE isolated block** to solve for internal tension $T$ or contact force!
- **Action–Reaction Trap (Newton's 3rd Law):** Action and reaction **ALWAYS** act on **two DIFFERENT bodies** — that is why they NEVER cancel each other out! ($N$ and $mg$ on a book act on the *same* book, so they are **NOT** an action–reaction pair!)

### Additional Exam-Grade Worked Example (Atwood Machine with Friction!)
A $6\\,\\text{kg}$ block on a rough horizontal table ($\\mu_k = 0.25$) is tied over a smooth light pulley to a hanging $4\\,\\text{kg}$ mass ($g = 10\\,\\text{m/s}^2$). Find acceleration $a$ and string tension $T$.
1. Friction on table block: $f_k = \\mu_k m_1 g = 0.25(6)(10) = 15\\,\\text{N}$.
2. Driving weight: $m_2 g = 4(10) = 40\\,\\text{N}$.
3. System acceleration: $a = \\frac{40 - 15}{6 + 4} = \\frac{25}{10} = \\mathbf{2.5\\,\\text{m/s}^2}$.
4. Isolate the $4\\,\\text{kg}$ block: $40 - T = 4(2.5) \\implies \\mathbf{T = 30\\,\\text{N}}$.
   *Check on $6\\,\\text{kg}$ block:* $T - f_k = 30 - 15 = 15 = 6(2.5)$. $\\checkmark$`,
  },

  'phy101-t10': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Forces & Equilibrium (Translational, Rotational & Ladder Problems)

### Two Mandatory Equilibrium Conditions
1. **Translational:** $\\sum F_x = 0$ and $\\sum F_y = 0$.
2. **Rotational:** $\\sum \\tau = 0$ about **ANY** chosen pivot! *(Exam Pro-Tip: **Put the pivot right where the most unknown forces act** so their lever arm is $0$ and they vanish from the equation!)*

### Additional Exam-Grade Worked Example (Classic Ladder Against Smooth Wall!)
A uniform $10\\,\\text{m}$ ladder of weight $200\\,\\text{N}$ leans at $60^\\circ$ to a rough horizontal floor against a **smooth** vertical wall. Find the wall normal force $R_w$, floor normal $N$, and minimum static friction coefficient $\\mu_s$ to stop slipping.
1. Vertical equilibrium: $N = W = \\mathbf{200\\,\\text{N}}$.
2. Horizontal equilibrium: $f = R_w$.
3. Take moments about the **base of the ladder** (eliminates $N$ and $f$!):
   $$R_w (10\\sin 60^\\circ) = 200 (5\\cos 60^\\circ) \\implies R_w = \\frac{100\\cos 60^\\circ}{\\sin 60^\\circ} = \\frac{100}{\\sqrt{3}} = \\mathbf{57.7\\,\\text{N}}$$
4. Minimum friction coeff: $f = R_w \\le \\mu_s N \\implies \\mu_s \\ge \\frac{57.7}{200} = \\mathbf{0.289}$ (exact: $\\frac{1}{2\\tan 60^\\circ} = \\frac{1}{2\\sqrt{3}}$).`,
  },

  'phy101-t11': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Friction (Static vs Kinetic, Angle of Repose & Pulling vs Pushing)

### Critical Exam Traps & Conceptual Clues
1. **Static Friction Trap:** $f_s \\le \\mu_s N$ (**INEQUALITY!**). If you push with $10\\,\\text{N}$ and $f_{s,\\max} = 25\\,\\text{N}$, the friction force is **$10\\,\\text{N}$**, NOT $25\\,\\text{N}$!
2. **Pulling at Angle $\\theta$ Above Horizontal vs Pushing Down:**
   - **Pulling UP:** $N = mg - F\\sin\\theta$ (**smaller $N \\implies$ less friction** — easier to move!).
   - **Pushing DOWN:** $N = mg + F\\sin\\theta$ (**larger $N \\implies$ more friction** — harder to move!).
3. **Angle of Repose (limiting angle on incline):** Block just begins to slide when $\\mathbf{\\mu_s = \\tan\\theta_c}$.
4. **Optimum Angle to Pull With Minimum Force:** $\\tan\\theta = \\mu_s$ gives $F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}}$.

### Additional Worked Example
A $5\\,\\text{kg}$ block on a rough horizontal floor ($\\mu_s = 0.4, \\mu_k = 0.3, g = 10\\,\\text{m/s}^2$) is pulled horizontally with force $F$. Find friction and acceleration for (a) $F = 15\\,\\text{N}$, (b) $F = 25\\,\\text{N}$.
- $N = 50\\,\\text{N}$; $f_{s,\\max} = 0.4(50) = 20\\,\\text{N}$; $f_k = 0.3(50) = 15\\,\\text{N}$.
- **(a) $F = 15\\,\\text{N} < 20\\,\\text{N}$:** block **stays at rest**! $f_s = \\mathbf{15\\,\\text{N}},\\; a = \\mathbf{0}$.
- **(b) $F = 25\\,\\text{N} > 20\\,\\text{N}$:** block **slides**! Switch to $f_k = \\mathbf{15\\,\\text{N}} \\implies a = \\frac{25 - 15}{5} = \\mathbf{2.0\\,\\text{m/s}^2}$.`,
  },
};
