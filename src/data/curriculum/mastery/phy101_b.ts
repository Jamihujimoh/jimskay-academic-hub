import type { TopicMasterySupplement } from './types';

export const PHY101_MASTERY_B: Record<string, TopicMasterySupplement> = {
  'phy101-t12': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Circular Motion (Vertical Circles, Banked Curves & Conical Pendulum)

### Complete Scenario Table (Exam Favorites!)
| Scenario | Centripetal Force Provider | Key Exam Formula |
| :--- | :--- | :--- |
| Flat road turn | Static friction $f_s$ | $v_{\\max} = \\sqrt{\\mu_s g r}$ |
| Smooth **banked** curve (angle $\\theta$) | Horizontal component of $N$ | $\\tan\\theta = \\dfrac{v^2}{rg}$ |
| **Conical pendulum** (angle $\\theta$ to vertical) | $T\\sin\\theta$ ($T\\cos\\theta = mg$) | $\\tan\\theta = \\dfrac{v^2}{rg},\\; T_{\\text{period}} = 2\\pi\\sqrt{\\dfrac{L\\cos\\theta}{g}}$ |
| Vertical circle — **top** (minimum speed to stay taut!) | $T + mg = \\frac{mv^2}{r}$ (set $T=0$) | $v_{\\text{top,min}} = \\sqrt{gr}$ |
| Vertical circle — **bottom** (corresponding speed via energy!) | $T - mg = \\frac{mv^2}{r}$ | $v_{\\text{bot,min}} = \\sqrt{5gr}$ ($T_{\\text{bot}} = 6mg$!) |

### Additional Exam-Grade Worked Example
A $2\\,\\text{kg}$ stone on a $1.0\\,\\text{m}$ string swings in a vertical circle just fast enough to keep the string taut at the top ($g = 10\\,\\text{m/s}^2$). Find tension at (a) the top, (b) horizontal, (c) the bottom.
- **(a) Top:** $T = 0$, $v_{\\text{top}} = \\sqrt{gr} = \\sqrt{10}\\,\\text{m/s}$.
- **(b) Horizontal (drops by $r = 1\\,\\text{m}$):** $v^2 = 10 + 2(10)(1) = 30 \\implies T = \\frac{mv^2}{r} = 2(30)/1 = \\mathbf{60\\,\\text{N}}$.
- **(c) Bottom (drops by $2r = 2\\,\\text{m}$):** $v^2 = 10 + 40 = 50 \\implies T = \\frac{mv^2}{r} + mg = 100 + 20 = \\mathbf{120\\,\\text{N}}$ ($=6mg$! $\\checkmark$).`,
  },

  'phy101-t13': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Work, Energy & Power (Variable Forces & Efficiency)

### Exam Recognition Clues
- **Variable force $F(x)$:** Work $= \\int_{x_1}^{x_2} F(x)\\,dx =$ **area under the $F$–$x$ graph**! (Spring: $W = \\frac{1}{2}kx^2$.)
- **Work–Energy Theorem:** $W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$ — **works EVEN with friction**!
- **Instantaneous Power:** $P = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta$. At **terminal/max speed** of a car up a hill, $a = 0 \\implies F_{\\text{engine}} = F_{\\text{drag}} + mg\\sin\\theta$, so $P = (F_{\\text{drag}} + mg\\sin\\theta)v_{\\max}$!
- **Worked Example:** A $1200\\,\\text{kg}$ car drives at constant $20\\,\\text{m/s}$ up a slope of $\\sin\\theta = \\frac{1}{10}$ against $400\\,\\text{N}$ resistance ($g=10\\,\\text{m/s}^2$). Find engine power.
  - $F = 400 + 1200(10)(0.1) = 400 + 1200 = 1600\\,\\text{N}$.
  - $P = Fv = 1600 \\times 20 = 32{,}000\\,\\text{W} = \\mathbf{32\\,\\text{kW}}$.`,
  },

  'phy101-t14': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Conservation of Energy (Springs, Friction & Loop-the-Loop)

### Universal Energy Accounting Equation
$$K_i + U_i + W_{\\text{non-conservative}} = K_f + U_f$$
*(For friction, $W_{\\text{nc}} = -f_k d$ is **ALWAYS negative** because friction removes mechanical energy into thermal heat!)*

