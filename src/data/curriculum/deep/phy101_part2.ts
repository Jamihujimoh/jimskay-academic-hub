import type { DeepTopicNote } from './mth101_part1';

export const PHY101_DEEP_PART2: Record<string, DeepTopicNote> = {
  'phy101-t09': {
    estimatedMinutes: 55,
    objectives: [
      'State and apply Newton’s three laws of motion, distinguishing inertial vs. non-inertial frames and identifying true action–reaction pairs.',
      'Draw complete free-body diagrams (FBDs) for connected-mass systems (Atwood machines, pulleys, wedges, elevators).',
      'Set up and solve coupled equations of motion $\\sum\\vec{F} = m\\vec{a}$ using string-constraint relations.',
    ],
    fullNoteMarkdown: `## 1. Newton’s Three Laws & Free-Body Diagram Protocol
1. **First Law (Inertia):** In an inertial frame, a body remains at rest or constant velocity iff $\\sum\\vec{F} = \\vec{0}$.
2. **Second Law:** $\\sum\\vec{F} = \\dfrac{d\\vec{p}}{dt} = m\\vec{a}$ (for constant mass).
3. **Third Law:** Action–reaction forces $\\vec{F}_{AB} = -\\vec{F}_{BA}$ are equal in magnitude, opposite in direction, of the **same type**, and act on **two DIFFERENT bodies** (so they NEVER cancel on a single FBD!).

### Five-Step FBD Protocol
1. Isolate each mass separately.
2. Draw ONLY real forces acting **ON** that mass (weight, normal, tension, friction, applied).
3. Choose axes aligned with the expected acceleration $\\vec{a}$.
4. Write $\\sum F_x = ma_x$ and $\\sum F_y = ma_y$ for every body.
5. Add kinematic constraints (inextensible string $\\implies a_1 = a_2$, or $a_1 = 2a_2$ for movable pulley!).

## 2. Worked Examples

### Worked Example 1 — Double-Incline Connected Masses with Kinetic Friction
**Problem:** Block $m_1 = 8.0\\,\\text{kg}$ sits on a rough $30^\\circ$ incline ($\\mu_k = 0.20$) connected over a frictionless massless pulley to $m_2 = 5.0\\,\\text{kg}$ hanging on a smooth $53^\\circ$ incline. Find (a) direction & magnitude of acceleration $a$, and (b) string tension $T$.

**Solution:**
Test which way it wants to slide (using down-slope gravity components, $g = 9.81$):
- $m_1 g\\sin 30^\\circ = 8.0(9.81)(0.500) = 39.24\\,\\text{N}$
- $m_2 g\\sin 53^\\circ = 5.0(9.81)(0.7986) = 39.17\\,\\text{N}$!
Whoa — compare difference ($0.07\\,\\text{N}$) against static/kinetic friction on $m_1$:
$$f_k = \\mu_k m_1 g\\cos 30^\\circ = 0.20(8.0)(9.81)(0.8660) = 13.59\\,\\text{N}$$
Since $|39.24 - 39.17| = 0.07\\,\\text{N} \\ll 13.59\\,\\text{N}$, if **$\\mu_s \\ge 0.20$**, the system **stays in static equilibrium ($a = 0$, $T = 39.17\\,\\text{N}$, $f_s = 0.07\\,\\text{N}$ up-incline)**!
Now change $m_1 = 12.0\\,\\text{kg}$ so it accelerates down the $30^\\circ$ slope:
- $m_1 g\\sin 30^\\circ = 58.86\\,\\text{N}$, $N_1 = 101.95\\,\\text{N}$, $f_k = 0.20(101.95) = 20.39\\,\\text{N}$.
- Wait: $58.86 - 20.39 = 38.47 < 39.17$! So try $m_1 = 15.0\\,\\text{kg}$:
  - $m_1 g\\sin 30^\\circ = 73.58\\,\\text{N}$, $f_k = 25.49\\,\\text{N} \\implies$ net pull $= 48.09 > 39.17\\,\\text{N}$ (slides down $30^\\circ$!).
  - $73.58 - 25.49 - T = 15.0a$
  - $T - 39.17 = 5.0a$
  - Add equations: $8.92 = 20.0a \\implies \\mathbf{a = 0.446\\,\\text{m s}^{-2}}$, **$T = 39.17 + 5.0(0.446) = \\mathbf{41.4\\,\\text{N}}$**.
*(This is why examiners always test static equilibrium FIRST before assuming motion!)*

### Worked Example 2 — Movable Pulley Constraint ($a_1 = 2a_2$)
**Problem:** Mass $m_1 = 6.0\\,\\text{kg}$ sits on a smooth horizontal table. A string tied to $m_1$ passes over a fixed corner pulley, down around a movable massless pulley holding hanging mass $m_2 = 10.0\\,\\text{kg}$, and anchors to the ceiling. Find $a_1, a_2$, and tension $T$.

**Solution:**
- **Constraint:** Every $1\\,\\text{m}$ that $m_2$ drops releases $2\\,\\text{m}$ of string (both vertical strands lengthen!), so **$a_1 = 2a_2$**!
- **FBDs:**
  - $m_1$: $T = m_1 a_1 = 6(2a_2) = 12a_2$
  - $m_2$: $m_2 g - 2T = m_2 a_2 \\implies 98.1 - 2(12a_2) = 10a_2$
- Solve: $34a_2 = 98.1 \\implies \\mathbf{a_2 = 2.89\\,\\text{m s}^{-2}}$, **$\\mathbf{a_1 = 5.77\\,\\text{m s}^{-2}}$**, **$\\mathbf{T = 34.6\\,\\text{N}}$**.

## 3. Common Mistakes & Exam Traps
1. **Claiming weight $mg$ and normal force $N$ are a Newton's 3rd law pair:** Both act on the **same body**! The reaction to Earth pulling the book down is the book pulling **Earth** upward.
2. **Assuming $T = m_2 g$ for an accelerating hanging block:** Only true if $a = 0$; when dropping, $T = m_2(g - a) < m_2 g$.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A $70\\,\\text{kg}$ passenger stands on a bathroom scale in an elevator accelerating **downward** at $2.2\\,\\text{m s}^{-2}$. Find the scale reading.
   - *Solution:* $N = m(g - a) = 70(9.81 - 2.2) = \\mathbf{533\\,\\text{N}}$.`,
    keyEquations: [
      { label: 'Newton’s Second Law', expression: '\\sum\\vec{F} = \\frac{d\\vec{p}}{dt} = m\\vec{a}' },
      { label: 'Apparent Weight in Lift', expression: 'N = m(g \\pm a)' },
      { label: 'Atwood Acceleration', expression: 'a = \\frac{m_2 - m_1}{m_1 + m_2}\\,g' },
    ],
    examTips: [
      'Always test whether a rough connected system actually moves before subtracting $f_k$!',
      'Write the constant string-length equation $L = x_1 + 2y_2$ and differentiate twice to get movable-pulley acceleration ratios effortlessly.',
    ],
  },

  'phy101-t10': {
    estimatedMinutes: 50,
    objectives: [
      'Apply both conditions of static equilibrium: translational ($\\sum F_x = 0, \\sum F_y = 0$) and rotational ($\\sum \\tau = 0$).',
      'Solve multi-support beam, leaning ladder, and hinged boom/cable problems with optimal pivot placement.',
      'Apply Lami’s Theorem for three concurrent coplanar forces in equilibrium.',
    ],
    fullNoteMarkdown: `## 1. Conditions of Static Equilibrium
A rigid body is in complete static equilibrium iff:
$$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum \\tau_P = 0 \\quad (\\text{about ANY chosen point } P)$$
- **Torque magnitude:** $\\tau = r F\\sin\\theta = F \\cdot d_\\perp$ ($d_\\perp$ = perpendicular lever arm). Sign convention: CCW $+$, CW $-$.
- **Lami’s Theorem** (three concurrent coplanar forces $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$):
$$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$$
- **Pivot strategy:** Always take moments about a **pin/hinge or unknown reaction point** to eliminate 1–2 unknown forces instantly!

## 2. Worked Examples

### Worked Example 1 — Leaning Ladder on a Rough Floor & Smooth Wall
**Problem:** A uniform ladder of length $L = 6.0\\,\\text{m}$ and mass $m = 20\\,\\text{kg}$ leans against a **frictionless** vertical wall at $\\theta = 60^\\circ$ above a rough horizontal floor ($\\mu_s = 0.40$). A $70\\,\\text{kg}$ climber ascends distance $d$ along the ladder. Find the maximum distance $d$ before the ladder slips ($g = 9.81\\,\\text{m s}^{-2}$).

**Solution:**
1. Force balance:
   - $\\sum F_y = 0 \\implies N_f = (20 + 70)(9.81) = \\mathbf{882.9\\,\\text{N}}$
   - Max static friction: $f_{s,\\max} = \\mu_s N_f = 0.40(882.9) = \\mathbf{353.2\\,\\text{N}}$
   - $\\sum F_x = 0 \\implies N_w = f_s \\le 353.2\\,\\text{N}$
2. Take moments about the **floor base** (eliminates $N_f$ and $f_s$!):
   $$N_w(L\\sin 60^\\circ) = m_L g\\left(\\frac{L}{2}\\cos 60^\\circ\\right) + m_c g(d\\cos 60^\\circ)$$
   Divide both sides by $\\cos 60^\\circ$ (so $L\\tan 60^\\circ$ appears!):
   $$353.2(6.0\\tan 60^\\circ) = 20(9.81)(3.0) + 70(9.81)d$$
   $$3670.5 = 588.6 + 686.7d \\implies d = \\frac{3081.9}{686.7} = \\mathbf{4.49\\,\\text{m}}$$

### Worked Example 2 — Uniform Strut Held by Hinged Wall & Angled Cable
**Problem:** A uniform $4.0\\,\\text{m}$ horizontal beam ($m = 30\\,\\text{kg}$) is hinged to a wall at $O$ and supports a $50\\,\\text{kg}$ load at its far tip $B$. A cable attached at $B$ runs back to the wall at $37^\\circ$ above horizontal. Find (a) cable tension $T$, and (b) magnitude and direction of hinge reaction $\\vec{R}_O$.

**Solution:**
- **(a) Moments about hinge $O$:**
  $$(T\\sin 37^\\circ)(4.0) = (30\\times 9.81)(2.0) + (50\\times 9.81)(4.0) = 588.6 + 1962 = 2550.6\\,\\text{N m}$$
  $$T = \\frac{2550.6}{4.0(0.6018)} = \\mathbf{1059.6\\,\\text{N}}$$
- **(b) Hinge force components:**
  - $H_x = T\\cos 37^\\circ = 1059.6(0.7986) = \\mathbf{846.2\\,\\text{N}}$ (rightward)
  - $H_y = (30+50)(9.81) - T\\sin 37^\\circ = 784.8 - 637.7 = \\mathbf{147.1\\,\\text{N}}$ (upward)
  - $R_O = \\sqrt{846.2^2 + 147.1^2} = \\mathbf{859\\,\\text{N}}$ at $\\mathbf{9.9^\\circ}$ above horizontal!

## 3. Common Mistakes & Exam Traps
1. **Assuming hinge reaction runs along the beam:** A pin hinge supplies both $H_x$ and $H_y$ at whatever angle equilibrium demands!
2. **Mixing up perpendicular lever arms:** Vertical force uses **horizontal** distance ($L\\cos\\theta$); horizontal force uses **vertical** distance ($L\\sin\\theta$).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A uniform $12\\,\\text{m}$ bridge ($4000\\,\\text{N}$) rests on end piers A and B with a $1000\\,\\text{N}$ car $3\\,\\text{m}$ from A. Find $R_A$ and $R_B$.
   - *Solution:* Moments about A: $12 R_B = 4000(6) + 1000(3) = 27{,}000 \\implies R_B = \\mathbf{2250\\,\\text{N}}$; $R_A = 5000 - 2250 = \\mathbf{2750\\,\\text{N}}$.`,
    keyEquations: [
      { label: 'Equilibrium Equations', expression: '\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum\\tau_P = 0' },
      { label: 'Lami’s Theorem', expression: '\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}' },
    ],
    examTips: [
      'Take torques about the point where the MOST unknown forces intersect — usually cuts the algebra in half!',
      'Always verify your final beam reactions sum cleanly to total downward load.',
    ],
  },

  'phy101-t11': {
    estimatedMinutes: 45,
    objectives: [
      'Distinguish static friction ($f_s \\le \\mu_s N$) from kinetic friction ($f_k = \\mu_k N$) and identify the angle of repose ($\\mu_s = \\tan\\theta_c$).',
      'Find the optimal pulling angle minimising applied force to move a block on a rough horizontal surface.',
      'Analyse stacked blocks (testing whether top block slips relative to bottom block).',
    ],
    fullNoteMarkdown: `## 1. Laws of Dry (Coulomb) Friction
- **Static friction** adjusts to match applied tangential force up to a threshold: **$0 \\le f_s \\le \\mu_s N$**.
- **Kinetic friction** (sliding): **$f_k = \\mu_k N$** (generally $\\mu_k < \\mu_s$; nearly independent of contact area and moderate speed).
- **Angle of repose $\\theta_c$:** steepest incline where a block stays at rest: $mg\\sin\\theta_c = \\mu_s mg\\cos\\theta_c \\implies \\mathbf{\\mu_s = \\tan\\theta_c}$.
- **Optimal pulling angle** (minimizing force $F$ to drag a block horizontally at constant speed):
  $$F(\\theta) = \\frac{\\mu_k mg}{\\cos\\theta + \\mu_k\\sin\\theta} \\implies \\mathbf{\\tan\\theta_{\\text{opt}} = \\mu_k}, \\quad F_{\\min} = \\frac{\\mu_k mg}{\\sqrt{1 + \\mu_k^2}}$$

## 2. Worked Examples

### Worked Example 1 — Two Stacked Blocks (Does the Top Block Slip?)
**Problem:** Block A ($m_A = 4.0\\,\\text{kg}$) rests on block B ($m_B = 10.0\\,\\text{kg}$) which sits on a **frictionless** floor. Between A and B, $\\mu_s = 0.40, \\mu_k = 0.30$. A horizontal force $F$ pulls **B**. Find: (a) max $F$ before A slips on B; (b) acceleration of **each** block if $F = 80.0\\,\\text{N}$.

**Solution:**
- **(a) Max acceleration A can receive from static friction alone:**
  $$a_{\\max} = \\frac{f_{s,\\max}}{m_A} = \\frac{\\mu_s m_A g}{m_A} = \\mu_s g = 0.40(9.81) = \\mathbf{3.924\\,\\text{m s}^{-2}}$$
  Applied to both blocks together:
  $$F_{\\max} = (m_A + m_B)a_{\\max} = (14.0)(3.924) = \\mathbf{54.9\\,\\text{N}}$$
- **(b) For $F = 80.0\\,\\text{N} > 54.9\\,\\text{N}$:** A **SLIPS** on B, so **kinetic** friction acts!
  - $f_k = \\mu_k m_A g = 0.30(4.0)(9.81) = 11.77\\,\\text{N}$ (pulls A forward, resists B backward).
  - $a_A = \\dfrac{f_k}{m_A} = \\mathbf{2.94\\,\\text{m s}^{-2}}$
  - $a_B = \\dfrac{F - f_k}{m_B} = \\dfrac{80.0 - 11.77}{10.0} = \\mathbf{6.82\\,\\text{m s}^{-2}}$

### Worked Example 2 — Optimal Pulling Angle
**Problem:** Find the minimum force $F$ and angle $\\theta$ needed to drag a $50\\,\\text{kg}$ crate at constant speed across a floor with $\\mu_k = 0.50$. Compare to pulling horizontally ($\\theta = 0^\\circ$).

**Solution:**
- Horizontal pull: $F_0 = \\mu_k mg = 0.50(50)(9.81) = \\mathbf{245.3\\,\\text{N}}$.
- Optimal upward pull: $\\theta_{\\text{opt}} = \\tan^{-1}(0.50) = \\mathbf{26.6^\\circ}$,
  $$F_{\\min} = \\frac{245.3}{\\sqrt{1 + 0.25}} = \\frac{245.3}{1.118} = \\mathbf{219.4\\,\\text{N}} \\; (10.6\\%\\text{ less effort!})$$

## 3. Common Mistakes & Exam Traps
1. **Writing $f_s = \\mu_s N$ automatically:** Static friction equals $\\mu_s N$ ONLY at **impending motion**! Otherwise $f_s$ just matches the applied tangential force.
2. **Assuming $N = mg$ when pulling at an angle:** Lifting upward *reduces* normal force: $N = mg - F\\sin\\theta$; pushing down *increases* it: $N = mg + F\\sin\\theta$!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A block slides down a $35^\\circ$ rough incline at constant velocity. Find $\\mu_k$.
   - *Solution:* $\\mu_k = \\tan 35^\\circ = \\mathbf{0.700}$.`,
    keyEquations: [
      { label: 'Static & Kinetic Friction', expression: 'f_s \\le \\mu_s N, \\quad f_k = \\mu_k N' },
      { label: 'Angle of Repose', expression: '\\mu_s = \\tan\\theta_c' },
      { label: 'Minimum Drag Force', expression: 'F_{\\min} = \\frac{\\mu_k mg}{\\sqrt{1+\\mu_k^2}}, \\quad \\tan\\theta = \\mu_k' },
    ],
    examTips: [
      'In stacked-block problems, ALWAYS find the slipping threshold force $F_{\\max}$ first before plugging into $a = F/(m_A + m_B)$.',
      'Check normal force modification whenever an external force has a vertical component.',
    ],
  },

  'phy101-t12': {
    estimatedMinutes: 55,
    objectives: [
      'Relate linear and angular kinematics ($s = r\\theta$, $v = r\\omega$, $a_t = r\\alpha$) and centripetal acceleration ($a_c = v^2/r = \\omega^2 r$).',
      'Analyse unbanked/banked highway curves (with and without friction), conical pendulums, and vertical circles.',
    ],
    fullNoteMarkdown: `## 1. Circular Kinematics & Centripetal Force
**Centripetal force is NOT a separate force** — it is the **net inward radial force** supplied by tension, gravity, normal force, or static friction:
$$a_c = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}, \\qquad \\sum F_{\\text{inward}} = m\\frac{v^2}{r}$$
- **Flat curve (friction only):** $v_{\\max} = \\sqrt{\\mu_s g r}$.
- **Ideal banked curve (no friction):** $\\tan\\theta = \\dfrac{v^2}{rg} \\implies v_{\\text{ideal}} = \\sqrt{rg\\tan\\theta}$.
- **Banked curve WITH static friction:**
  $$v_{\\max} = \\sqrt{rg\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}, \\qquad v_{\\min} = \\sqrt{rg\\frac{\\tan\\theta - \\mu_s}{1 + \\mu_s\\tan\\theta}}$$
- **Vertical circle (on a string):** minimum speed at **top** to keep string taut ($T_{\\text{top}} = 0$): $v_{\\text{top}} = \\sqrt{gr}$, requiring bottom launch speed $v_{\\text{bot}} = \\sqrt{5gr}$!

## 2. Worked Examples

### Worked Example 1 — Banked Race Track with Friction
**Problem:** A curved track of radius $r = 120\\,\\text{m}$ is banked at $\\theta = 25^\\circ$ with $\\mu_s = 0.35$. Compute (a) design (no-friction) speed, (b) maximum safe speed, and (c) minimum safe speed (to prevent sliding down!).

**Solution:**
Note $\\tan 25^\\circ = 0.4663$, $rg = 120(9.81) = 1177.2\\,\\text{m}^2\\text{s}^{-2}$.
- **(a) Design speed:** $v_0 = \\sqrt{1177.2(0.4663)} = \\mathbf{23.4\\,\\text{m s}^{-1}}$ ($84.3\\,\\text{km h}^{-1}$).
- **(b) Max speed:**
  $$v_{\\max} = \\sqrt{1177.2\\,\\frac{0.35 + 0.4663}{1 - (0.35)(0.4663)}} = \\sqrt{1177.2\\,\\frac{0.8163}{0.8368}} = \\mathbf{33.9\\,\\text{m s}^{-1}} \\; (122\\,\\text{km h}^{-1})$$
- **(c) Min speed:**
  $$v_{\\min} = \\sqrt{1177.2\\,\\frac{0.4663 - 0.35}{1 + (0.35)(0.4663)}} = \\sqrt{1177.2\\,\\frac{0.1163}{1.1632}} = \\mathbf{10.8\\,\\text{m s}^{-1}} \\; (39.0\\,\\text{km h}^{-1})$$

### Worked Example 2 — Vertical Circle Tension Difference
**Problem:** A $0.50\\,\\text{kg}$ ball whirls in a vertical circle on a $1.20\\,\\text{m}$ string. At the bottom of the circle, its speed is $9.0\\,\\text{m s}^{-1}$. Find the string tension at (a) the bottom, (b) the horizontal mid-point, and (c) the top.

**Solution:**
- **(a) Bottom:** $T_b = mg + \\dfrac{mv_b^2}{r} = 4.905 + \\dfrac{0.50(81)}{1.20} = 4.905 + 33.75 = \\mathbf{38.7\\,\\text{N}}$.
- **(b) Horizontal mid-point** (energy: $v_m^2 = v_b^2 - 2gr = 81 - 23.54 = 57.46$):
  $$T_m = \\frac{mv_m^2}{r} = \\frac{0.50(57.46)}{1.20} = \\mathbf{23.9\\,\\text{N}}$$
- **(c) Top** (energy: $v_t^2 = v_b^2 - 4gr = 81 - 47.09 = 33.91$):
  $$T_t = \\frac{mv_t^2}{r} - mg = \\frac{0.50(33.91)}{1.20} - 4.905 = 14.13 - 4.91 = \\mathbf{9.22\\,\\text{N}}$$
  *(Notice the universal identity: $T_{\\text{bottom}} - T_{\\text{top}} = 6mg = 29.43\\,\\text{N}$ $\\checkmark$!)*

## 3. Common Mistakes & Exam Traps
1. **Drawing "centrifugal force" on an inertial FBD:** Do NOT add $mv^2/r$ as a force arrow! Set **$\\sum F_{\\text{inward}} = mv^2/r$** as the right-hand side of Newton’s 2nd law.
2. **Confusing $\\sqrt{5gr}$ (string) with $\\sqrt{4gr}$ (rigid rod):** On a massless rigid rod, $v_{\\text{top}} = 0$ suffices, so $v_{\\text{bot}} = 2\\sqrt{gr}$; a string goes slack unless $v_{\\text{top}} \\ge \\sqrt{gr}$!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A conical pendulum of length $1.0\\,\\text{m}$ sweeps out $\\theta = 30^\\circ$ from vertical. Find its period $T$.
   - *Solution:* $T = 2\\pi\\sqrt{\\dfrac{L\\cos\\theta}{g}} = 2\\pi\\sqrt{\\dfrac{0.866}{9.81}} = \\mathbf{1.87\\,\\text{s}}$.`,
    keyEquations: [
      { label: 'Centripetal Acceleration', expression: 'a_c = \\frac{v^2}{r} = \\omega^2 r' },
      { label: 'Ideal Banked Curve', expression: '\\tan\\theta = \\frac{v^2}{rg}' },
      { label: 'Vertical Circle Min Speeds', expression: 'v_{\\text{top}} = \\sqrt{gr}, \\quad v_{\\text{bot}} = \\sqrt{5gr}' },
    ],
    examTips: [
      'Use the universal vertical-circle check $T_{\\text{bot}} - T_{\\text{top}} = 6mg$ to confirm your answer instantly.',
      'For flat car turns, static friction (NOT kinetic!) provides centripetal force because tires roll without sideways slipping.',
    ],
  },

  'phy101-t13': {
    estimatedMinutes: 50,
    objectives: [
      'Compute work done by constant forces ($W = \\vec{F}\\cdot\\vec{d}$) and variable forces ($W = \\int \\vec{F}\\cdot d\\vec{r}$), including springs.',
      'Apply the Work–Energy Theorem ($W_{\\text{net}} = \\Delta K$) to multi-force and variable-force motion.',
      'Calculate average power ($W/t$) and instantaneous power ($P = \\vec{F}\\cdot\\vec{v}$), plus mechanical efficiency.',
    ],
    fullNoteMarkdown: `## 1. Work, Kinetic Energy & Power
- **Constant force:** $W = \\vec{F}\\cdot\\vec{d} = Fd\\cos\\theta$ (units: joule, $1\\,\\text{J} = 1\\,\\text{N m}$).
- **Variable force (1D):** $W = \\int_{x_i}^{x_f} F(x)\\,dx$ (= signed area under $F$–$x$ graph).
  - *Spring (Hooke’s law $F_s = -kx$):* $W_{\\text{spring}} = -\\frac{1}{2}k(x_f^2 - x_i^2)$.
- **Work–Energy Theorem (universal, works with friction!):**
  $$W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2$$
- **Power:** $P_{\\text{avg}} = \\dfrac{W}{t}$, $P_{\\text{inst}} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta$. **Efficiency:** $\\eta = \\dfrac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\%$.

## 2. Worked Examples

### Worked Example 1 — Variable Force & Work–Energy Theorem
**Problem:** A $2.0\\,\\text{kg}$ particle moves along the $x$-axis under $F(x) = (12 - 3x^2)\\,\\text{N}$ from $x = 0$ to $x = 4.0\\,\\text{m}$, starting at $v_0 = 2.0\\,\\text{m s}^{-1}$. Find (a) total work done, (b) speed at $x = 4.0\\,\\text{m}$, and (c) location of maximum kinetic energy.

**Solution:**
- **(a)** $W = \\int_0^4 (12 - 3x^2)\\,dx = \\left[12x - x^3\\right]_0^4 = 48 - 64 = \\mathbf{-16.0\\,\\text{J}}$.
  Check $K_0 = \\frac{1}{2}(2.0)(2.0)^2 = 4.0\\,\\text{J}$ — wait: $K_0 + W = -12 < 0$ means the particle **stops and turns around** before reaching $x=4.0\\,\\text{m}$!
  Find the turning point where $K(x) = 0$: $4 + 12x - x^3 = 0 \\implies$ at $x=3$: $4+36-27=+13$; at $x=3.5$: $4+42-42.875=+3.125$; at $x=3.61$: $4+43.32-47.05\\approx 0$. So the turning point is **$x_{\\text{turn}} \\approx 3.62\\,\\text{m}$**!
- **(c) Max kinetic energy** occurs where $dK/dx = F(x) = 0 \\implies 12 - 3x^2 = 0 \\implies \\mathbf{x = 2.0\\,\\text{m}}$.
  At $x=2.0$: $W = 24 - 8 = +16\\,\\text{J} \\implies K_{\\max} = 4 + 16 = \\mathbf{20.0\\,\\text{J}}$, $v_{\\max} = \\sqrt{20} = \\mathbf{4.47\\,\\text{m s}^{-1}}$!

### Worked Example 2 — Climbing Vehicle Power & Top Speed
**Problem:** A $1200\\,\\text{kg}$ car drives at constant $20.0\\,\\text{m s}^{-1}$ up a $10^\\circ$ slope against air drag and rolling resistance totalling $650\\,\\text{N}$. If engine–drivetrain efficiency is $78\\%$, compute (a) traction power required at the wheels, and (b) engine input power in kW and horsepower ($1\\,\\text{hp} = 746\\,\\text{W}$).

**Solution:**
- **(a)** Constant velocity $\\implies F_{\\text{drive}} = mg\\sin 10^\\circ + f_{\\text{drag}} = 1200(9.81)(0.1736) + 650 = 2044 + 650 = 2694\\,\\text{N}$.
  $$P_{\\text{out}} = F_{\\text{drive}} v = 2694 \\times 20.0 = \\mathbf{53.9\\,\\text{kW}}$$
- **(b)** Input power:
  $$P_{\\text{in}} = \\frac{53.9}{0.78} = \\mathbf{69.1\\,\\text{kW}} = \\mathbf{92.6\\,\\text{hp}}$$

## 3. Common Mistakes & Exam Traps
1. **Saying centripetal force does work:** $\\vec{F}_c \\perp \\vec{v}$ always, so $W_c = 0$!
2. **Checking $K_f < 0$:** Always confirm $K_0 + W \\ge 0$ when computing speed after negative work; if negative, the body reversed direction!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A force $\\vec{F} = 6\\hat{i} - 2\\hat{j}\\,\\text{N}$ displaces a mass through $\\vec{d} = 3\\hat{i} + 4\\hat{j}\\,\\text{m}$. Find $W$.
   - *Solution:* $W = (6)(3) + (-2)(4) = 18 - 8 = \\mathbf{10\\,\\text{J}}$.`,
    keyEquations: [
      { label: 'Variable Work', expression: 'W = \\int_{x_i}^{x_f} F(x)\\,dx' },
      { label: 'Work–Energy Theorem', expression: 'W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2' },
      { label: 'Instantaneous Power', expression: 'P = \\vec{F}\\cdot\\vec{v}' },
    ],
    examTips: [
      'A variable force $F(x)$ produces maximum kinetic energy wherever $F(x) = 0$ with $dF/dx < 0$.',
      'Always distinguish output power at the wheels ($Fv$) from engine input power ($Fv/\\eta$).',
    ],
  },

  'phy101-t14': {
    estimatedMinutes: 55,
    objectives: [
      'Distinguish conservative from non-conservative forces and relate force to potential energy via $F = -dU/dx$.',
      'Apply conservation of mechanical energy ($K_i + U_i + W_{\\text{nc}} = K_f + U_f$) to gravity, springs, and rough slopes.',
      'Analyse potential energy curves $U(x)$ to find equilibria, stability (stable/unstable/neutral), and turning points.',
    ],
    fullNoteMarkdown: `## 1. Conservative Forces & Generalized Energy Conservation
A force is **conservative** iff its work around any closed loop is zero ($\\oint \\vec{F}\\cdot d\\vec{r} = 0$), i.e., work is **path-independent** (gravity, elastic spring, electrostatics).
$$F_x = -\\frac{dU}{dx}$$
- **Equilibrium:** $dU/dx = 0$. **Stable:** $d^2U/dx^2 > 0$ (local minimum). **Unstable:** $d^2U/dx^2 < 0$ (local maximum).
- **Master Energy Equation (works WITH friction!):**
$$K_i + U_i + W_{\\text{nc}} = K_f + U_f$$
where $U_g = mgy$, $U_s = \\frac{1}{2}kx^2$, and $W_{\\text{fric}} = -f_k d < 0$.

## 2. Worked Examples

### Worked Example 1 — Block Dropped onto a Spring + Rough Incline
**Problem:** A $2.0\\,\\text{kg}$ block starts from rest at height $h = 3.0\\,\\text{m}$ on a **smooth** curved ramp, slides across a $2.5\\,\\text{m}$ **rough** flat section ($\\mu_k = 0.25$), and strikes a spring ($k = 400\\,\\text{N m}^{-1}$). Find (a) max spring compression $x$, and (b) whether the block slides back across the rough zone and how high it climbs.

**Solution:**
- **(a)** $U_i = mgh = 2.0(9.81)(3.0) = 58.86\\,\\text{J}$.
  Energy lost across rough patch: $W_f = -\\mu_k mg d = -0.25(2.0)(9.81)(2.5) = -12.26\\,\\text{J}$.
  At max compression ($v=0$):
  $$58.86 - 12.26 = \\frac{1}{2}kx^2 \\implies 46.60 = 200x^2 \\implies x = \\sqrt{0.233} = \\mathbf{0.483\\,\\text{m}}$$
- **(b) Return trip:** The spring releases all $46.60\\,\\text{J}$ back into the block. Crossing the rough patch again costs another $12.26\\,\\text{J}$:
  $$E_{\\text{ramp}} = 46.60 - 12.26 = 34.34\\,\\text{J} \\implies h' = \\frac{34.34}{(2.0)(9.81)} = \\mathbf{1.75\\,\\text{m}}$$

### Worked Example 2 — Potential Energy Curve Equilibrium Analysis
**Problem:** A particle moves under $U(x) = x^4 - 8x^2 + 10$ (joules, $x$ in metres). Find (a) $F(x)$, (b) all equilibrium positions and classify stability, and (c) turning points if total energy $E = 2.0\\,\\text{J}$.

**Solution:**
- **(a)** $F(x) = -\\dfrac{dU}{dx} = -4x^3 + 16x = 4x(4 - x^2)$.
- **(b)** $F(x) = 0 \\implies x = 0, \\pm 2.0\\,\\text{m}$. Second derivative: $U''(x) = 12x^2 - 16$:
  - $x = 0$: $U''(0) = -16 < 0 \\implies$ **unstable equilibrium** ($U = 10\\,\\text{J}$).
  - $x = \\pm 2$: $U''(\\pm 2) = +32 > 0 \\implies$ **stable equilibria** ($U = 16 - 32 + 10 = -6.0\\,\\text{J}$).
- **(c)** Set $U(x) = E = 2.0$: $x^4 - 8x^2 + 8 = 0 \\implies x^2 = \\dfrac{8 \\pm \\sqrt{64 - 32}}{2} = 4 \\pm 2\\sqrt{2} = 6.828$ or $1.172$.
  Turning points: **$\\mathbf{x = \\pm 1.08\\,\\text{m}, \\; \\pm 2.61\\,\\text{m}}$** (two symmetric potential wells!).

## 3. Common Mistakes & Exam Traps
1. **Setting $mgh = \\frac{1}{2}kx^2$ on a *vertical* spring drop without including the extra drop $x$:** When dropped onto a vertical spring, gravity drops by **$(h + x)$**, so $mg(h + x) = \\frac{1}{2}kx^2$!
2. **Omitting the minus sign in $F = -dU/dx$:** Force always points *downhill* on a potential energy graph.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A $0.50\\,\\text{kg}$ ball drops from $h = 2.0\\,\\text{m}$ above a vertical spring ($k = 500\\,\\text{N m}^{-1}$). Find max compression $x$.
   - *Solution:* $mg(2+x) = 250x^2 \\implies 250x^2 - 4.905x - 9.81 = 0 \\implies x = \\mathbf{0.208\\,\\text{m}}$.`,
    keyEquations: [
      { label: 'Energy Conservation with Friction', expression: 'K_i + U_i + W_{\\text{nc}} = K_f + U_f' },
      { label: 'Force from Potential', expression: 'F_x = -\\frac{dU}{dx}' },
      { label: 'Spring Potential Energy', expression: 'U_s = \\frac{1}{2}kx^2' },
    ],
    examTips: [
      'Always define your $y = 0$ datum clearly before writing $mgy$.',
      'For vertical spring drops, never forget the extra gravitational fall distance $x$ inside $mg(h + x)$!',
    ],
  },

  'phy101-t15': {
    estimatedMinutes: 45,
    objectives: [
      'Calculate linear momentum ($\\vec{p} = m\\vec{v}$) and impulse ($\\vec{J} = \\int\\vec{F}\\,dt = \\Delta\\vec{p}$), accounting strictly for vector signs.',
      'Solve variable-mass thrust problems (rockets, water jets hitting plates) using $F = \\dot{m}v$.',
      'Apply momentum conservation in 1D and 2D explosions and recoils.',
    ],
    fullNoteMarkdown: `## 1. Impulse, Momentum & Conservation
$$\\vec{p} = m\\vec{v}, \\qquad \\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\Delta\\vec{p} = m(\\vec{v}_f - \\vec{v}_i)$$
- **Conservation of Linear Momentum:** whenever $\\sum\\vec{F}_{\\text{ext}} = \\vec{0}$, $\\sum\\vec{p}_i = \\sum\\vec{p}_f$ (even when kinetic energy is NOT conserved!).
- **Tsiolkovsky Rocket Equation:** $v_f = v_i + v_{\\text{ex}}\\ln\\!\\left(\\dfrac{m_0}{m_f}\\right)$, thrust $F_{\\text{thrust}} = v_{\\text{ex}}\\left|\\dfrac{dm}{dt}\\right|$.
- **Jet hitting flat plate:** $F = \\rho A v^2$ (stops normally); $F = 2\\rho A v^2$ (reverses $180^\\circ$!).

## 2. Worked Examples

### Worked Example 1 — 2D Rebound Impulse & Average Force
**Problem:** A $0.20\\,\\text{kg}$ ball strikes a wall at $18\\,\\text{m s}^{-1}$ at $35^\\circ$ to the wall normal and rebounds symmetrically at $15\\,\\text{m s}^{-1}$ (same angle). Contact lasts $\\Delta t = 0.012\\,\\text{s}$. Compute the vector impulse $\\vec{J}$ and average force on the ball.

**Solution:**
Choose $+x$ **outward from the wall** (normal), $+y$ parallel to the wall:
- $v_{ix} = -18\\cos 35^\\circ = -14.74$, $v_{iy} = 18\\sin 35^\\circ = 10.32\\,\\text{m s}^{-1}$
- $v_{fx} = +15\\cos 35^\\circ = +12.29$, $v_{fy} = 15\\sin 35^\\circ = 8.60\\,\\text{m s}^{-1}$
- $\\Delta p_x = 0.20(12.29 - (-14.74)) = \\mathbf{+5.41\\,\\text{N s}}$
- $\\Delta p_y = 0.20(8.60 - 10.32) = \\mathbf{-0.34\\,\\text{N s}}$
- Magnitude: $|\\vec{J}| = \\sqrt{5.41^2 + (-0.34)^2} = \\mathbf{5.42\\,\\text{N s}}$; $F_{\\text{avg}} = 5.42/0.012 = \\mathbf{452\\,\\text{N}}$.

### Worked Example 2 — Rocket Burn & 3-Piece Explosion
**Problem:** A stationary rocket expels gas at $v_{\\text{ex}} = 2400\\,\\text{m s}^{-1}$. Starting at total mass $1200\\,\\text{kg}$ (fuel $= 900\\,\\text{kg}$), find the final speed in deep space after burning all fuel.

**Solution:**
$$v_f = v_{\\text{ex}}\\ln\\!\\left(\\frac{m_0}{m_f}\\right) = 2400\\ln\\!\\left(\\frac{1200}{300}\\right) = 2400\\ln 4 = 2400(1.3863) = \\mathbf{3327\\,\\text{m s}^{-1}}$$

## 3. Common Mistakes & Exam Traps
1. **Subtracting speeds without signs on rebound:** $\\Delta v = (+15) - (-18) = 33$, NOT $15 - 18 = -3$!
2. **Claiming momentum is conserved only in elastic collisions:** Momentum is conserved in **ALL** isolated collisions (elastic AND inelastic).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A fire hose delivers $12\\,\\text{kg s}^{-1}$ of water horizontally at $25\\,\\text{m s}^{-1}$ onto a vertical wall (no splash-back). Find the force on the wall.
   - *Solution:* $F = \\dot{m}v = 12 \\times 25 = \\mathbf{300\\,\\text{N}}$.`,
    keyEquations: [
      { label: 'Impulse–Momentum', expression: '\\vec{J} = \\int \\vec{F}\\,dt = m(\\vec{v}_f - \\vec{v}_i)' },
      { label: 'Rocket Equation', expression: '\\Delta v = v_{\\text{ex}}\\ln\\frac{m_0}{m_f}' },
      { label: 'Fluid Jet Force', expression: 'F = \\dot{m}\\,\\Delta v = \\rho A v^2' },
    ],
    examTips: [
      'Define an explicit $+x$ direction before writing rebound momentum differences so the minus sign is never dropped.',
      'Area under a Force–Time graph equals impulse $\\Delta p$, NOT work!',
    ],
  },
};
