import type { CourseCurriculum } from './types';

export const PHY101_CURRICULUM: CourseCurriculum = {
  courseId: 'phy-101',
  courseCode: 'PHY 101',
  title: 'General Physics (Mechanics)',
  provisionalNote: 'Provisional OAU 100-level outline (22 topics). Real uploaded PHY 101 PDFs mapped topic-by-topic (plus error-analysis PDF from PHY107); missing & partial topics completed deeply.',
  topics: [
    {
      id: 'phy101-t01',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 1,
      title: 'Introduction to Physics',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note provided.',
      estimatedMinutes: 15,
      slideRefs: [],
      objectives: ['Define physics and classify classical vs modern physics.', 'Explain the role of mathematical models and SI standards in measurement.'],
      fullNoteMarkdown: `## 1. Scope of Physics
**Physics** investigates matter, energy, space, and time — building quantitative laws verified by controlled experiment.
- **Classical Physics:** Mechanics, Thermodynamics, Optics, Acoustics, Electromagnetism.
- **Modern Physics:** Special/General Relativity, Quantum Mechanics, Nuclear & Solid-State Physics.

## 2. Scientific Modeling & Uncertainty
Every real measurement carries uncertainty. Scientific conclusions rely on **repeatable quantitative agreement** between mathematical prediction and calibrated instrumentation (see **PHY 107 Introduction and Error** reference PDF attached in Topic 2).`,
      keyEquations: [],
      examTips: ['Always report numerical physics answers with both **appropriate significant figures** and **SI units**.'],
    },
    {
      id: 'phy101-t02',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 2,
      title: 'Physical Quantities and Units',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Cross-referenced PHY 107 Introduction & Error PDF — expanded with complete SI table & prefixes.',
      estimatedMinutes: 20,
      slideRefs: [
        { filePath: '/uploads/PHY107/Introduction and Error.pdf', label: 'PHY 107: Introduction and Error Analysis', kind: 'pdf', sourceFolder: 'PHY107', isCrossFiled: true, summary: 'Covers measurement fundamentals, SI units, significant figures, and uncertainty propagation.' },
      ],
      objectives: ['List all 7 SI base quantities and units.', 'Convert fluently among metric prefixes ($10^{-12}$ to $10^{12}$).'],
      fullNoteMarkdown: `## 1. The Seven SI Base Quantities
| Quantity | SI Base Unit | Symbol | Dimension |
| :--- | :--- | :--- | :--- |
| Length | metre | $\\text{m}$ | $[L]$ |
| Mass | kilogram | $\\text{kg}$ | $[M]$ |
| Time | second | $\\text{s}$ | $[T]$ |
| Electric current | ampere | $\\text{A}$ | $[I]$ |
| Thermodynamic temperature | kelvin | $\\text{K}$ | $[\\Theta]$ |
| Amount of substance | mole | $\\text{mol}$ | $[N]$ |
| Luminous intensity | candela | $\\text{cd}$ | $[J]$ |

## 2. Common Derived Units
- **Force:** $1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$
- **Energy / Work:** $1\\,\\text{J} = 1\\,\\text{N}\\cdot\\text{m} = 1\\,\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$
- **Power:** $1\\,\\text{W} = 1\\,\\text{J}\\cdot\\text{s}^{-1}$
- **Pressure:** $1\\,\\text{Pa} = 1\\,\\text{N}\\cdot\\text{m}^{-2}$

## 3. Essential Prefixes
$\\text{p}(10^{-12}),\\; \\text{n}(10^{-9}),\\; \\mu(10^{-6}),\\; \\text{m}(10^{-3}),\\; \\text{c}(10^{-2}),\\; \\text{k}(10^{3}),\\; \\text{M}(10^{6}),\\; \\text{G}(10^{9}),\\; \\text{T}(10^{12})$.`,
      keyEquations: [],
      examTips: ['Convert $\\text{cm}^2 \\to \\text{m}^2$ by $\\times 10^{-4}$ and $\\text{cm}^3 \\to \\text{m}^3$ by $\\times 10^{-6}$!'],
    },
    {
      id: 'phy101-t03',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 3,
      title: 'Dimensions and Dimensional Analysis',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete deep textbook note with worked derivation.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Check homogeneity of physical equations using dimensions.', 'Derive empirical power-law relations by equating exponents of $M, L, T$.'],
      fullNoteMarkdown: `## 1. Principle of Dimensional Homogeneity
In any valid physical equation, **every added/subtracted term and both sides of \`=\` must share identical dimensions** in $[M]^a [L]^b [T]^c$.

## 2. Worked Example: Deriving the Simple Pendulum Period
Assume $T = k\\, m^a L^b g^c$ where $k$ is dimensionless. Find $a, b, c$.

**Solution:**
$$[T^1] = [M]^a [L]^b ([LT^{-2}])^c = [M]^a [L]^{b+c} [T]^{-2c}$$
Equate exponents:
- $M$: $a = 0$ (independent of mass!)
- $T$: $-2c = 1 \\implies c = -\\frac{1}{2}$
- $L$: $b + c = 0 \\implies b = +\\frac{1}{2}$

Therefore:
$$T = k \\sqrt{\\frac{L}{g}} \\qquad (k = 2\\pi\\text{ from calculus})$$

## 3. Limitations
Dimensional analysis **cannot** determine dimensionless constants ($2\\pi, \\frac{1}{2}$), distinguish $\\sin\\theta$ from $\\cos\\theta$, or derive sums of terms with different physical forms.`,
      keyEquations: [
        { label: 'Force Dimension', expression: '[F] = [MLT^{-2}]' },
        { label: 'Universal Gravity $G$', expression: '[G] = [M^{-1}L^3T^{-2}]' },
      ],
      examTips: ['Dimensional consistency is **necessary** but **not sufficient** to guarantee a formula is physically exact.'],
    },
    {
      id: 'phy101-t04',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 4,
      title: 'Scalars and Vectors',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No PHY 101 slide uploaded — complete note provided (see also MTH 103 Vector notes).',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Distinguish scalar and vector physical quantities.', 'Write vectors in unit-vector notation $\\hat{i}, \\hat{j}, \\hat{k}$.'],
      fullNoteMarkdown: `## 1. Scalars vs. Vectors in Physics
| Type | Definition | Physics Examples |
| :--- | :--- | :--- |
| **Scalar** | Magnitude only (with units) | Distance, speed, mass, time, temperature, energy, power, work |
| **Vector** | Magnitude **and** direction | Displacement, velocity, acceleration, force, momentum, torque, electric field |

## 2. Position & Magnitude
For $\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}$:
$$|\\vec{A}| = \\sqrt{A_x^2 + A_y^2 + A_z^2}, \\qquad \\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|}$$`,
      keyEquations: [{ label: 'Vector Magnitude', expression: '|\\vec{A}| = \\sqrt{A_x^2 + A_y^2 + A_z^2}' }],
      examTips: ['Speed is a **scalar**; velocity is a **vector** (uniform circular motion has constant speed but changing velocity!).'],
    },
    {
      id: 'phy101-t05',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 5,
      title: 'Vector Addition and Resolution',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No PHY 101 slide uploaded — complete deep note with worked resultant calculation.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Resolve forces/velocities into orthogonal $x$ and $y$ components.', 'Compute resultant magnitude and direction of multiple coplanar vectors.'],
      fullNoteMarkdown: `## 1. Component Resolution
A vector of magnitude $F$ at angle $\\theta$ above the $+x$ axis resolves into:
$$F_x = F\\cos\\theta, \\qquad F_y = F\\sin\\theta$$

## 2. Resultant of Multiple Vectors
$$R_x = \\sum F_x, \\quad R_y = \\sum F_y, \\quad R = \\sqrt{R_x^2 + R_y^2}, \\quad \\theta = \\tan^{-1}\\!\\left(\\frac{R_y}{R_x}\\right)$$
*(Check the quadrant of $(R_x, R_y)$ before finalizing $\\theta$!)*

## 3. Worked Example
Two forces act at a point: $F_1 = 10\\,\\text{N}$ east ($0^\\circ$) and $F_2 = 10\\,\\text{N}$ at $60^\\circ$ north of east.
- $R_x = 10 + 10\\cos 60^\\circ = 10 + 5 = 15\\,\\text{N}$
- $R_y = 0 + 10\\sin 60^\\circ = 5\\sqrt{3} \\approx 8.66\\,\\text{N}$
- $R = \\sqrt{15^2 + 8.66^2} = \\sqrt{300} \\approx 17.32\\,\\text{N}$ at $\\theta = \\tan^{-1}(8.66/15) = 30^\\circ$ north of east.`,
      keyEquations: [
        { label: 'Resultant Magnitude', expression: 'R = \\sqrt{R_x^2 + R_y^2}' },
        { label: 'Law of Cosines Resultant', expression: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\phi}', note: '$\\phi$ is the angle between tail-to-tail vectors $\\vec{A}$ and $\\vec{B}$.' },
      ],
      examTips: ['Always verify the **quadrant** of $(R_x, R_y)$ when reading $\\tan^{-1}(R_y/R_x)$ from a calculator!'],
    },
    {
      id: 'phy101-t06',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 6,
      title: 'Motion in One Dimension',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete SUVAT & motion-graph textbook note.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Apply the four SUVAT constant-acceleration equations.', 'Interpret $x$–$t$, $v$–$t$, and $a$–$t$ graphs.'],
      fullNoteMarkdown: `## 1. Kinematic Definitions
$$v = \\frac{dx}{dt}, \\qquad a = \\frac{dv}{dt} = \\frac{d^2 x}{dt^2}$$

## 2. Constant Acceleration (SUVAT) Equations
| Equation | Missing Variable | Best Used When... |
| :--- | :--- | :--- |
| $v = u + at$ | $s$ | Displacement is not given/asked |
| $s = ut + \\frac{1}{2}at^2$ | $v$ | Final velocity is unknown |
| $v^2 = u^2 + 2as$ | $t$ | Time is unknown |
| $s = \\frac{1}{2}(u+v)t$ | $a$ | Acceleration is unknown |

## 3. Graph Rules
- **Slope of $x$–$t$ graph** = velocity $v$.
- **Slope of $v$–$t$ graph** = acceleration $a$.
- **Area under $v$–$t$ graph** = displacement $\\Delta x$.
- **Area under $a$–$t$ graph** = change in velocity $\\Delta v$.`,
      keyEquations: [
        { label: 'Velocity–Displacement', expression: 'v^2 = u^2 + 2as' },
        { label: 'Displacement', expression: 's = ut + \\frac{1}{2}at^2' },
      ],
      examTips: ['In free fall (taking upward positive), set $a = -g = -9.81\\,\\text{m/s}^2$ everywhere — at the peak, $v = 0$ but $a = -g$!'],
    },
    {
      id: 'phy101-t07',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 7,
      title: 'Motion in Two Dimensions',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete note with independence of orthogonal motion.',
      estimatedMinutes: 20,
      slideRefs: [],
      objectives: ['Analyze independent $x$ and $y$ kinematics in vector form.', 'Solve relative velocity problems in 2D.'],
      fullNoteMarkdown: `## 1. Position, Velocity & Acceleration Vectors
$$\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}, \\quad \\vec{v}(t) = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j}, \\quad \\vec{a}(t) = \\frac{dv_x}{dt}\\hat{i} + \\frac{dv_y}{dt}\\hat{j}$$
For constant acceleration $\\vec{a}$:
$$\\vec{r} = \\vec{r}_0 + \\vec{u}t + \\frac{1}{2}\\vec{a}t^2, \\qquad \\vec{v} = \\vec{u} + \\vec{a}t$$

## 2. Relative Velocity
The velocity of object $A$ relative to observer $B$ is:
$$\\vec{v}_{A/B} = \\vec{v}_A - \\vec{v}_B$$`,
      keyEquations: [{ label: 'Relative Velocity', expression: '\\vec{v}_{A/B} = \\vec{v}_A - \\vec{v}_B' }],
      examTips: ['Horizontal and vertical motions share ONLY one variable: **time $t$**.'],
    },
    {
      id: 'phy101-t08',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 8,
      title: 'Projectile Motion',
      coverageStatus: 'full_note_generated',
      coverageNote: 'No slide uploaded — complete derivations and worked numerical example.',
      estimatedMinutes: 25,
      slideRefs: [],
      objectives: ['Derive time of flight, maximum height, range, and trajectory equation.', 'Solve both level-ground and cliff-launch problems.'],
      fullNoteMarkdown: `## 1. Core Projectile Formulas (Level Launch, No Drag)
Initial components: $u_x = u\\cos\\theta$, $u_y = u\\sin\\theta$; accelerations: $a_x = 0$, $a_y = -g$.

| Quantity | Formula | Condition |
| :--- | :--- | :--- |
| Time to Peak | $t_p = \\dfrac{u\\sin\\theta}{g}$ | $v_y = 0$ |
| Total Time of Flight | $T = \\dfrac{2u\\sin\\theta}{g}$ | Level landing ($y = 0$) |
| Maximum Height | $H = \\dfrac{u^2\\sin^2\\theta}{2g}$ | Occurs at $t = T/2$ |
| Horizontal Range | $R = \\dfrac{u^2\\sin 2\\theta}{g}$ | Max at $\\theta = 45^\\circ$ |
| Trajectory Equation | $y = x\\tan\\theta - \\dfrac{gx^2}{2u^2\\cos^2\\theta}$ | Parabola! |

## 2. Worked Example
A ball is kicked at $u = 20\\,\\text{m/s}$ at $\\theta = 30^\\circ$ ($g = 10\\,\\text{m/s}^2$).
- $T = \\frac{2(20)(0.5)}{10} = 2.0\\,\\text{s}$
- $H = \\frac{400(0.25)}{20} = 5.0\\,\\text{m}$
- $R = \\frac{400\\sin 60^\\circ}{10} = 40(0.866) = 34.6\\,\\text{m}$.`,
      keyEquations: [
        { label: 'Horizontal Range', expression: 'R = \\frac{u^2\\sin 2\\theta}{g}' },
        { label: 'Maximum Height', expression: 'H = \\frac{u^2\\sin^2\\theta}{2g}' },
      ],
      examTips: ['Complementary angles $\\theta$ and $90^\\circ - \\theta$ achieve the **exact same range $R$**!'],
    },
    {
      id: 'phy101-t09',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 9,
      title: 'Newton’s Laws of Motion',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to real Force and Motion 1a & 1b lecture PDFs + concise summary.',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/Force and Motion 1a.pdf', label: 'Force and Motion 1a', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Newton’s laws of motion, inertia, mass, and free-body diagrams.' },
        { filePath: '/uploads/PHY101/Force and Motion 1b.pdf', label: 'Force and Motion 1b', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Applications of Newton’s second and third laws.' },
      ],
      objectives: ['State all three laws precisely.', 'Construct accurate free-body diagrams for connected masses, elevators, and inclines.'],
      fullNoteMarkdown: `## 1. The Three Laws
1. **First Law (Inertia):** A body remains at rest or constant velocity unless acted upon by a net external force ($\\sum \\vec{F} = \\vec{0} \\implies \\vec{a} = \\vec{0}$).
2. **Second Law:** Net force equals rate of change of momentum: $\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$ (constant mass).
3. **Third Law (Action–Reaction):** $\\vec{F}_{AB} = -\\vec{F}_{BA}$ — equal magnitude, opposite direction, acting on **different** bodies!

## 2. Apparent Weight in an Elevator
- Accelerating **up** at $a$: $N = m(g + a)$ (feels heavier).
- Accelerating **down** at $a$: $N = m(g - a)$ (feels lighter).
- Free fall ($a = g$): $N = 0$ (weightlessness).`,
      keyEquations: [{ label: 'Newton’s 2nd Law', expression: '\\sum \\vec{F} = m\\vec{a} = \\frac{d\\vec{p}}{dt}' }],
      examTips: ['Action and reaction NEVER cancel each other because they act on **two separate objects**!'],
    },
    {
      id: 'phy101-t10',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 10,
      title: 'Forces and Equilibrium',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Force and Motion 2a PDF + expanded equilibrium summary.',
      estimatedMinutes: 20,
      slideRefs: [
        { filePath: '/uploads/PHY101/Force and Motion 2a.pdf', label: 'Force and Motion 2a', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Equilibrium, tension, normal force, and inclined plane dynamics.' },
      ],
      objectives: ['Apply translational and rotational equilibrium conditions.', 'Resolve weight along an inclined plane ($mg\\sin\\theta$, $mg\\cos\\theta$).'],
      fullNoteMarkdown: `## 1. Conditions of Equilibrium
- **Translational:** $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum F_z = 0$.
- **Rotational:** $\\sum \\tau = 0$ about any chosen pivot.

## 2. Inclined Plane Resolution (Angle $\\theta$)
- Parallel to plane (downhill): $W_\\parallel = mg\\sin\\theta$.
- Perpendicular to plane: $W_\\perp = mg\\cos\\theta$ (balances normal force $N = mg\\cos\\theta$ when no other vertical forces exist).

## 3. Lami’s Theorem (Three Concurrent Coplanar Forces)
$$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$$`,
      keyEquations: [{ label: 'Incline Weight Components', expression: 'W_\\parallel = mg\\sin\\theta,\\quad N = mg\\cos\\theta' }],
      examTips: ['Always tilt your axes parallel and perpendicular to an inclined plane to simplify equations dramatically.'],
    },
    {
      id: 'phy101-t11',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 11,
      title: 'Friction',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Force and Motion 2b PDF + worked static/kinetic comparison.',
      estimatedMinutes: 20,
      slideRefs: [
        { filePath: '/uploads/PHY101/Force and Motion 2b.pdf', label: 'Force and Motion 2b', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Static friction, kinetic friction, drag forces, and uniform circular motion.' },
      ],
      objectives: ['Distinguish static ($f_s \\le \\mu_s N$) and kinetic ($f_k = \\mu_k N$) friction.', 'Compute angle of repose ($\\tan\\theta_s = \\mu_s$).'],
      fullNoteMarkdown: `## 1. Static vs. Kinetic Friction
| Type | Formula | Behavior |
| :--- | :--- | :--- |
| **Static Friction** | $0 \\le f_s \\le \\mu_s N$ | Self-adjusts to prevent slipping; peak at $f_{s,\\max} = \\mu_s N$ |
| **Kinetic Friction** | $f_k = \\mu_k N$ | Opposes active sliding; generally $\\mu_k < \\mu_s$ |

## 2. Angle of Repose
A block on a rough incline just begins to slide when:
$$mg\\sin\\theta_s = \\mu_s mg\\cos\\theta_s \\implies \\mu_s = \\tan\\theta_s$$`,
      keyEquations: [{ label: 'Friction Laws', expression: 'f_s \\le \\mu_s N,\\quad f_k = \\mu_k N' }],
      examTips: ['Do NOT automatically substitute $f_s = \\mu_s N$ unless the problem says the object is *on the verge of slipping*!'],
    },
    {
      id: 'phy101-t12',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 12,
      title: 'Circular Motion',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Covered in Force and Motion 2b PDF — expanded with banked curve & vertical circle.',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/Force and Motion 2b.pdf', label: 'Force and Motion 2b (Circular Motion section)', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Includes centripetal force and uniform circular motion applications.' },
      ],
      objectives: ['Calculate centripetal acceleration and force.', 'Analyze flat and banked curves plus vertical circular motion.'],
      fullNoteMarkdown: `## 1. Centripetal Kinematics & Dynamics
$$v = r\\omega, \\qquad a_c = \\frac{v^2}{r} = r\\omega^2, \\qquad F_c = \\frac{mv^2}{r} = mr\\omega^2$$
Centripetal force is **always directed toward the center** and is supplied by tension, gravity, friction, or normal force (it is NOT a new fundamental force!).

## 2. Curve Banking Equations
- **Flat rough road (max speed):** $v_{\\max} = \\sqrt{\\mu_s r g}$.
- **Frictionless banked curve (ideal angle $\\theta$):** $\\tan\\theta = \\dfrac{v^2}{rg}$.
- **Minimum speed at top of vertical circle:** $v_{\\min} = \\sqrt{rg}$ (where tension $T \\to 0$).`,
      keyEquations: [
        { label: 'Centripetal Force', expression: 'F_c = \\frac{mv^2}{r} = mr\\omega^2' },
        { label: 'Banked Road', expression: '\\tan\\theta = \\frac{v^2}{rg}' },
      ],
      examTips: ['Never draw a separate outward "centrifugal force" arrow on an inertial-frame free-body diagram!'],
    },
    {
      id: 'phy101-t13',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 13,
      title: 'Work, Energy and Power',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'Mapped to Potential Energy & Conservation PDF — expanded with Work-Energy Theorem.',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/Potential Energy and Conservation of Energy.pdf', label: 'Potential Energy and Conservation of Energy', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Work, conservative forces, kinetic/potential energy, and power.' },
      ],
      objectives: ['Compute work for constant and variable forces.', 'Apply the Work–Energy Theorem and instantaneous power $P = \\vec{F}\\cdot\\vec{v}$.'],
      fullNoteMarkdown: `## 1. Core Equations
| Concept | Formula | Notes |
| :--- | :--- | :--- |
| Constant-Force Work | $W = \\vec{F}\\cdot\\vec{s} = Fs\\cos\\theta$ | Zero when $\\theta = 90^\\circ$ |
| Variable-Force Work | $W = \\int_{x_1}^{x_2} F(x)\\,dx$ | Area under $F$–$x$ graph |
| Kinetic Energy | $K = \\frac{1}{2}mv^2$ | Always $\\ge 0$ |
| Work–Energy Theorem | $W_{\\text{net}} = \\Delta K = K_f - K_i$ | True for ALL forces |
| Average / Instant Power | $P = \\frac{W}{t} = \\vec{F}\\cdot\\vec{v}$ | $1\\,\\text{W} = 1\\,\\text{J/s}$ |`,
      keyEquations: [{ label: 'Work–Energy Theorem', expression: 'W_{\\text{net}} = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2' }],
      examTips: ['Static friction or normal force on a flat floor does **zero work** when perpendicular to displacement.'],
    },
    {
      id: 'phy101-t14',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 14,
      title: 'Conservation of Energy',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Potential Energy and Conservation of Energy PDF.',
      estimatedMinutes: 20,
      slideRefs: [
        { filePath: '/uploads/PHY101/Potential Energy and Conservation of Energy.pdf', label: 'Potential Energy and Conservation of Energy', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Gravitational/elastic potential energy, conservation, and dissipative work.' },
      ],
      objectives: ['Apply $K_i + U_i = K_f + U_f$ for conservative systems and include $W_{\\text{nc}}$ when friction acts.'],
      fullNoteMarkdown: `## 1. Potential Energy Forms
- **Gravitational (near Earth):** $U_g = mgh$.
- **Elastic Spring:** $U_s = \\frac{1}{2}kx^2$.

## 2. Conservation Principle
- **Without friction (conservative only):** $K_i + U_i = K_f + U_f$.
- **With friction/drag:** $K_i + U_i + W_{\\text{nc}} = K_f + U_f$ (where $W_{\\text{friction}} = -f_k d < 0$).`,
      keyEquations: [{ label: 'Mechanical Energy Conservation', expression: 'K_i + U_i = K_f + U_f' }],
      examTips: ['Choose your $h = 0$ reference datum at the **lowest point** of the motion to avoid negative potential energies.'],
    },
    {
      id: 'phy101-t15',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 15,
      title: 'Linear Momentum',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Center of Mass and Linear Momentum PDF.',
      estimatedMinutes: 20,
      slideRefs: [
        { filePath: '/uploads/PHY101/Center of mass and linear Momentum.pdf', label: 'Center of Mass and Linear Momentum', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Impulse, linear momentum, conservation laws, and center of mass.' },
      ],
      objectives: ['Relate impulse to momentum change and apply conservation of linear momentum.'],
      fullNoteMarkdown: `## 1. Momentum & Impulse
$$\\vec{p} = m\\vec{v}, \\qquad \\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\vec{F}_{\\text{avg}}\\Delta t = \\Delta \\vec{p}$$
Airbags and crumple zones extend **$\\Delta t$** to dramatically reduce peak impact force $\\vec{F}_{\\text{avg}} = \\Delta p / \\Delta t$.`,
      keyEquations: [{ label: 'Impulse–Momentum', expression: '\\vec{J} = \\vec{F}_{\\text{avg}}\\Delta t = m(\\vec{v} - \\vec{u})' }],
      examTips: ['Momentum is a **vector** — always assign positive/negative directions before substituting velocities!'],
    },
    {
      id: 'phy101-t16',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 16,
      title: 'Collisions',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Center of Mass and Linear Momentum PDF + restitution matrix.',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/Center of mass and linear Momentum.pdf', label: 'Center of Mass and Linear Momentum (Collisions)', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Elastic, inelastic, and completely inelastic collisions in 1D/2D.' },
      ],
      objectives: ['Classify elastic, inelastic, and perfectly inelastic collisions.', 'Apply coefficient of restitution $e$.'],
      fullNoteMarkdown: `## 1. Collision Classification Matrix
| Collision Type | Momentum Conserved? | Kinetic Energy Conserved? | Restitution $e$ |
| :--- | :--- | :--- | :--- |
| **Elastic** | Yes | **Yes** | $e = 1$ |
| **Inelastic** | Yes | No (lost to heat/sound/deformation) | $0 < e < 1$ |
| **Perfectly Inelastic** | Yes | Maximum KE lost (bodies stick) | $e = 0$ |

$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2, \\qquad e = \\frac{v_2 - v_1}{u_1 - u_2}$$`,
      keyEquations: [{ label: 'Coefficient of Restitution', expression: 'e = \\frac{v_2 - v_1}{u_1 - u_2}' }],
      examTips: ['Momentum is conserved in **every** isolated collision; kinetic energy is conserved **only** when elastic!'],
    },
    {
      id: 'phy101-t17',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 17,
      title: 'Centre of Mass',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Center of Mass and Linear Momentum PDF.',
      estimatedMinutes: 20,
      slideRefs: [
        { filePath: '/uploads/PHY101/Center of mass and linear Momentum.pdf', label: 'Center of Mass and Linear Momentum', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Discrete and continuous center of mass formulas and motion.' },
      ],
      objectives: ['Calculate the center of mass of discrete particle systems and symmetric shapes.'],
      fullNoteMarkdown: `## 1. Discrete & Continuous Formulas
$$\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i} = \\frac{1}{M}\\int \\vec{r}\\,dm$$
Internal forces cannot accelerate the center of mass: $\\sum \\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}$.`,
      keyEquations: [{ label: 'Center of Mass', expression: 'x_{\\text{cm}} = \\frac{\\sum m_i x_i}{\\sum m_i}' }],
      examTips: ['If no net external force acts, the **velocity of the center of mass remains constant** even during explosions!'],
    },
    {
      id: 'phy101-t18',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 18,
      title: 'Rotational Motion',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to Rotation.pdf.',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/Rotation.pdf', label: 'Rotation (Kinematics, Torque & Rolling)', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Angular kinematics, torque, rotational energy, and angular momentum.' },
      ],
      objectives: ['Map linear variables ($x, v, a, m, F$) to rotational analogues ($\\theta, \\omega, \\alpha, I, \\tau$).'],
      fullNoteMarkdown: `## 1. Linear ↔ Rotational Analogy Table
| Linear | Rotational | Bridge Relation |
| :--- | :--- | :--- |
| Displacement $s$ | Angle $\\theta$ (rad) | $s = r\\theta$ |
| Velocity $v$ | Angular velocity $\\omega$ | $v = r\\omega$ |
| Acceleration $a$ | Angular accel. $\\alpha$ | $a_t = r\\alpha$ |
| Mass $m$ | Moment of Inertia $I$ | $I = \\sum m_i r_i^2$ |
| Force $F$ | Torque $\\tau$ | $\\tau = rF\\sin\\phi = I\\alpha$ |
| Kinetic Energy $\\frac{1}{2}mv^2$ | $\\frac{1}{2}I\\omega^2$ | Rolling: $\\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$ |`,
      keyEquations: [{ label: 'Torque', expression: '\\tau = rF\\sin\\phi = I\\alpha' }],
      examTips: ['Always convert RPM to rad/s via $\\omega = \\frac{2\\pi N}{60}$ before substituting into formulas!'],
    },
    {
      id: 'phy101-t19',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 19,
      title: 'Moment of Inertia',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped to Rotation.pdf + standard rigid-body table & parallel-axis theorem.',
      estimatedMinutes: 20,
      slideRefs: [
        { filePath: '/uploads/PHY101/Rotation.pdf', label: 'Rotation (Moment of Inertia)', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Covers moment of inertia calculations and parallel-axis theorem.' },
      ],
      objectives: ['Recall $I$ for standard shapes and apply the Parallel-Axis Theorem.'],
      fullNoteMarkdown: `## 1. Standard Moments of Inertia (about Center of Mass)
| Rigid Body | Formula for $I_{\\text{cm}}$ |
| :--- | :--- |
| Thin Hoop / Ring (radius $R$) | $MR^2$ |
| Solid Cylinder / Disk (radius $R$) | $\\frac{1}{2}MR^2$ |
| Solid Sphere (radius $R$) | $\\frac{2}{5}MR^2$ |
| Hollow Spherical Shell | $\\frac{2}{3}MR^2$ |
| Thin Rod (center, length $L$) | $\\frac{1}{12}ML^2$ *(end: $\\frac{1}{3}ML^2$)* |

## 2. Parallel-Axis Theorem
$$I = I_{\\text{cm}} + Md^2$$`,
      keyEquations: [{ label: 'Parallel-Axis Theorem', expression: 'I = I_{\\text{cm}} + Md^2' }],
      examTips: ['In a ramp race, the object with the **smallest $I/(MR^2)$** rolls down fastest: Solid sphere ($2/5$) beats disk ($1/2$) beats hoop ($1$)!'],
    },
    {
      id: 'phy101-t20',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 20,
      title: 'Simple Harmonic Motion',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to chapter15-oscillations.pdf.',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/chapter15-oscillations.pdf', label: 'Chapter 15: Oscillations (SHM)', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Comprehensive SHM lectures covering mass-spring, pendulum, energy, and damping.' },
      ],
      objectives: ['Apply $a = -\\omega^2 x$, period formulas for mass-spring & pendulum, and energy exchange.'],
      fullNoteMarkdown: `## 1. Defining Equation & Solutions
$$a = \\frac{d^2 x}{dt^2} = -\\omega^2 x, \\qquad x(t) = A\\cos(\\omega t + \\phi), \\qquad v = \\pm\\omega\\sqrt{A^2 - x^2}$$

| System | Period $T$ | Total Energy $E$ |
| :--- | :--- | :--- |
| Mass–Spring | $T = 2\\pi\\sqrt{\\frac{m}{k}}$ | $\\frac{1}{2}kA^2$ |
| Simple Pendulum | $T = 2\\pi\\sqrt{\\frac{L}{g}}$ | $mgL(1 - \\cos\\theta_{\\max})$ |`,
      keyEquations: [{ label: 'SHM Acceleration', expression: 'a = -\\omega^2 x' }],
      examTips: ['At equilibrium ($x=0$): speed & KE are **maximum**, acceleration is **zero**. At extremes ($x=\\pm A$): speed is **zero**, acceleration & PE are **maximum**.'],
    },
    {
      id: 'phy101-t21',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 21,
      title: 'Gravitation',
      coverageStatus: 'slides_complete',
      coverageNote: 'Mapped directly to all 3 uploaded Gravitation lecture PDFs (2, 3, 4).',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/Gravitation 2.pdf', label: 'Gravitation 2', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Newton’s law of universal gravitation and gravitational field.' },
        { filePath: '/uploads/PHY101/Gravitation 3.pdf', label: 'Gravitation 3', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Gravitational potential energy, escape velocity, and orbital speed.' },
        { filePath: '/uploads/PHY101/Gravitation 4.pdf', label: 'Gravitation 4', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Kepler’s laws of planetary motion and satellites.' },
      ],
      objectives: ['Apply Newton’s universal law of gravitation, escape speed, orbital velocity, and Kepler’s Third Law.'],
      fullNoteMarkdown: `## 1. Core Gravitation Laws
$$F = \\frac{GMm}{r^2}, \\qquad g = \\frac{GM}{r^2}, \\qquad U = -\\frac{GMm}{r}$$
- **Circular Orbital Speed:** $v_{\\text{orb}} = \\sqrt{\\dfrac{GM}{r}}$
- **Escape Speed:** $v_{\\text{esc}} = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\,\\text{km/s}$ (Earth)
- **Kepler’s Third Law:** $T^2 = \\dfrac{4\\pi^2}{GM}r^3 \\implies T^2 \\propto r^3$.`,
      keyEquations: [
        { label: 'Universal Gravitation', expression: 'F = \\frac{GMm}{r^2}', note: '$G = 6.674 \\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2\\cdot\\text{kg}^{-2}$.' },
        { label: 'Escape Velocity', expression: 'v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}' },
      ],
      examTips: ['Escape speed is **independent of the projectile’s mass** and equals $\\sqrt{2}\\times$ circular surface orbital speed!'],
    },
    {
      id: 'phy101-t22',
      courseId: 'phy-101',
      courseCode: 'PHY 101',
      orderIndex: 22,
      title: 'Elasticity',
      coverageStatus: 'slides_partial_expanded',
      coverageNote: 'No dedicated elasticity PDF (Fluids 2 & 4 attached as related properties-of-matter slides) — complete elasticity textbook note provided.',
      estimatedMinutes: 25,
      slideRefs: [
        { filePath: '/uploads/PHY101/Fluids 2.pdf', label: 'Fluids 2 (Properties of Matter)', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Companion properties-of-matter lecture PDF (pressure & fluid statics).' },
        { filePath: '/uploads/PHY101/Fluids 4.pdf', label: 'Fluids 4 (Properties of Matter)', kind: 'pdf', sourceFolder: 'PHY101', summary: 'Companion properties-of-matter lecture PDF (fluid dynamics).' },
      ],
      objectives: ['Compute Young’s, Shear, and Bulk moduli plus elastic strain energy.', 'Apply Hooke’s law ($F = kx$) to springs and stretched wires.'],
      fullNoteMarkdown: `## 1. Elastic Moduli Table
| Modulus | Stress / Strain | Formula |
| :--- | :--- | :--- |
| **Young’s Modulus ($E$ or $Y$)** | Tensile stress / tensile strain | $E = \\dfrac{F/A}{\\Delta L/L_0} = \\dfrac{FL_0}{A\\Delta L}$ |
| **Shear Modulus ($G$)** | Shear stress / shear strain | $G = \\dfrac{F_\\parallel/A}{\\Delta x/h}$ |
| **Bulk Modulus ($B$)** | Pressure change / volumetric strain | $B = -\\dfrac{\\Delta P}{\\Delta V/V_0}$ |

## 2. Elastic Strain Energy
$$U = \\frac{1}{2}Fe = \\frac{1}{2}ke^2, \\qquad u = \\frac{U}{\\text{Volume}} = \\frac{1}{2}\\sigma\\varepsilon = \\frac{\\sigma^2}{2E}$$

## 3. Worked Example
A steel wire of length $L = 2.0\\,\\text{m}$, cross-sectional area $A = 1.0 \\times 10^{-6}\\,\\text{m}^2$, and $E = 2.0 \\times 10^{11}\\,\\text{Pa}$ carries a load $F = 200\\,\\text{N}$.
$$\\Delta L = \\frac{FL}{AE} = \\frac{200 \\times 2.0}{(10^{-6})(2.0 \\times 10^{11})} = 2.0 \\times 10^{-3}\\,\\text{m} = 2.0\\,\\text{mm}$$`,
      keyEquations: [
        { label: 'Young’s Modulus', expression: 'E = \\frac{FL_0}{A\\Delta L}' },
        { label: 'Elastic Energy Density', expression: 'u = \\frac{1}{2}\\sigma\\varepsilon' },
      ],
      examTips: ['Strain energy density equals the **area under the stress–strain curve**.'],
    },
  ],
};