### Additional Exam-Grade Worked Example (Block + Incline + Spring!)
A $2\\,\\text{kg}$ block starts from rest and slides $3.0\\,\\text{m}$ down a rough $30^\\circ$ ramp ($\\mu_k = 0.2$) into a spring of constant $k = 800\\,\\text{N/m}$ ($g = 10\\,\\text{m/s}^2$). Find max compression $x$ (assume negligible extra drop during compression).
1. Vertical drop: $h = 3.0\\sin 30^\\circ = 1.5\\,\\text{m}$.
2. Friction force: $f_k = 0.2(2)(10)\\cos 30^\\circ = 4(0.866) = 3.464\\,\\text{N}$.
3. Work lost to friction: $f_k d = 3.464 \\times 3.0 = 10.39\\,\\text{J}$.
4. Energy balance: $mgh - f_k d = \\frac{1}{2}kx^2 \\implies 30 - 10.39 = 400x^2 \\implies x^2 = 0.0490 \\implies \\mathbf{x = 0.221\\,\\text{m}}$.`,
  },

  'phy101-t15': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Linear Momentum & Impulse (Force-Time Graphs & Recoil)

### Exam Recognition Clues & Traps
- **Vector Sign Trap:** Momentum $\\vec{p} = m\\vec{v}$ is a **VECTOR**! A ball of mass $m$ hitting a wall at $+u$ and rebounding at $-v$ has $\\Delta p = -mv - mu = -m(u+v)$ (**ADD** the speeds, don't subtract!).
- **Impulse = Area under $F$–$t$ graph:** $J = \\int F\\,dt = F_{\\text{avg}}\\Delta t = \\Delta p$.
- **Rocket / Variable-Mass Thrust:** $F_{\\text{thrust}} = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|$.
- **Additional Worked Example:** A $0.2\\,\\text{kg}$ ball moves at $20\\,\\text{m/s}$ East, is struck by a bat for $0.01\\,\\text{s}$, and rebounds at $30\\,\\text{m/s}$ West. Find average force.
  - Take East as $+$: $u = +20,\\; v = -30$.
  - $J = m(v - u) = 0.2(-30 - 20) = -10\\,\\text{N}\\cdot\\text{s}$.
  - $F_{\\text{avg}} = \\frac{-10}{0.01} = \\mathbf{-1000\\,\\text{N}}$ ($1000\\,\\text{N}$ **West**!).`,
  },

  'phy101-t16': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Collisions (Elastic, Inelastic, Coefficient of Restitution & Ballistic Pendulum)

### Complete Collision Summary Table
| Collision Type | $e$ (Restitution) | Momentum Conserved? | Kinetic Energy Conserved? |
| :--- | :---: | :---: | :---: |
| Perfectly Elastic | $e = 1$ | **YES** | **YES** ($u_1 - u_2 = v_2 - v_1$) |
| Partially Inelastic | $0 < e < 1$ | **YES** | NO (some heat/sound) |
| Perfectly Inelastic (stick together) | $e = 0$ | **YES** | NO (max KE lost!) |

### Ballistic Pendulum Clue (2-Stage Trap!)
- **Stage 1 (bullet embeds in block):** Use **Momentum Conservation ONLY** ($m u = (m+M)V$) — KE is **NOT** conserved!
- **Stage 2 (block + bullet swings up height $h$):** Use **Energy Conservation** ($\\frac{1}{2}(m+M)V^2 = (m+M)gh \\implies V = \\sqrt{2gh}$)!
- Combine: $u = \\frac{m+M}{m}\\sqrt{2gh}$!

### Additional Exam-Grade Worked Example (Coefficient of Restitution)
A ball dropped from height $H = 4.0\\,\\text{m}$ onto a floor bounces back to $h = 2.25\\,\\text{m}$. Find $e$ and the fraction of KE lost.
- $e = \\frac{v_{\\text{rebound}}}{v_{\\text{impact}}} = \\frac{\\sqrt{2gh}}{\\sqrt{2gH}} = \\sqrt{\\frac{h}{H}} = \\sqrt{\\frac{2.25}{4.0}} = \\frac{1.5}{2.0} = \\mathbf{0.75}$.
- Fraction of KE lost $= 1 - e^2 = 1 - 0.5625 = \\mathbf{43.75\\%}$.`,
  },

  'phy101-t17': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Centre of Mass (Cut-Out Shapes & Continuous Rods)

### Exam Recognition Clues & Negative-Mass Trick!
- **Cut-Out / Cavity Problems:** Treat the hole as a **negative mass** $-m_{\\text{hole}}$!
  $$x_{\\text{cm}} = \\frac{A_1 x_1 - A_2 x_2}{A_1 - A_2}$$
  *(Same works for uniform 2D plates using area $A$ instead of mass $m$!)*
- **Non-Uniform Rod of density $\\lambda(x)$:** $x_{\\text{cm}} = \\frac{\\int_0^L x\\,\\lambda(x)\\,dx}{\\int_0^L \\lambda(x)\\,dx}$.
- **Additional Worked Example:** A circular disc of radius $R$ has a circular hole of radius $R/2$ punched out tangent to its edge (hole centre at $+R/2$). Find the new centre of mass.
  - Full disc: $A_1 = \\pi R^2$ at $x_1 = 0$. Hole: $A_2 = \\pi(R/2)^2 = \\frac{\\pi R^2}{4}$ at $x_2 = +R/2$.
  - $x_{\\text{cm}} = \\frac{0 - (\\frac{\\pi R^2}{4})(\\frac{R}{2})}{\\pi R^2 - \\frac{\\pi R^2}{4}} = \\frac{-R/8}{3/4} = \\mathbf{-\\frac{R}{6}}$ (shifts $R/6$ away from the hole!).`,
  },

  'phy101-t18': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Rotational Motion (Analogy Table & Rolling Without Slipping)

