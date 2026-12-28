export const PHY101_EXAMPLES_B: Record<string, string> = {
  'phy101-t12': `

## Step-by-Step Worked Examples Bank: Circular Motion

### Example 1 — Ideal Banking Angle for a Highway Curve
**Problem:** A curved road of radius $r = 100\\,\\text{m}$ is designed for cars at $20\\,\\text{m/s}$ with zero reliance on friction ($g = 10\\,\\text{m/s}^2$). Find the banking angle $\\theta$.
- **Step 1 — Apply banking formula:** $\\tan\\theta = \\dfrac{v^2}{rg} = \\dfrac{400}{100(10)} = 0.4$.
- **Step 2 — Solve:** $\\theta = \\arctan(0.4) = \\mathbf{21.8^\\circ}$.

### Example 2 — Conical Pendulum Period & Tension
**Problem:** A $0.5\\,\\text{kg}$ bob on a $1.0\\,\\text{m}$ string swings in a horizontal circle at $37^\\circ$ to the vertical ($\\cos 37^\\circ=0.8,\\; g=10\\,\\text{m/s}^2$). Find tension $T$ and period $P$.
- **Step 1 — Vertical balance:** $T\\cos 37^\\circ = mg \\implies T = \\frac{5}{0.8} = \\mathbf{6.25\\,\\text{N}}$.
- **Step 2 — Period:** $P = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}} = 2\\pi\\sqrt{\\frac{0.8}{10}} = 2\\pi(0.2828) = \\mathbf{1.78\\,\\text{s}}$.`,

  'phy101-t13': `

## Step-by-Step Worked Examples Bank: Work, Energy & Power

### Example 1 — Work Done by a Variable Force
**Problem:** A force $F(x) = 3x^2 - 4x + 5\\,\\text{N}$ pushes a crate from $x = 1\\,\\text{m}$ to $x = 3\\,\\text{m}$. Find work done.
- **Step 1 — Integrate $W = \\int_1^3 F(x)\\,dx$:**
  $$W = \\left[x^3 - 2x^2 + 5x\\right]_1^3 = (27 - 18 + 15) - (1 - 2 + 5) = 24 - 4 = \\mathbf{20\\,\\text{J}}$$

### Example 2 — Water Pump Power With Efficiency
**Problem:** A pump lifts $600\\,\\text{kg}$ of water per minute up a $25\\,\\text{m}$ height ($g=10\\,\\text{m/s}^2$). If its efficiency is $75\\%$, find electrical power input.
- **Step 1 — Useful output power:** $P_{\\text{out}} = \\frac{mgh}{t} = \\frac{600(10)(25)}{60} = 2500\\,\\text{W}$.
- **Step 2 — Input power ($P_{\\text{in}} = P_{\\text{out}}/\\eta$):** $P_{\\text{in}} = \\frac{2500}{0.75} = \\mathbf{3333\\,\\text{W} = 3.33\\,\\text{kW}}$.`,

  'phy101-t14': `

## Step-by-Step Worked Examples Bank: Conservation of Energy

### Example 1 — Loop-the-Loop Minimum Release Height
**Problem:** A smooth bead slides from rest down a track of height $H$ into a vertical circular loop of radius $R$. Find the minimum $H$ so the bead stays on the track at the top of the loop.
- **Step 1 — Minimum speed at loop top ($N = 0$):** $v_{\\text{top}}^2 = gR$.
- **Step 2 — Energy conservation (top height $= 2R$):**
  $$mgH = mg(2R) + \\frac{1}{2}mv_{\\text{top}}^2 = 2mgR + \\frac{1}{2}mgR = \\frac{5}{2}mgR \\implies \\mathbf{H_{\\min} = 2.5R}$$`,

  'phy101-t15': `

## Step-by-Step Worked Examples Bank: Linear Momentum

### Example 1 — Rifle Recoil & Energy Ratio
**Problem:** A $4\\,\\text{kg}$ rifle fires a $20\\,\\text{g}$ ($0.02\\,\\text{kg}$) bullet at $400\\,\\text{m/s}$. Find **(a)** recoil speed of rifle and **(b)** KE of bullet vs rifle.
- **Step 1 — Momentum conservation ($0 = m_b v_b + m_r v_r$):**
  $$v_r = -\\frac{0.02 \\times 400}{4} = \\mathbf{-2.0\\,\\text{m/s}}$$
- **Step 2 — Compare KEs:**
  - Bullet: $\\frac{1}{2}(0.02)(400^2) = \\mathbf{1600\\,\\text{J}}$.
  - Rifle: $\\frac{1}{2}(4)(2^2) = \\mathbf{8\\,\\text{J}}$ *(bullet gets $200\\times$ more KE despite equal momentum!)*.`,

  'phy101-t16': `

## Step-by-Step Worked Examples Bank: Collisions

### Example 1 — Ballistic Pendulum Calculation
**Problem:** A $10\\,\\text{g}$ ($0.01\\,\\text{kg}$) bullet embeds in a $1.99\\,\\text{kg}$ hanging wooden block, swinging it up by $h = 20\\,\\text{cm}$ ($0.20\\,\\text{m}$, $g=10\\,\\text{m/s}^2$). Find initial bullet speed $u$.
- **Step 1 — Stage 2 (energy AFTER collision):** $V = \\sqrt{2gh} = \\sqrt{2(10)(0.20)} = \\sqrt{4} = 2.0\\,\\text{m/s}$.
- **Step 2 — Stage 1 (momentum DURING impact):** $0.01 u = (0.01 + 1.99)(2.0) = 4.0 \\implies \\mathbf{u = 400\\,\\text{m/s}}$.

### Example 2 — 1D Perfectly Elastic Collision
**Problem:** A $2\\,\\text{kg}$ ball at $+6\\,\\text{m/s}$ hits a stationary $4\\,\\text{kg}$ ball elastically. Find final velocities $v_1, v_2$.
- **Step 1 — Momentum:** $2(6) = 2v_1 + 4v_2 \\implies v_1 + 2v_2 = 6$ (Eq. 1).
- **Step 2 — Elastic ($e=1$):** $u_1 - u_2 = v_2 - v_1 \\implies 6 = v_2 - v_1$ (Eq. 2).
- **Step 3 — Add (Eq. 1) + (Eq. 2):** $3v_2 = 12 \\implies \\mathbf{v_2 = +4\\,\\text{m/s}}$, $\\mathbf{v_1 = -2\\,\\text{m/s}}$.`,

  'phy101-t17': `

## Step-by-Step Worked Examples Bank: Centre of Mass

### Example 1 — 3-Particle System in 2D
**Problem:** Masses $2\\,\\text{kg}$ at $(0,0)$, $3\\,\\text{kg}$ at $(4,0)$, and $5\\,\\text{kg}$ at $(2,6)$ form a system. Find $(x_{\\text{cm}}, y_{\\text{cm}})$.
- **Step 1 — Total mass:** $M = 2 + 3 + 5 = 10\\,\\text{kg}$.
- **Step 2 — $x_{\\text{cm}}$:** $\\dfrac{2(0) + 3(4) + 5(2)}{10} = \\dfrac{22}{10} = \\mathbf{2.2\\,\\text{m}}$.
- **Step 3 — $y_{\\text{cm}}$:** $\\dfrac{2(0) + 3(0) + 5(6)}{10} = \\dfrac{30}{10} = \\mathbf{3.0\\,\\text{m}}$.`,

  'phy101-t18': `

## Step-by-Step Worked Examples Bank: Rotational Motion

### Example 1 — Solid Cylinder Rolling Down an Incline
**Problem:** A solid cylinder ($I = \\frac{1}{2}mR^2$) rolls without slipping from rest down a $3.0\\,\\text{m}$ high ramp ($g = 10\\,\\text{m/s}^2$). Find its bottom speed $v$.
- **Step 1 — Total energy balance (with $\\omega = v/R$):**
  $$mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}mR^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{3}{4}mv^2$$
- **Step 2 — Cancel $m$ and solve:** $v = \\sqrt{\\frac{4}{3}gh} = \\sqrt{\\frac{4}{3}(10)(3.0)} = \\sqrt{40} = \\mathbf{6.32\\,\\text{m/s}}$.`,

  'phy101-t19': `

## Step-by-Step Worked Examples Bank: Moment of Inertia

### Example 1 — Parallel Axis Theorem on a Solid Sphere
**Problem:** Find the moment of inertia of a solid sphere ($M = 5\\,\\text{kg}, R = 0.2\\,\\text{m}$) about a tangent axis.
- **Step 1 — CM value:** $I_{\\text{cm}} = \\frac{2}{5}MR^2$.
- **Step 2 — Shift by $d = R$:** $I = \\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2 = 1.4(5)(0.04) = \\mathbf{0.28\\,\\text{kg}\\cdot\\text{m}^2}$.`,

  'phy101-t20': `

## Step-by-Step Worked Examples Bank: Simple Harmonic Motion

### Example 1 — Vertical Mass–Spring Oscillator
**Problem:** A $2.0\\,\\text{kg}$ mass stretches a spring by $0.20\\,\\text{m}$ at equilibrium ($g=10\\,\\text{m/s}^2$). It is then pulled down $0.05\\,\\text{m}$ and released. Find **(a)** $k$, **(b)** period $T$, and **(c)** total mechanical energy $E$.
- **Step 1 — Spring constant:** $k = \\frac{mg}{x_0} = \\frac{20}{0.20} = \\mathbf{100\\,\\text{N/m}}$.
- **Step 2 — Period:** $T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{2}{100}} = \\mathbf{0.889\\,\\text{s}}$.
- **Step 3 — Total energy:** $E = \\frac{1}{2}kA^2 = \\frac{1}{2}(100)(0.05)^2 = \\mathbf{0.125\\,\\text{J}}$.`,

  'phy101-t21': `

## Step-by-Step Worked Examples Bank: Gravitation

### Example 1 — Height Where $g$ Drops to $25\\%$ of Surface Value
**Problem:** At what altitude $h$ above Earth's surface (radius $R_E = 6400\\,\\text{km}$) does $g$ fall to $\\frac{1}{4}g_0$?
- **Step 1 — Set ratio:** $\\left(\\dfrac{R_E}{R_E + h}\\right)^2 = \\dfrac{1}{4} \\implies \\dfrac{R_E}{R_E + h} = \\dfrac{1}{2}$.
- **Step 2 — Solve:** $R_E + h = 2R_E \\implies \\mathbf{h = R_E = 6400\\,\\text{km}}$.`,

  'phy101-t22': `

## Step-by-Step Worked Examples Bank: Elasticity

### Example 1 — Wire Extension & Stored Strain Energy
**Problem:** A $2.0\\,\\text{m}$ steel wire ($Y = 2.0\\times 10^{11}\\,\\text{Pa}$, cross-section $A = 1.0\\times 10^{-6}\\,\\text{m}^2$) hangs a $100\\,\\text{N}$ load. Find **(a)** extension $e$ and **(b)** stored elastic energy $U$.
- **Step 1 — Extension:** $e = \\dfrac{FL}{AY} = \\dfrac{100 \\times 2.0}{(1.0\\times 10^{-6})(2.0\\times 10^{11})} = \\dfrac{200}{2.0\\times 10^5} = \\mathbf{1.0\\times 10^{-3}\\,\\text{m} = 1.0\\,\\text{mm}}$.
- **Step 2 — Energy:** $U = \\frac{1}{2}Fe = \\frac{1}{2}(100)(1.0\\times 10^{-3}) = \\mathbf{0.050\\,\\text{J}}$.`,
};
