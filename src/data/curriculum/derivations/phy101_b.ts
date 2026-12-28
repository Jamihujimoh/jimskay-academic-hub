export const PHY101_DERIVATIONS_B: Record<string, string> = {
  'phy101-t12': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Centripetal Force Is a *Net Force*, Not a Separate Force (Deep Conceptual Explanation)
An object moving in a circle of radius $r$ at constant speed $v$ is **still accelerating**, because velocity direction changes continuously. That inward acceleration is $a_c = \\frac{v^2}{r} = \\omega^2 r$.
**Crucial exam rule**: Never draw "centripetal force" as an extra arrow on a free-body diagram! Instead, set the **sum of real inward forces** (tension, gravity, friction, normal force) equal to $\\frac{mv^2}{r}$.

### 2. First-Principles Derivations

#### A. Centripetal Acceleration $a_c = \\frac{v^2}{r}$
In a small time $\\Delta t$, the position vector turns through angle $\\Delta\\theta$, sweeping arc $\\Delta s = r\\Delta\\theta \\approx v\\Delta t$. Because $\\mathbf{v}$ is always perpendicular to $\\mathbf{r}$, the velocity vector turns through the **same** angle $\\Delta\\theta$. From the isosceles velocity triangle:
$$|\\Delta\\mathbf{v}| \\approx v\\,\\Delta\\theta = v\\left(\\frac{v\\Delta t}{r}\\right) = \\frac{v^2}{r}\\Delta t$$
Divide by $\\Delta t$ and let $\\Delta t \\to 0$:
$$a_c = \\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\mathbf{v}|}{\\Delta t} = \\frac{v^2}{r} = \\omega^2 r$$
(directed strictly toward the circle's centre!).

#### B. Banked Curve (Zero-Friction Design Speed)
A road banked at angle $\\theta$ tilts normal force $N$ inward:
- Vertical equilibrium: $N\\cos\\theta = mg \\quad (1)$
- Horizontal centripetal force: $N\\sin\\theta = \\frac{mv^2}{r} \\quad (2)$
Divide $(2)$ by $(1)$ ($N$ and $m$ cancel!):
$$\\tan\\theta = \\frac{v^2}{rg} \\implies v = \\sqrt{rg\\tan\\theta}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $0.5\\text{ kg}$ stone tied to a $1.0\\text{ m}$ string whirls in a **vertical circle** at constant speed $v = 5\\text{ m s}^{-1}$ ($g = 10\\text{ m s}^{-2}$). Find the string tension at (a) the **top** and (b) the **bottom**, plus (c) the minimum top speed to keep the string taut.

**Step 1 — Required centripetal force**:
$$F_c = \\frac{mv^2}{r} = \\frac{0.5 \\times 5^2}{1.0} = 12.5\\text{ N}$$

**Step 2 — Top of circle** (both $T$ and $mg$ point downward = inward):
$$T_{\\text{top}} + mg = F_c \\implies T_{\\text{top}} = 12.5 - (0.5)(10) = 12.5 - 5 = 7.5\\text{ N}$$

**Step 3 — Bottom of circle** ($T$ points up = inward; $mg$ points down = outward):
$$T_{\\text{bot}} - mg = F_c \\implies T_{\\text{bot}} = 12.5 + 5 = 17.5\\text{ N}$$

**Step 4 — Minimum top speed** (just taut $\\implies T_{\\text{top}} = 0$):
$$mg = \\frac{mv_{\\min}^2}{r} \\implies v_{\\min} = \\sqrt{gr} = \\sqrt{10 \\times 1.0} = \\sqrt{10} \\approx 3.16\\text{ m s}^{-1}$$

**Common Mistake**: Subtracting $mg$ at the top instead of adding it — at the top, gravity *helps* pull the stone inward, reducing required tension!
`,

  'phy101-t13': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Work, Energy & Power Intuition (Deep Conceptual Explanation)
Work $W = \\int \\mathbf{F} \\cdot d\\mathbf{r}$ measures energy transferred by a force moving through a displacement. If $\\mathbf{F} \\perp d\\mathbf{r}$ (like centripetal force or carrying a bag horizontally at constant speed), **$W = 0$**!
For a **variable force**, $W$ equals the **signed area under the $F$-$x$ graph**. Power is the rate of doing work: $P = \\frac{dW}{dt} = \\mathbf{F} \\cdot \\mathbf{v}$.

### 2. First-Principles Derivation: Work–Energy Theorem ($W_{\\text{net}} = \\Delta K$)
By Newton's 2nd Law and the chain rule ($a = \\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}$):
$$W_{\\text{net}} = \\int_{x_1}^{x_2} F_{\\text{net}}\\,dx = \\int_{x_1}^{x_2} m\\left(v\\frac{dv}{dx}\\right)dx = m\\int_{v_1}^{v_2} v\\,dv$$
Integrate $v$:
$$W_{\\text{net}} = m\\left[\\frac{v^2}{2}\\right]_{v_1}^{v_2} = \\frac{1}{2}mv_2^2 - \\frac{1}{2}mv_1^2 = \\Delta K$$
This holds for **any** net force — constant or variable, conservative or non-conservative!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A variable force $F(x) = (6x^2 + 4)\\text{ N}$ pushes a $2\\text{ kg}$ block from rest at $x = 0$ to $x = 3\\text{ m}$ along a rough surface with constant kinetic friction $f_k = 6\\text{ N}$. Find:
(a) work done by $F$; (b) work done by friction; (c) final speed at $x = 3\\text{ m}$.

**Step 1 — Work done by variable force $F$**:
$$W_F = \\int_0^3 (6x^2 + 4)\\,dx = \\left[2x^3 + 4x\\right]_0^3 = 2(27) + 4(3) - 0 = 54 + 12 = +66\\text{ J}$$

**Step 2 — Work done by friction** (anti-parallel to motion, $\\cos 180^\\circ = -1$):
$$W_f = -f_k d = -6 \\times 3 = -18\\text{ J}$$

**Step 3 — Net work & Work–Energy Theorem**:
$$W_{\\text{net}} = 66 - 18 = 48\\text{ J}$$
Since $v_1 = 0$:
$$\\frac{1}{2}(2)v^2 = 48 \\implies v^2 = 48 \\implies v = \\sqrt{48} = 4\\sqrt{3} \\approx 6.93\\text{ m s}^{-1}$$

**Common Mistake**: Multiplying $F(3) = 58\\text{ N}$ by $3\\text{ m}$ ($174\\text{ J}$) instead of integrating the variable force!
`,

  'phy101-t14': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Conservative vs. Non-Conservative Forces (Deep Conceptual Explanation)
A force is **conservative** (gravity, elastic spring force, electrostatics) if the work it does depends **only** on endpoints (zero around any closed loop). Only conservative forces have a potential energy function $U$ defined by $F_x = -\\frac{dU}{dx}$.
When non-conservative forces like friction act, total mechanical energy changes by:
$$E_f - E_i = W_{\\text{nc}}$$
where $E = K + U$.

### 2. First-Principles Derivation: Elastic Potential Energy $U_s = \\frac{1}{2}kx^2$
By Hooke's law, the spring exerts restoring force $F_s(x) = -kx$. Moving from $0$ to $x$, the work done *against* the spring (stored as potential energy) is:
$$U_s(x) = -\\int_0^x (-kx')\\,dx' = \\int_0^x kx'\\,dx' = \\left[\\frac{1}{2}kx'^2\\right]_0^x = \\frac{1}{2}kx^2$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $2.0\\text{ kg}$ block slides from rest down a $5.0\\text{ m}$ long rough ramp inclined at $30^\\circ$ ($\\mu_k = 0.20$, $g = 10\\text{ m s}^{-2}$) and compresses a horizontal spring ($k = 400\\text{ N m}^{-1}$) on a smooth floor at the bottom. Find the maximum compression $x_{\\max}$ of the spring.

**Step 1 — Geometry & friction on the ramp**:
- Vertical drop: $h = 5.0\\sin 30^\\circ = 2.5\\text{ m}$.
- Normal force: $N = mg\\cos 30^\\circ = 2(10)(0.866) = 17.32\\text{ N}$.
- Kinetic friction: $f_k = \\mu_k N = 0.20(17.32) = 3.464\\text{ N}$.
- Work by friction: $W_{\\text{nc}} = -f_k d = -3.464 \\times 5.0 = -17.32\\text{ J}$.

**Step 2 — Apply generalized conservation of energy** ($K_i + U_i + W_{\\text{nc}} = K_f + U_f$):
At top: $K_i = 0$, $U_i = mgh = 2(10)(2.5) = 50\\text{ J}$.
At max compression: $K_f = 0$ (momentarily at rest!), $U_f = \\frac{1}{2}kx_{\\max}^2$.
$$50 - 17.32 = \\frac{1}{2}(400)x_{\\max}^2$$
$$32.68 = 200 x_{\\max}^2 \\implies x_{\\max}^2 = 0.1634 \\implies x_{\\max} = \\sqrt{0.1634} = 0.404\\text{ m}$$

**Common Mistake**: Writing $mgh = \\frac{1}{2}kx^2$ and forgetting to subtract the energy dissipated by friction ($17.32\\text{ J}$)!
`,

  'phy101-t15': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Impulse–Momentum Beats $F = ma$ During Impacts (Deep Conceptual Explanation)
During a bat-ball strike or car crash, force spikes sharply in milliseconds. Measuring peak force directly is hard, but the **area under the $F$-$t$ curve** (Impulse $\\mathbf{J}$) equals exact momentum change:
$$\\mathbf{J} = \\int_{t_1}^{t_2} \\mathbf{F}\\,dt = \\Delta\\mathbf{p} = m\\mathbf{v}_f - m\\mathbf{v}_i$$
Notice momentum is a **vector**: reversing direction gives $|\\Delta p| = m(v_f + v_i)$, **not** $m(v_f - v_i)$!

### 2. First-Principles Derivation: Conservation of Linear Momentum
For two interacting bodies $1$ and $2$ with zero external net force, Newton's 3rd Law gives $\\mathbf{F}_{12} = -\\mathbf{F}_{21}$. Apply Newton's 2nd Law:
$$\\frac{d\\mathbf{p}_1}{dt} = -\\frac{d\\mathbf{p}_2}{dt} \\implies \\frac{d}{dt}(\\mathbf{p}_1 + \\mathbf{p}_2) = \\mathbf{0}$$
Therefore total momentum $\\mathbf{P} = \\mathbf{p}_1 + \\mathbf{p}_2$ is strictly constant before, during, and after the interaction!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $0.20\\text{ kg}$ cricket ball strikes a wall horizontally at $25\\text{ m s}^{-1}$ and rebounds straight back at $15\\text{ m s}^{-1}$. Contact lasts $0.010\\text{ s}$. Find the impulse and average force exerted by the wall.

**Step 1 — Fix a sign convention** (toward the wall = $+$, away = $-$):
- $v_i = +25\\text{ m s}^{-1}$
- $v_f = -15\\text{ m s}^{-1}$

**Step 2 — Compute impulse $\\Delta p = m(v_f - v_i)$**:
$$J = 0.20\\big(-15 - (+25)\\big) = 0.20(-40) = -8.0\\text{ N s}$$
(Magnitude $8.0\\text{ N s}$ directed **away from the wall**.)

**Step 3 — Average force**:
$$F_{\\text{avg}} = \\frac{J}{\\Delta t} = \\frac{-8.0}{0.010} = -800\\text{ N}$$

**Common Mistake**: Calculating $0.20(25 - 15) = 2.0\\text{ N s}$, ignoring that velocity reversed sign!
`,

  'phy101-t16': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Classifying Collisions (Deep Conceptual Explanation)
Total **momentum is conserved** in *every* isolated collision. Only **kinetic energy** separates the types:
- **Elastic** ($e = 1$): both momentum AND kinetic energy conserved.
- **Inelastic** ($0 < e < 1$): momentum conserved; some KE lost to heat/sound/deformation.
- **Perfectly inelastic** ($e = 0$): objects stick together (maximum KE loss allowed by momentum conservation!).

### 2. First-Principles Derivation: Relative Speed of Separation ($e = 1$)
For a 1D elastic collision:
1. Momentum: $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2 \\implies m_1(u_1 - v_1) = m_2(v_2 - u_2) \\quad (1)$
2. Kinetic energy (cancel $\\frac{1}{2}$): $m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)$
   Factor both differences of squares:
   $$m_1(u_1 - v_1)(u_1 + v_1) = m_2(v_2 - u_2)(v_2 + u_2) \\quad (2)$$
3. Divide $(2)$ by $(1)$ (when $v_1 \\neq u_1$):
   $$u_1 + v_1 = v_2 + u_2 \\implies \\mathbf{v_2 - v_1 = -(v_1 - v_2) = u_1 - u_2}$$
Thus the coefficient of restitution $e = \\frac{v_2 - v_1}{u_1 - u_2} = 1$!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $2.0\\text{ kg}$ glider moving at $+6.0\\text{ m s}^{-1}$ collides head-on **elastically** with a $4.0\\text{ kg}$ glider at rest. Find final velocities $v_1, v_2$ and verify KE conservation.

**Step 1 — Momentum conservation**:
$$2(6) + 4(0) = 2v_1 + 4v_2 \\implies 12 = 2v_1 + 4v_2 \\implies v_1 + 2v_2 = 6 \\quad (1)$$

**Step 2 — Elastic restitution equation ($e = 1$)**:
$$v_2 - v_1 = u_1 - u_2 = 6 - 0 = 6 \\implies v_2 = v_1 + 6 \\quad (2)$$

**Step 3 — Substitute $(2)$ into $(1)$**:
$$v_1 + 2(v_1 + 6) = 6 \\implies 3v_1 + 12 = 6 \\implies 3v_1 = -6 \\implies v_1 = -2.0\\text{ m s}^{-1}$$
Then from $(2)$: $v_2 = -2.0 + 6 = +4.0\\text{ m s}^{-1}$.

**Step 4 — Verify KE conservation**:
- $K_i = \\frac{1}{2}(2)(6^2) + 0 = 36\\text{ J}$.
- $K_f = \\frac{1}{2}(2)(-2)^2 + \\frac{1}{2}(4)(4^2) = 4 + 32 = 36\\text{ J}$ ✓

**Common Mistake**: Setting $v_1 = 0$ (which only happens when the two colliding masses are **equal**, $m_1 = m_2$!).
`,

  'phy101-t17': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Centre of Mass Moves Like a Single Particle (Deep Conceptual Explanation)
The **centre of mass (CoM)** is the mass-weighted average position:
$$\\mathbf{r}_{\\text{cm}} = \\frac{\\sum m_i \\mathbf{r}_i}{\\sum m_i}, \\qquad \\mathbf{r}_{\\text{cm}} = \\frac{1}{M}\\int \\mathbf{r}\\,dm$$
Differentiating twice yields $M\\mathbf{a}_{\\text{cm}} = \\Sigma\\mathbf{F}_{\\text{ext}}$! Internal explosions or collisions cannot alter the CoM trajectory — e.g. if a firework explodes mid-air, the CoM of all fragments continues along the exact same parabola!

### 2. First-Principles Derivation: CoM of a Uniform Semicircular Lamina
Place the flat edge along the $x$-axis, radius $R$. By symmetry, $x_{\\text{cm}} = 0$. Slice horizontally at height $y$: strip width is $2x = 2\\sqrt{R^2 - y^2}$, area $dA = 2\\sqrt{R^2 - y^2}\\,dy$, total area $A = \\frac{1}{2}\\pi R^2$:
$$y_{\\text{cm}} = \\frac{1}{A}\\int_0^R y\\cdot 2\\sqrt{R^2 - y^2}\\,dy$$
Let $u = R^2 - y^2 \\implies du = -2y\\,dy$ ($u$ goes $R^2 \\to 0$):
$$y_{\\text{cm}} = \\frac{2}{\\pi R^2}\\int_0^{R^2} \\sqrt{u}\\,du = \\frac{2}{\\pi R^2}\\left[\\frac{2}{3}u^{3/2}\\right]_0^{R^2} = \\frac{4}{3\\pi R^2}R^3 = \\frac{4R}{3\\pi}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A uniform circular disc of radius $R = 12\\text{ cm}$ has a circular hole of radius $r = 4\\text{ cm}$ punched out, centred at $x = +6\\text{ cm}$ from the big disc's centre $O$. Find the CoM of the remaining sheet (**negative-mass method**).

**Step 1 — Treat hole as negative area (uniform density $\\implies m \\propto A = \\pi r^2$)**:
- Full disc: $A_1 = \\pi(12)^2 = 144\\pi$, $x_1 = 0$.
- Hole (negative): $A_2 = -\\pi(4)^2 = -16\\pi$, $x_2 = +6\\text{ cm}$.

**Step 2 — Apply CoM formula**:
$$x_{\\text{cm}} = \\frac{A_1 x_1 + A_2 x_2}{A_1 + A_2} = \\frac{144\\pi(0) + (-16\\pi)(6)}{144\\pi - 16\\pi} = \\frac{-96\\pi}{128\\pi} = -\\frac{3}{4} = -0.75\\text{ cm}$$
(By symmetry $y_{\\text{cm}} = 0$.) The CoM shifts **0.75 cm left**, away from the removed hole — physically exact!

**Common Mistake**: Using ratio of *radii* ($R : r$) instead of ratio of *areas* ($R^2 : r^2$) for a flat 2D lamina!
`,

  'phy101-t18': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Exact Linear-to-Rotational Dictionary (Deep Conceptual Explanation)
Every linear equation translates one-for-one into rotation (with angles strictly in **radians**):
- $s = r\\theta$, $\\;v = r\\omega$, $\\;a_t = r\\alpha$ (plus radial acceleration $a_c = r\\omega^2$!).
- $m \\leftrightarrow I$, $\\;F \\leftrightarrow \\tau = rF\\sin\\phi$, $\\;p = mv \\leftrightarrow L = I\\omega$.
- $\\Sigma F = ma \\leftrightarrow \\Sigma\\tau = I\\alpha$.
- $K_{\\text{trans}} = \\frac{1}{2}mv^2 \\leftrightarrow K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$.

### 2. First-Principles Derivation: Rolling Race Down an Incline
A rigid round body (mass $M$, radius $R$, moment of inertia $I = \\beta MR^2$) rolls **without slipping** ($v = \\omega R$) from rest down vertical drop $h$. By energy conservation (static friction does **zero** work at the instantaneous contact point!):
$$Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2 = \\frac{1}{2}Mv^2 + \\frac{1}{2}(\\beta MR^2)\\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2}Mv^2(1 + \\beta)$$
Cancel $M$ and solve for $v$:
$$v = \\sqrt{\\frac{2gh}{1 + \\beta}}$$
- Solid sphere ($\\beta = 2/5 = 0.4$): **fastest!**
- Solid cylinder ($\\beta = 1/2 = 0.5$): second.
- Hollow hoop ($\\beta = 1.0$): slowest! (Notice radius $R$ and mass $M$ cancel completely!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A solid cylinder ($M = 4\\text{ kg}$, $R = 0.5\\text{ m}$, $I = \\frac{1}{2}MR^2$) rolls without slipping down a $30^\\circ$ incline of vertical height $h = 3.0\\text{ m}$ ($g = 10\\text{ m s}^{-2}$). Find its speed $v$ at the bottom and its linear acceleration $a$.

**Step 1 — Speed at the bottom using $\\beta = \\frac{1}{2}$**:
$$v = \\sqrt{\\frac{2gh}{1 + 1/2}} = \\sqrt{\\frac{2(10)(3.0)}{1.5}} = \\sqrt{\\frac{60}{1.5}} = \\sqrt{40} = 2\\sqrt{10} \\approx 6.32\\text{ m s}^{-1}$$

**Step 2 — Linear acceleration along the incline** (slope length $s = \\frac{h}{\\sin 30^\\circ} = 6.0\\text{ m}$):
$$v^2 = 0 + 2as \\implies 40 = 2a(6.0) \\implies a = \\frac{40}{12} = \\frac{10}{3} \\approx 3.33\\text{ m s}^{-2}$$
(Check formula $a = \\frac{g\\sin\\theta}{1 + \\beta} = \\frac{10(0.5)}{1.5} = 3.33\\text{ m s}^{-2}$ ✓)

**Common Mistake**: Writing $Mgh = \\frac{1}{2}Mv^2$ and forgetting the rotational kinetic energy term $\\frac{1}{2}I\\omega^2$!
`,

  'phy101-t19': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Moment of Inertia Depends on Axis Choice (Deep Conceptual Explanation)
$I = \\sum m_i r_i^2 = \\int r^2\\,dm$ weights mass by the **square of distance** from the rotation axis. Moving mass farther from the axis makes a body dramatically harder to spin up!
- **Parallel-Axis Theorem**: $I = I_{\\text{cm}} + Md^2$ (shift parallel to an axis through the **centre of mass** — never from one arbitrary off-centre axis to another without passing through CoM first!).
- **Perpendicular-Axis Theorem** (flat **2D lamina** in $xy$-plane only): $I_z = I_x + I_y$.

### 2. First-Principles Derivation: Solid Uniform Rod ($I_{\\text{cm}} = \\frac{1}{12}ML^2$)
Linear density $\\lambda = M/L$. Slice element $dm = \\lambda\\,dx$ at signed distance $x$ from the centre ($x \\in [-L/2, +L/2]$):
$$I_{\\text{cm}} = \\int_{-L/2}^{+L/2} x^2 \\frac{M}{L}\\,dx = \\frac{M}{L}\\left[\\frac{x^3}{3}\\right]_{-L/2}^{+L/2} = \\frac{M}{3L}\\left[\\frac{L^3}{8} - \\left(-\\frac{L^3}{8}\\right)\\right] = \\frac{M}{3L}\\cdot\\frac{L^3}{4} = \\frac{1}{12}ML^2$$
Now shift to one **end** ($d = L/2$) via Parallel-Axis Theorem:
$$I_{\\text{end}} = \\frac{1}{12}ML^2 + M\\left(\\frac{L}{2}\\right)^2 = \\left(\\frac{1}{12} + \\frac{3}{12}\\right)ML^2 = \\frac{1}{3}ML^2$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Find the moment of inertia of a uniform **solid disc** (mass $M$, radius $R$, $I_{\\text{cm}} = \\frac{1}{2}MR^2$ about central perpendicular axis) about:
(a) a **diameter** in the plane of the disc;
(b) a **tangent** line lying in the plane of the disc.

#### Part (a) — Perpendicular-Axis Theorem
Let $x$ and $y$ be two perpendicular diameters in the plane. By circular symmetry, $I_x = I_y = I_{\\text{diam}}$.
$$I_z = I_x + I_y \\implies \\frac{1}{2}MR^2 = 2I_{\\text{diam}} \\implies I_{\\text{diam}} = \\frac{1}{4}MR^2$$

#### Part (b) — Parallel-Axis Theorem (shift from diameter to parallel tangent by $d = R$)
$$I_{\\text{tan}} = I_{\\text{diam}} + MR^2 = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$$

**Common Mistake**: Applying the Perpendicular-Axis Theorem to a 3D solid sphere or cylinder — it is **strictly valid only for flat 2D laminas**!
`,

  'phy101-t20': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Defining Feature of SHM (Deep Conceptual Explanation)
A motion is **Simple Harmonic** iff restoring acceleration is strictly proportional to displacement and directed **opposite** to it:
$$a = -\\omega^2 x \\qquad \\left(\\omega = \\frac{2\\pi}{T} = 2\\pi f\\right)$$
At maximum displacement ($x = \\pm A$): speed $v = 0$, acceleration $|a| = \\omega^2 A$ (max), energy is 100% potential.
At equilibrium ($x = 0$): $a = 0$, speed $|v| = \\omega A$ (max), energy is 100% kinetic.

### 2. First-Principles Derivations

#### A. Velocity as a Function of Displacement: $v = \\pm\\omega\\sqrt{A^2 - x^2}$
From $x(t) = A\\cos(\\omega t + \\phi)$, differentiate once: $v(t) = -\\omega A\\sin(\\omega t + \\phi)$.
Square and apply $\\sin^2 = 1 - \\cos^2$:
$$v^2 = \\omega^2 A^2(1 - \\cos^2(\\omega t + \\phi)) = \\omega^2(A^2 - x^2) \\implies v = \\pm\\omega\\sqrt{A^2 - x^2}$$

#### B. Period of a Simple Pendulum $T = 2\\pi\\sqrt{L/g}$ (Small Angles!)
Tangential restoring torque about pivot: $\\tau = -mgL\\sin\\theta$. For small angles ($\\theta \\ll 1\\text{ rad}$), $\\sin\\theta \\approx \\theta$:
$$I\\alpha = -mgL\\theta \\implies (mL^2)\\frac{d^2\\theta}{dt^2} = -mgL\\theta \\implies \\frac{d^2\\theta}{dt^2} = -\\left(\\frac{g}{L}\\right)\\theta$$
Comparing directly with $\\ddot{\\theta} = -\\omega^2\\theta$ gives $\\omega = \\sqrt{g/L}$, hence:
$$T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{L}{g}}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $0.50\\text{ kg}$ mass on a spring ($k = 200\\text{ N m}^{-1}$) oscillates with amplitude $A = 0.10\\text{ m}$. Find:
(a) angular frequency $\\omega$ and period $T$;
(b) max speed $v_{\\max}$ and max acceleration $a_{\\max}$;
(c) speed and kinetic energy when $x = 0.06\\text{ m}$.

**Step 1 — $\\omega$ and $T$**:
$$\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{200}{0.50}} = \\sqrt{400} = 20\\text{ rad s}^{-1}, \\qquad T = \\frac{2\\pi}{20} = \\frac{\\pi}{10} \\approx 0.314\\text{ s}$$