### Linear $\\leftrightarrow$ Rotational Master Dictionary
| Linear Quantity | Rotational Counterpart | Connection (no slip!) |
| :--- | :--- | :--- |
| $x, v, a$ | $\\theta, \\omega, \\alpha$ | $s=r\\theta,\\; v=r\\omega,\\; a_t=r\\alpha$ |
| Mass $m$ | Moment of Inertia $I$ | $I = \\sum mr^2$ |
| Force $F = ma$ | Torque $\\tau = I\\alpha$ | $\\tau = rF\\sin\\phi$ |
| KE $= \\frac{1}{2}mv^2$ | Rot. KE $= \\frac{1}{2}I\\omega^2$ | Rolling total: $\\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$ |
| Momentum $p = mv$ | Angular mom. $L = I\\omega$ | Conserved when $\\tau_{\\text{ext}} = 0$! |

### Rolling Race Clue (Who Wins Down a Ramp?)
For $I = c\\,mR^2$, rolling acceleration down incline $\\theta$ is $a = \\dfrac{g\\sin\\theta}{1 + c}$ — **independent of mass AND radius!**
- Solid sphere ($c = \\frac{2}{5}$) **BEATS** solid cylinder ($c = \\frac{1}{2}$) **BEATS** hollow hoop ($c = 1$)!`,
  },

  'phy101-t19': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Moment of Inertia (Standard Table & Parallel/Perpendicular Axis Theorems)

### Standard Rigid Body Table (Must Memorize!)
| Body (mass $M$) | Axis through Centre of Mass $I_{\\text{cm}}$ | Parallel Axis (Edge/End) |
| :--- | :---: | :---: |
| Thin hoop / ring ($R$) | $MR^2$ | $2MR^2$ (tangent $\\parallel$ axis) |
| Solid cylinder / disc ($R$) | $\\frac{1}{2}MR^2$ | $\\frac{3}{2}MR^2$ |
| Solid sphere ($R$) | $\\frac{2}{5}MR^2$ | $\\frac{7}{5}MR^2$ |
| Hollow spherical shell ($R$) | $\\frac{2}{3}MR^2$ | $\\frac{5}{3}MR^2$ |
| Uniform thin rod ($L$) | $\\frac{1}{12}ML^2$ | $\\frac{1}{3}ML^2$ (about **one end**!) |

### Theorems & Exam Clues
- **Parallel Axis Theorem:** $I = I_{\\text{cm}} + Md^2$ (always shift **FROM $I_{\\text{cm}}$**, never between two non-CM axes directly!).
- **Perpendicular Axis Theorem (2D flat laminae ONLY!):** $I_z = I_x + I_y$. (Example: diameter of disc $= \\frac{1}{2}I_z = \\frac{1}{4}MR^2$!)`,
  },

  'phy101-t20': {
    addedMinutes: 30,
    masteryMarkdown: `

## Deep Mastery Guide: Simple Harmonic Motion (Energy Crossover, Pendulums & Springs)

### Exam Recognition Clues & Instant Equations
- **Defining condition:** $a = -\\omega^2 x$ (negative sign = restoring toward equilibrium!).
- **Velocity at displacement $x$:** $v = \\pm\\omega\\sqrt{A^2 - x^2}$ (max at $x=0$: $v_{\\max}=\\omega A$; zero at $x=\\pm A$!).
- **Max acceleration:** $a_{\\max} = \\omega^2 A$ (occurs at $x = \\pm A$, where $v = 0$!).
- **Energy:** $E = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2$. Kinetic $=$ Potential ($K = U$) when $x = \\mathbf{\\pm\\frac{A}{\\sqrt{2}} \\approx \\pm 0.707A}$ (NOT $\\pm A/2$!).
- **Springs in series vs parallel:**
  - **Parallel:** $k_{\\text{eq}} = k_1 + k_2$ (stiffer $\\implies$ shorter period!)
  - **Series:** $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$ (softer $\\implies$ longer period!)
- **Simple pendulum:** $T = 2\\pi\\sqrt{L/g}$ (**independent of mass**!). For small angles only!

### Additional Worked Example
An SHM oscillator has amplitude $A = 0.10\\,\\text{m}$ and period $T = 0.50\\,\\text{s}$. Find (a) $v_{\\max}$, (b) $a_{\\max}$, (c) speed at $x = 0.06\\,\\text{m}$.
- $\\omega = \\frac{2\\pi}{0.50} = 4\\pi\\,\\text{rad/s} = 12.57\\,\\text{rad/s}$.
- $v_{\\max} = 4\\pi(0.10) = \\mathbf{1.26\\,\\text{m/s}}$; $a_{\\max} = (4\\pi)^2(0.10) = \\mathbf{15.8\\,\\text{m/s}^2}$.
- At $x=0.06$: $v = 4\\pi\\sqrt{0.10^2 - 0.06^2} = 4\\pi(0.08) = \\mathbf{1.01\\,\\text{m/s}}$.`,
  },

  'phy101-t21': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Gravitation (Variation of $g$, Satellites & Escape Velocity)

### High-Yield Gravitation Shortcuts Table
| Quantity | Exact Formula | Quick Exam Ratio |
| :--- | :--- | :--- |
| $g$ at height $h$ above Earth | $g(h) = g_0\\left(\\dfrac{R}{R+h}\\right)^2$ | At $h = R$: $g = \\mathbf{g_0/4}$! |
| $g$ at depth $d$ below surface | $g(d) = g_0\\left(1 - \\dfrac{d}{R}\\right)$ | At centre ($d=R$): $g = \\mathbf{0}$! |
| Circular orbital speed | $v_o = \\sqrt{\\dfrac{GM}{r}}$ | Near surface: $7.9\\,\\text{km/s}$ |
| Escape velocity | $v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR}$ | **$v_e = \\sqrt{2}\\,v_o$** (11.2 km/s for Earth!) |
| Kepler's 3rd Law | $T^2 = \\dfrac{4\\pi^2}{GM}r^3 \\implies T^2 \\propto r^3$ | Double orbit radius $\\implies T$ multiplies by $2^{3/2} = 2\\sqrt{2}$! |
| Total satellite energy | $E = -\\dfrac{GMm}{2r} = -K = \\dfrac{U}{2}$ | Always **negative** (bound orbit)! |

### Additional Worked Example
If a geostationary satellite orbits at $r \\approx 4.22\\times 10^7\\,\\text{m}$ with period $24\\,\\text{h}$, find the period of a satellite orbiting at $r/2$.
- By Kepler's 3rd Law: $\\frac{T_2}{T_1} = \\left(\\frac{r_2}{r_1}\\right)^{3/2} = \\left(\\frac{1}{2}\\right)^{3/2} = \\frac{1}{2\\sqrt{2}} = 0.3536$.
- $T_2 = 24 \\times 0.3536 = \\mathbf{8.49\\,\\text{hours}}$.`,
  },

  'phy101-t22': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Elasticity (Moduli, Stress–Strain Curves & Stored Energy)

### Three Moduli Comparison Table
| Modulus | Deformation Type | Formula |
| :--- | :--- | :--- |
| **Young's Modulus ($Y$ or $E$)** | Length change (tensile/compressive) | $Y = \\dfrac{FL}{A\\,\\Delta L}$ |
| **Shear Modulus ($G$)** | Shape distortion (parallel force) | $G = \\dfrac{F}{A\\,\\theta} = \\dfrac{FL}{A\\,\\Delta x}$ |
| **Bulk Modulus ($B$)** | Volume change under pressure | $B = -\\dfrac{\\Delta P}{\\Delta V/V}$ |

### Critical Exam Clues
- **Wire stretched in half / double radius:** $e = \\frac{FL}{\\pi r^2 Y}$. Doubling **radius $r$** cuts extension to **$1/4$** (because $r^2$!).
- **Elastic Energy:** Total $U = \\frac{1}{2}Fe = \\frac{1}{2}ke^2$; **Energy per unit volume** (energy density) $= \\frac{1}{2}\\times\\text{stress}\\times\\text{strain} = \\frac{\\sigma^2}{2Y}$!
- **Stress–Strain Curve Points (know order!):** Proportional limit $\\to$ Elastic limit $\\to$ Yield point (permanent plastic deformation begins!) $\\to$ Ultimate Tensile Strength (UTS) $\\to$ Fracture point.`,
  },
};