**Step 2 — Maximum speed and acceleration**:
$$v_{\\max} = \\omega A = 20(0.10) = 2.0\\text{ m s}^{-1}, \\qquad a_{\\max} = \\omega^2 A = 400(0.10) = 40\\text{ m s}^{-2}$$

**Step 3 — At $x = 0.06\\text{ m}$**:
$$v = \\omega\\sqrt{A^2 - x^2} = 20\\sqrt{0.10^2 - 0.06^2} = 20\\sqrt{0.01 - 0.0036} = 20\\sqrt{0.0064} = 20(0.08) = 1.6\\text{ m s}^{-1}$$
$$K = \\frac{1}{2}mv^2 = \\frac{1}{2}(0.50)(1.6)^2 = 0.64\\text{ J}$$
**Energy check**: $E_{\\text{tot}} = \\frac{1}{2}kA^2 = \\frac{1}{2}(200)(0.01) = 1.00\\text{ J}$; $U = \\frac{1}{2}(200)(0.06^2) = 0.36\\text{ J}$; $K + U = 0.64 + 0.36 = 1.00\\text{ J}$ ✓

**Common Mistake**: Using $v = \\omega(A - x)$ linearly instead of $\\omega\\sqrt{A^2 - x^2}$!
`,

  'phy101-t21': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Gravitational Potential Energy Is Negative (Deep Conceptual Explanation)
Zero potential energy is set at **$r = \\infty$** (completely free of Earth's pull). Because gravity is strictly **attractive**, bringing a mass $m$ closer requires removing energy, so $U(r) = -\\frac{GMm}{r} < 0$.
Crucial warning: $mgh$ only works near Earth's surface ($h \\ll R_E$)! For satellites, rockets, and planets, **always** use $U = -\\frac{GMm}{r}$.

### 2. First-Principles Derivations

#### A. Escape Velocity $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$
To escape completely ($r \\to \\infty$) with zero leftover speed ($K_f = 0, U_f = 0$), total mechanical energy at launch must equal $0$:
$$\\frac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{R} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$$
Since surface gravity is $g = \\frac{GM}{R^2} \\implies GM = gR^2$, substitute to get $v_{\\text{esc}} = \\sqrt{2gR}$.

#### B. Kepler's Third Law ($T^2 \\propto r^3$)
For a circular orbit of radius $r$, gravity supplies centripetal force:
$$\\frac{GMm}{r^2} = \\frac{mv^2}{r} \\implies v = \\sqrt{\\frac{GM}{r}}$$
Substitute $v = \\frac{2\\pi r}{T}$ and square both sides:
$$\\frac{4\\pi^2 r^2}{T^2} = \\frac{GM}{r} \\implies T^2 = \\left(\\frac{4\\pi^2}{GM}\\right)r^3$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Given Earth's radius $R_E = 6.37 \\times 10^6\\text{ m}$ and surface $g = 9.81\\text{ m s}^{-2}$, find the **altitude $h$** of a geostationary satellite ($T = 86{,}400\\text{ s}$).

**Step 1 — Use $GM = gR_E^2$**:
$$GM = 9.81 \\times (6.37 \\times 10^6)^2 = 3.98 \\times 10^{14}\\text{ m}^3\\text{ s}^{-2}$$

**Step 2 — Solve Kepler's Third Law for orbital radius $r$**:
$$r^3 = \\frac{GM\\,T^2}{4\\pi^2} = \\frac{(3.98 \\times 10^{14})(86{,}400)^2}{39.48} = 7.526 \\times 10^{22}\\text{ m}^3$$
Take cube root:
$$r = (7.526 \\times 10^{22})^{1/3} = 4.222 \\times 10^7\\text{ m} = 42{,}220\\text{ km}$$

**Step 3 — Subtract Earth's radius to get **altitude $h$****:
$$h = r - R_E = 42{,}220 - 6{,}370 = 35{,}850\\text{ km}$$

**Common Mistake**: Reporting orbital radius $r = 42{,}220\\text{ km}$ as the **altitude** above Earth's surface (forgetting to subtract $R_E$!).
`,

  'phy101-t22': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Stress, Strain & Why Young's Modulus Is a Material Constant (Deep Conceptual Explanation)
A thick steel bar stretches less than a thin steel wire under the same load — not because the steel changed, but because cross-sectional area $A$ changed. Dividing out geometry produces intrinsic quantities:
- **Tensile stress**: $\\sigma = \\frac{F}{A}$ ($\\text{Pa}$).
- **Tensile strain**: $\\varepsilon = \\frac{\\Delta L}{L_0}$ (dimensionless!).
- **Young's modulus**: $E = \\frac{\\sigma}{\\varepsilon} = \\frac{FL_0}{A\\Delta L}$ (constant within the elastic/proportional limit).

### 2. First-Principles Derivation: Elastic Energy Density $u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{\\sigma^2}{2E}$
Work stored in stretching a wire by $e$ (linear Hooke's law $F = \\frac{EA}{L_0}x$):
$$U = \\int_0^e F(x)\\,dx = \\frac{1}{2}Fe$$
Divide by wire volume $V = AL_0$:
$$u = \\frac{U}{V} = \\frac{1}{2}\\left(\\frac{F}{A}\\right)\\left(\\frac{e}{L_0}\\right) = \\frac{1}{2}\\sigma\\varepsilon = \\frac{\\sigma^2}{2E} = \\frac{1}{2}E\\varepsilon^2$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A steel wire ($E = 2.0 \\times 10^{11}\\text{ Pa}$) of length $2.0\\text{ m}$ and diameter $1.0\\text{ mm}$ supports a $10\\text{ kg}$ mass ($g = 10\\text{ m s}^{-2}$). Find:
(a) stress; (b) extension $\\Delta L$; (c) elastic energy stored.

**Step 1 — Convert diameter to SI and compute cross-sectional area $A$**:
Radius $r = 0.50\\text{ mm} = 5.0 \\times 10^{-4}\\text{ m}$.
$$A = \\pi r^2 = \\pi(5.0 \\times 10^{-4})^2 = 7.854 \\times 10^{-7}\\text{ m}^2$$

**Step 2 — Force and stress**:
$$F = mg = 10 \\times 10 = 100\\text{ N}$$
$$\\sigma = \\frac{F}{A} = \\frac{100}{7.854 \\times 10^{-7}} = 1.273 \\times 10^8\\text{ Pa} = 127.3\\text{ MPa}$$

**Step 3 — Extension $\\Delta L$**:
$$\\Delta L = \\frac{\\sigma L_0}{E} = \\frac{(1.273 \\times 10^8)(2.0)}{2.0 \\times 10^{11}} = 1.273 \\times 10^{-3}\\text{ m} = 1.27\\text{ mm}$$

**Step 4 — Elastic potential energy stored**:
$$U = \\frac{1}{2}F\\Delta L = \\frac{1}{2}(100)(1.273 \\times 10^{-3}) = 0.0637\\text{ J}$$
(Note: the gravitational PE lost by the mass is $mg\\Delta L = 0.1273\\text{ J}$ — exactly **half** is stored in the wire, and the other half dissipates as heat/damping when oscillations settle!)

**Common Mistake**: Using diameter $d = 1.0\\text{ mm}$ instead of radius $r = 0.5\\text{ mm}$ in $A = \\pi r^2$ (makes area 4× too big and extension 4× too small!).
`,
};
