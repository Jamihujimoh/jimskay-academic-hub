import type { DeepTopicNote } from './mth101_part1';

export const PHY101_DEEP_PART3: Record<string, DeepTopicNote> = {
  'phy101-t16': {
    estimatedMinutes: 55,
    objectives: [
      'Classify collisions using the coefficient of restitution $e = (v_2 - v_1)/(u_1 - u_2)$ into elastic ($e=1$), partially inelastic ($0<e<1$), and perfectly inelastic ($e=0$).',
      'Solve 1D elastic collisions, ballistic pendulum problems, and 2D oblique glancing collisions.',
      'Calculate exact kinetic energy lost as heat/sound/deformation.',
    ],
    fullNoteMarkdown: `## 1. Collision Classification Matrix
In ALL isolated collisions, **momentum is conserved** ($m_1\\vec{u}_1 + m_2\\vec{u}_2 = m_1\\vec{v}_1 + m_2\\vec{v}_2$).

| Type | Restitution ($e$) | Kinetic Energy | Final Velocities |
| :--- | :---: | :---: | :--- |
| **Elastic** | $e = 1$ | **Conserved** ($\\Delta K = 0$) | $u_1 - u_2 = v_2 - v_1$ |
| **Partially Inelastic** | $0 < e < 1$ | Partially lost | $v_2 - v_1 = e(u_1 - u_2)$ |
| **Perfectly Inelastic** | $e = 0$ | **Max possible loss** | Stick together: $v = \\dfrac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$ |

For any **1D elastic collision**:
$$v_1 = \\frac{m_1 - m_2}{m_1 + m_2}u_1 + \\frac{2m_2}{m_1 + m_2}u_2, \\qquad v_2 = \\frac{2m_1}{m_1 + m_2}u_1 + \\frac{m_2 - m_1}{m_1 + m_2}u_2$$
*(Special case: if $m_1 = m_2$, the two bodies **swap velocities exactly**!)*

## 2. Worked Examples

### Worked Example 1 — Partially Inelastic Collision ($e = 0.60$)
**Problem:** A $2.0\\,\\text{kg}$ trolley moving at $+6.0\\,\\text{m s}^{-1}$ collides head-on with a $3.0\\,\\text{kg}$ trolley moving at $-4.0\\,\\text{m s}^{-1}$ with coefficient of restitution $e = 0.60$. Find $v_1, v_2$, and the percentage of kinetic energy lost.

**Solution:**
1. **Momentum:** $2(6) + 3(-4) = 0 \\implies 2v_1 + 3v_2 = 0$.
2. **Restitution:** $v_2 - v_1 = e(u_1 - u_2) = 0.60[6 - (-4)] = 6.0$.
3. Substitute $v_1 = v_2 - 6.0$:
   $$2(v_2 - 6.0) + 3v_2 = 0 \\implies 5v_2 = 12.0 \\implies \\mathbf{v_2 = +2.40\\,\\text{m s}^{-1}}, \\quad \\mathbf{v_1 = -3.60\\,\\text{m s}^{-1}}$$
4. **Energy loss:**
   - $K_i = \\frac{1}{2}(2)(36) + \\frac{1}{2}(3)(16) = 36 + 24 = 60.0\\,\\text{J}$.
   - $K_f = \\frac{1}{2}(2)(12.96) + \\frac{1}{2}(3)(5.76) = 12.96 + 8.64 = 21.6\\,\\text{J}$.
   - Loss: $60.0 - 21.6 = \\mathbf{38.4\\,\\text{J}}$ (**$\\mathbf{64.0\\%}$** lost — check formula $(1 - e^2) = 0.64$ because total momentum $= 0$ $\\checkmark$!).

### Worked Example 2 — Ballistic Pendulum (Two-Stage Problem!)
**Problem:** A $12\\,\\text{g}$ bullet embeds in a $2.50\\,\\text{kg}$ wooden pendulum bob, which swings up by height $h = 18.0\\,\\text{cm}$. Find the bullet's initial speed $u$ and the fraction of KE lost during embedding.

**Solution:**
1. **Stage 2 (swing — energy conserved):** $v = \\sqrt{2gh} = \\sqrt{2(9.81)(0.180)} = \\mathbf{1.879\\,\\text{m s}^{-1}}$.
2. **Stage 1 (collision — momentum conserved):**
   $$u = \\frac{m + M}{m}\\,v = \\frac{2.512}{0.012}(1.879) = \\mathbf{393\\,\\text{m s}^{-1}}$$
3. **Fraction of KE lost:** $\\dfrac{M}{m + M} = \\dfrac{2.50}{2.512} = \\mathbf{99.5\\%}$ (converted to heat and wood deformation!).

## 3. Common Mistakes & Exam Traps
1. **Applying energy conservation across the *impact* of a ballistic pendulum:** Momentum is conserved during impact; energy is conserved ONLY *after* embedding during the swing!
2. **Reversing the sign in $e$:** $e = \\dfrac{\\text{speed of separation}}{\\text{speed of approach}} = \\dfrac{v_2 - v_1}{u_1 - u_2}$ (always positive $0 \\le e \\le 1$).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A ball dropped from height $H$ rebounds to $h$. Show that $e = \\sqrt{h/H}$.
   - *Solution:* $u = \\sqrt{2gH}$, $v = \\sqrt{2gh} \\implies e = v/u = \\mathbf{\\sqrt{h/H}}$.`,
    keyEquations: [
      { label: 'Coefficient of Restitution', expression: 'e = \\frac{v_2 - v_1}{u_1 - u_2}' },
      { label: 'Ballistic Pendulum Speed', expression: 'u = \\frac{m+M}{m}\\sqrt{2gh}' },
    ],
    examTips: [
      'Always solve 1D elastic/restitution problems with the LINEAR equation $v_2 - v_1 = e(u_1 - u_2)$ rather than squaring velocities — saves huge time!',
      'In a 2D equal-mass elastic collision against a stationary target, the two scattered balls ALWAYS leave at $90^\\circ$ to each other!',
    ],
  },

  'phy101-t17': {
    estimatedMinutes: 45,
    objectives: [
      'Compute centre of mass (COM) coordinates for discrete particle systems, continuous rods/laminae (via integration), and composite objects with cutouts (negative mass method).',
      'Apply $\\sum\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}$ and show COM velocity remains constant for internal explosions.',
    ],
    fullNoteMarkdown: `## 1. Discrete, Composite & Continuous Centre of Mass
$$\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i} = \\frac{1}{M}\\int \\vec{r}\\,dm$$
- **Negative mass (cutout) method:** treat a hole of mass $m_h$ removed from a solid of mass $M_s$ as mass **$-m_h$**:
  $$x_{\\text{cm}} = \\frac{M_s x_s - m_h x_h}{M_s - m_h}$$
- **Common centroids:** uniform semicircle radius $R$: $\\bar{y} = \\dfrac{4R}{3\\pi}$; solid cone height $h$: $\\bar{y} = \\dfrac{h}{4}$ from base; hollow hemisphere: $\\bar{y} = \\dfrac{R}{2}$.

## 2. Worked Examples

### Worked Example 1 — Circular Disc with Off-Centre Circular Hole
**Problem:** A uniform flat circular disc of radius $R$ has a circular hole of radius $R/2$ punched out tangent to its outer rim (centred at $x = +R/2$). Locate the centre of mass relative to the original disc centre.

**Solution:**
Mass is proportional to area ($m \\propto r^2$):
- Full disc: $A_1 = \\pi R^2$, centroid $x_1 = 0$.
- Hole (negative): $A_2 = -\\pi (R/2)^2 = -\\frac{1}{4}\\pi R^2$, centroid $x_2 = +R/2$.
$$x_{\\text{cm}} = \\frac{A_1 x_1 + A_2 x_2}{A_1 + A_2} = \\frac{0 - \\frac{1}{4}\\pi R^2(R/2)}{\\pi R^2 - \\frac{1}{4}\\pi R^2} = \\frac{-R/8}{3/4} = \\mathbf{-\\frac{R}{6}}$$
*(Shifted left by $R/6$, away from the missing mass!)*

### Worked Example 2 — Non-Uniform Rod via Calculus Integration
**Problem:** A rod of length $L$ lies from $x=0$ to $x=L$ with linear density $\\lambda(x) = \\lambda_0 (1 + 2x/L)$. Compute total mass $M$ and $x_{\\text{cm}}$.

**Solution:**
- **Mass:** $M = \\int_0^L \\lambda_0(1 + 2x/L)\\,dx = \\lambda_0\\left[x + \\frac{x^2}{L}\\right]_0^L = \\mathbf{2\\lambda_0 L}$.
- **First moment:**
  $$\\int_0^L x\\,\\lambda_0\\left(1 + \\frac{2x}{L}\\right)dx = \\lambda_0\\left[\\frac{x^2}{2} + \\frac{2x^3}{3L}\\right]_0^L = \\lambda_0 L^2\\left(\\frac{1}{2} + \\frac{2}{3}\\right) = \\frac{7}{6}\\lambda_0 L^2$$
- **COM:** $x_{\\text{cm}} = \\dfrac{\\frac{7}{6}\\lambda_0 L^2}{2\\lambda_0 L} = \\mathbf{\\frac{7}{12}L}$ (right of midpoint $L/2$, since denser toward $x=L$!).

## 3. Common Mistakes & Exam Traps
1. **Using $M_s$ in the denominator** of the cutout method instead of **$M_s - m_h$**.
2. **Thinking COM must lie inside the solid material:** Rings, hollow spheres, and boomerangs have their COM in empty space!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A $2\\,\\text{kg}$ particle at $(1, 3)$ and a $4\\,\\text{kg}$ particle at $(4, 0)$ define a system. Find $\\vec{r}_{\\text{cm}}$.
   - *Solution:* $x = (2+16)/6 = 3.0$, $y = (6+0)/6 = 1.0 \\implies \\mathbf{(3.0, 1.0)}$.`,
    keyEquations: [
      { label: 'Continuous COM', expression: '\\vec{r}_{\\text{cm}} = \\frac{1}{M}\\int \\vec{r}\\,dm' },
      { label: 'System Motion Law', expression: '\\sum\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}' },
    ],
    examTips: [
      'Always use symmetry to eliminate 1 or 2 coordinates instantly before integrating!',
      'Check the cutout answer intuitively: COM always moves AWAY from the removed hole.',
    ],
  },

  'phy101-t18': {
    estimatedMinutes: 55,
    objectives: [
      'Apply rotational SUVAT equations ($\\omega, \\alpha, \\theta$) and relate linear/angular variables ($v=r\\omega, a_t=r\\alpha, a_c=r\\omega^2$).',
      'Apply Newton’s 2nd law for rotation ($\\sum\\tau = I\\alpha$), rolling-without-slipping dynamics ($v_{\\text{cm}}=R\\omega$), and angular momentum conservation ($I_1\\omega_1 = I_2\\omega_2$).',
    ],
    fullNoteMarkdown: `## 1. Linear ↔ Rotational Analogy Table
| Linear Quantity | Rotational Analogue | Relation |
| :--- | :--- | :---: |
| Position $x$, velocity $v$, accel $a$ | $\\theta$, $\\omega$, $\\alpha$ | $s = r\\theta,\\; v = r\\omega,\\; a_t = r\\alpha$ |
| Mass $m$ | Moment of inertia $I$ | $I = \\sum m_i r_i^2 = \\int r^2\\,dm$ |
| Force $F = ma$ | Torque $\\tau = I\\alpha$ | $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ |
| Momentum $p = mv$ | Angular momentum $L = I\\omega$ | $\\vec{L} = \\vec{r}\\times\\vec{p}$ |
| Kinetic energy $\\frac{1}{2}mv^2$ | $\\frac{1}{2}I\\omega^2$ | Rolling: $K = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$ |

## 2. Worked Examples

### Worked Example 1 — Rolling Race Down an Incline (No Slipping!)
**Problem:** A hoop ($I=MR^2$), solid cylinder ($I=\\frac{1}{2}MR^2$), and solid sphere ($I=\\frac{2}{5}MR^2$) roll without slipping from rest down an incline of height $h$ and angle $\\theta$. Derive the general acceleration $a$ and exit speed $v$ in terms of the shape factor $c = I/(MR^2)$ and rank who wins the race!

**Solution:**
Energy conservation ($\\omega = v/R$):
$$Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}(cMR^2)\\frac{v^2}{R^2} = \\frac{1}{2}(1 + c)Mv^2 \\implies \\mathbf{v = \\sqrt{\\frac{2gh}{1 + c}}}$$
Differentiating $v^2 = 2a(h/\\sin\\theta)$: **$\\mathbf{a = \\dfrac{g\\sin\\theta}{1 + c}}$** (independent of BOTH mass $M$ and radius $R$!).
- **1st (fastest):** Solid sphere ($c = 0.40$): $v = \\sqrt{\\frac{10}{7}gh} = 1.195\\sqrt{gh}$.
- **2nd:** Solid cylinder ($c = 0.50$): $v = \\sqrt{\\frac{4}{3}gh} = 1.155\\sqrt{gh}$.
- **3rd (slowest):** Thin hoop ($c = 1.00$): $v = \\sqrt{gh} = 1.000\\sqrt{gh}$.

### Worked Example 2 — Angular Momentum Conservation (Rotating Platform)
**Problem:** A turntable ($I_d = 4.0\\,\\text{kg m}^2$, $R = 2.0\\,\\text{m}$) rotates freely at $\\omega_0 = 1.50\\,\\text{rad s}^{-1}$ with a $50\\,\\text{kg}$ student standing at the rim. The student walks inward to $r = 0.50\\,\\text{m}$. Find (a) new angular speed $\\omega_f$, and (b) change in kinetic energy $\\Delta K$ (explain where it comes from!).

**Solution:**
- $I_i = 4.0 + 50(2.0)^2 = 204\\,\\text{kg m}^2$
- $I_f = 4.0 + 50(0.50)^2 = 16.5\\,\\text{kg m}^2$
- **(a)** $I_i\\omega_i = I_f\\omega_f \\implies \\omega_f = \\dfrac{204(1.50)}{16.5} = \\mathbf{18.5\\,\\text{rad s}^{-1}}$.
- **(b)** $K_i = \\frac{1}{2}(204)(1.50)^2 = 229.5\\,\\text{J}$; $K_f = \\frac{1}{2}(16.5)(18.55)^2 = 2838\\,\\text{J}$.
  **$\\mathbf{\\Delta K = +2609\\,\\text{J}}$** — supplied by the **internal muscular work** the student does pulling themselves inward against the centripetal pull!

## 3. Common Mistakes & Exam Traps
1. **Using $\\text{rpm}$ directly in $v = r\\omega$ or $\\frac{1}{2}I\\omega^2$:** Always convert rpm to **$\\text{rad s}^{-1}$** ($\\omega = 2\\pi\\,\\text{rpm}/60$)!
2. **Omitting $\\frac{1}{2}I\\omega^2$ for rolling objects:** Rolling energy splits between translation and rotation.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A wheel speeds from $120\\,\\text{rpm}$ to $300\\,\\text{rpm}$ in $6.0\\,\\text{s}$. Find $\\alpha$ and total revolutions.
   - *Solution:* $\\omega_0 = 4\\pi, \\omega_f = 10\\pi\\,\\text{rad s}^{-1}$; $\\alpha = 6\\pi/6 = \\mathbf{\\pi\\,\\text{rad s}^{-2}}$. $\\theta = \\frac{1}{2}(14\\pi)(6) = 42\\pi\\,\\text{rad} = \\mathbf{21\\,\\text{rev}}$.`,
    keyEquations: [
      { label: 'Rotational Dynamics', expression: '\\sum\\tau = I\\alpha, \\quad L = I\\omega' },
      { label: 'Rolling Speed', expression: 'v = \\sqrt{\\frac{2gh}{1 + I/(MR^2)}}' },
      { label: 'Angular Momentum Conservation', expression: 'I_1\\omega_1 = I_2\\omega_2' },
    ],
    examTips: [
      'Remember smaller shape factor $c = I/(MR^2)$ wins EVERY rolling race regardless of size or mass!',
      'Internal forces conserve angular momentum $L$, NOT necessarily kinetic energy $K$.',
    ],
  },

  'phy101-t19': {
    estimatedMinutes: 50,
    objectives: [
      'Compute moments of inertia for discrete systems and standard continuous bodies via integration.',
      'Apply the Parallel-Axis Theorem ($I = I_{\\text{cm}} + Md^2$) and Perpendicular-Axis Theorem ($I_z = I_x + I_y$).',
      'Calculate radius of gyration $k = \\sqrt{I/M}$ and apply composite/cutout techniques.',
    ],
    fullNoteMarkdown: `## 1. Standard Moments of Inertia Table
| Rigid Body | Axis Through CM | $I_{\\text{cm}}$ | Shape Factor $c$ |
| :--- | :--- | :---: | :---: |
| Thin uniform rod (length $L$) | Centre, $\\perp$ rod | $\\dfrac{1}{12}ML^2$ | — (end: $\\frac{1}{3}ML^2$) |
| Rectangular plate ($a \\times b$) | Centre, $\\perp$ plane | $\\dfrac{1}{12}M(a^2+b^2)$ | — |
| Thin ring / hoop ($R$) | Symmetry axis | $MR^2$ | $1.00$ |
| Solid cylinder / disc ($R$) | Symmetry axis | $\\dfrac{1}{2}MR^2$ | $0.50$ |
| Hollow thin sphere ($R$) | Diameter | $\\dfrac{2}{3}MR^2$ | $0.67$ |
| Solid sphere ($R$) | Diameter | $\\dfrac{2}{5}MR^2$ | $0.40$ |

- **Parallel-Axis (Steiner) Theorem:** $I_P = I_{\\text{cm}} + Md^2$ (valid for ANY 3D body; base axis MUST pass through CM!).
- **Perpendicular-Axis Theorem:** $I_z = I_x + I_y$ (strictly for **flat planar laminae**!).
- **Radius of Gyration:** $k = \\sqrt{I/M}$.

## 2. Worked Examples

### Worked Example 1 — Integrating $I$ for a Solid Cylinder & Applying Parallel Axis
**Problem:** Derive $I$ of a solid cylinder (mass $M$, radius $R$) about (a) its central axis, and (b) an axis tangent to its outer rim parallel to the central axis. Find $k$ for (b).

**Solution:**
- **(a)** Build from coaxial cylindrical shells of radius $r$, thickness $dr$, mass $dm = \\dfrac{M}{\\pi R^2}(2\\pi r\\,dr) = \\dfrac{2M}{R^2}r\\,dr$:
  $$I_{\\text{cm}} = \\int_0^R r^2\\,dm = \\frac{2M}{R^2}\\int_0^R r^3\\,dr = \\frac{2M}{R^2}\\cdot\\frac{R^4}{4} = \\mathbf{\\frac{1}{2}MR^2}$$
- **(b)** Parallel-axis theorem ($d = R$):
  $$I_{\\text{rim}} = \\frac{1}{2}MR^2 + MR^2 = \\mathbf{\\frac{3}{2}MR^2}$$
  Radius of gyration: $k = \\sqrt{\\frac{3}{2}R^2} = \\mathbf{R\\sqrt{1.5} = 1.225R}$.

### Worked Example 2 — Perpendicular-Axis Theorem on a Solid Disc
**Problem:** Find $I$ of a uniform thin disc (mass $M$, radius $R$) about any **diameter** in its plane, and then about a line **tangent to its edge inside its plane**.

**Solution:**
1. By circular symmetry, $I_x = I_y = I_{\\text{diam}}$. By Perpendicular-Axis Theorem ($I_z = \\frac{1}{2}MR^2$):
   $$I_x + I_y = 2I_{\\text{diam}} = \\frac{1}{2}MR^2 \\implies \\mathbf{I_{\\text{diam}} = \\frac{1}{4}MR^2}$$
2. Shift parallel by $d = R$ to edge tangent inside the plane:
   $$I_{\\text{edge}} = \\frac{1}{4}MR^2 + MR^2 = \\mathbf{\\frac{5}{4}MR^2}$$

## 3. Common Mistakes & Exam Traps
1. **Applying $I_2 = I_1 + Md^2$ between two *non-CM* axes:** You must ALWAYS shift *to the CM first*, then out to the new axis!
2. **Using Perpendicular-Axis Theorem on a 3D sphere or cylinder:** It holds strictly for **2D planar laminae**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A uniform $1.0\\,\\text{m}$ rod ($3.0\\,\\text{kg}$) pivots at $0.25\\,\\text{m}$ from one end. Find $I$.
   - *Solution:* $d = 0.25\\,\\text{m}$; $I = \\frac{1}{12}(3)(1)^2 + 3(0.25)^2 = 0.25 + 0.1875 = \\mathbf{0.4375\\,\\text{kg m}^2}$.`,
    keyEquations: [
      { label: 'Parallel-Axis Theorem', expression: 'I = I_{\\text{cm}} + Md^2' },
      { label: 'Perpendicular-Axis (Lamina)', expression: 'I_z = I_x + I_y' },
      { label: 'Radius of Gyration', expression: 'k = \\sqrt{I/M}' },
    ],
    examTips: [
      'Moment of inertia depends strongly on axis location: always check whether the question specifies "centre", "end", or "tangent".',
      'Memorise the 6 core $I_{\\text{cm}}$ formulas; derive every other axis using Parallel- and Perpendicular-Axis Theorems.',
    ],
  },

  'phy101-t20': {
    estimatedMinutes: 55,
    objectives: [
      'Derive and solve the SHM differential equation $\\ddot{x} + \\omega^2 x = 0$, writing $x(t), v(t), a(t)$ with phase constant $\\phi$.',
      'Apply energy partition ($K, U, E = \\frac{1}{2}kA^2$) and compute periods for springs, simple pendulums, and physical pendulums.',
      'Analyse damped and driven resonance qualitatively.',
    ],
    fullNoteMarkdown: `## 1. Defining Equation & Energy of SHM
A body undergoes **Simple Harmonic Motion (SHM)** iff its restoring acceleration is proportional and opposite to displacement:
$$\\frac{d^2x}{dt^2} = -\\omega^2 x \\implies x(t) = A\\cos(\\omega t + \\phi)$$
- $v(t) = -A\\omega\\sin(\\omega t + \\phi)$, $v_{\\max} = A\\omega$, $v(x) = \\pm\\omega\\sqrt{A^2 - x^2}$.
- $a(t) = -A\\omega^2\\cos(\\omega t + \\phi) = -\\omega^2 x$, $a_{\\max} = A\\omega^2$.
- **Energy:** $E = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2 = K(x) + U(x)$ (oscillates at frequency $2f$!).
- **Periods:**
  - Mass–spring: $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$
  - Simple pendulum (small $\\theta$): $T = 2\\pi\\sqrt{\\dfrac{L}{g}}$
  - Physical pendulum: $T = 2\\pi\\sqrt{\\dfrac{I}{mgd}}$

## 2. Worked Examples

### Worked Example 1 — Determining Phase Constant $\\phi$ & Max Velocity
**Problem:** A $0.50\\,\\text{kg}$ block on a spring ($k = 200\\,\\text{N m}^{-1}$) starts at $x_0 = +0.040\\,\\text{m}$ with initial velocity $v_0 = -0.60\\,\\text{m s}^{-1}$. Find (a) $\\omega$ and $T$, (b) amplitude $A$, (c) phase constant $\\phi$, and (d) total energy and speed at $x = A/2$.

**Solution:**
- **(a)** $\\omega = \\sqrt{k/m} = \\sqrt{200/0.50} = \\mathbf{20.0\\,\\text{rad s}^{-1}}$; $T = 2\\pi/20 = \\mathbf{0.314\\,\\text{s}}$.
- **(b)** $A = \\sqrt{x_0^2 + (v_0/\\omega)^2} = \\sqrt{(0.040)^2 + (-0.030)^2} = \\mathbf{0.050\\,\\text{m}}$ ($5.0\\,\\text{cm}$).
- **(c)** $\\tan\\phi = -\\dfrac{v_0}{\\omega x_0} = -\\dfrac{-0.60}{20(0.040)} = +0.750 \\implies \\mathbf{\\phi = +0.644\\,\\text{rad}}$ ($+36.9^\\circ$, verified: $v_0 = -A\\omega\\sin\\phi < 0$ $\\checkmark$).
- **(d)** $E = \\frac{1}{2}(200)(0.050)^2 = \\mathbf{0.250\\,\\text{J}}$. At $x = A/2$: $U = \\frac{1}{4}E$, $K = \\frac{3}{4}E = 0.1875\\,\\text{J} \\implies v = \\mathbf{0.866\\,\\text{m s}^{-1}}$.

### Worked Example 2 — Physical Pendulum (Uniform Rod Pivoted at One End)
**Problem:** A uniform metre rule ($L = 1.00\\,\\text{m}$) swings with small amplitude about a pin at its $0\\,\\text{cm}$ end. Find its period and equivalent simple-pendulum length $L_{\\text{eq}}$.

**Solution:**
$I = \\frac{1}{3}ML^2$ and $d = L/2$:
$$T = 2\\pi\\sqrt{\\frac{\\frac{1}{3}ML^2}{Mg(L/2)}} = 2\\pi\\sqrt{\\frac{2L}{3g}} = 2\\pi\\sqrt{\\frac{2(1.00)}{3(9.81)}} = \\mathbf{1.64\\,\\text{s}}$$
Equivalent simple pendulum length: **$L_{\\text{eq}} = \\frac{2}{3}L = \\mathbf{0.667\\,\\text{m}}$** (the *centre of oscillation*).

## 3. Common Mistakes & Exam Traps
1. **Using $v = \\omega(A - x)$ instead of $v = \\omega\\sqrt{A^2 - x^2}$:** Speed is non-linear in $x$!
2. **Putting $\\theta$ in degrees inside $\\cos(\\omega t + \\phi)$:** $\\omega$ is in $\\text{rad s}^{-1}$, so use **radians** mode!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** At what displacement $x$ in SHM is kinetic energy equal to potential energy?
   - *Solution:* $\\frac{1}{2}kx^2 = \\frac{1}{2}E = \\frac{1}{4}kA^2 \\implies x = \\pm\\mathbf{A/\\sqrt{2}} \\approx \\pm 0.707A$.`,
    keyEquations: [
      { label: 'SHM Velocity & Energy', expression: 'v = \\pm\\omega\\sqrt{A^2 - x^2}, \\quad E = \\frac{1}{2}kA^2' },
      { label: 'Spring & Pendulum Periods', expression: 'T_s = 2\\pi\\sqrt{\\frac{m}{k}}, \\quad T_p = 2\\pi\\sqrt{\\frac{L}{g}}' },
      { label: 'Physical Pendulum', expression: 'T = 2\\pi\\sqrt{\\frac{I}{mgd}}' },
    ],
    examTips: [
      'Notice the classic ratio: at $x = A/2$, $25\\%$ of energy is potential and $75\\%$ is kinetic; at $x = A/\\sqrt{2}$, it is $50/50$.',
      'Always verify your sign on $\\phi$ by plugging $t = 0$ into $v(0) = -A\\omega\\sin\\phi$.',
    ],
  },

  'phy101-t21': {
    estimatedMinutes: 55,
    objectives: [
      'Apply Newton’s Law of Universal Gravitation ($F = Gm_1 m_2 / r^2$) and calculate gravitational field strength $g(r)$ above and inside Earth.',
      'Derive and apply Kepler’s three laws, circular orbital speed, escape velocity, and total orbital energy.',
      'Analyse geostationary orbits and Hohmann transfer speeds.',
    ],
    fullNoteMarkdown: `## 1. Universal Gravitation, Energy & Orbits
Constants: $G = 6.674 \\times 10^{-11}\\,\\text{N m}^2\\text{kg}^{-2}$, $M_E = 5.972 \\times 10^{24}\\,\\text{kg}$, $R_E = 6.371 \\times 10^6\\,\\text{m}$.
- **Force & Field:** $F = \\dfrac{GMm}{r^2}$, $g(r) = \\dfrac{GM}{r^2}$ (for $r \\ge R_E$). Inside uniform sphere: $g(r) = g_0\\dfrac{r}{R_E}$.
- **Potential Energy (zero at $\\infty$):** $U(r) = -\\dfrac{GMm}{r}$.
- **Circular Orbit Speed:** $v_{\\text{orb}} = \\sqrt{\\dfrac{GM}{r}}$, total energy **$E = -\\dfrac{GMm}{2r} = -K$** (Virial theorem!).
- **Escape Speed:** $v_{\\text{esc}} = \\sqrt{\\dfrac{2GM}{r}} = \\sqrt{2}\\,v_{\\text{orb}}$.
- **Kepler’s Third Law:** $T^2 = \\left(\\dfrac{4\\pi^2}{GM}\\right)r^3$.

## 2. Worked Examples

### Worked Example 1 — Geostationary Satellite Altitude, Speed & Energy
**Problem:** A $500\\,\\text{kg}$ communications satellite orbits Earth directly over the equator with period $T = 24.0\\,\\text{h}$ ($86{,}400\\,\\text{s}$). Compute (a) orbital radius $r$, (b) altitude $h$ above Earth’s surface, (c) orbital speed, and (d) total energy to lift it from rest at the equator (neglect Earth's spin).

**Solution:**
- **(a)** From Kepler’s 3rd law ($GM_E = 3.986 \\times 10^{14}\\,\\text{m}^3\\text{s}^{-2}$):
  $$r^3 = \\frac{GM_E T^2}{4\\pi^2} = \\frac{(3.986\\times 10^{14})(86{,}400)^2}{39.478} = 7.537 \\times 10^{22}\\,\\text{m}^3$$
  $$r = \\mathbf{4.224 \\times 10^7\\,\\text{m}} = 42{,}240\\,\\text{km}$$
- **(b)** Altitude: $h = r - R_E = 42{,}240 - 6371 = \\mathbf{35{,}870\\,\\text{km}}$.
- **(c)** Speed: $v = \\sqrt{\\dfrac{3.986\\times 10^{14}}{4.224\\times 10^7}} = \\mathbf{3.072\\,\\text{km s}^{-1}}$.
- **(d)** Launch energy needed ($E_f - E_i$):
  $$\\Delta E = \\left(-\\frac{GM_E m}{2r}\\right) - \\left(-\\frac{GM_E m}{R_E}\\right) = GM_E m\\left(\\frac{1}{R_E} - \\frac{1}{2r}\\right)$$
  $$\\Delta E = (3.986\\times 10^{14})(500)(1.570\\times 10^{-7} - 1.184\\times 10^{-8}) = \\mathbf{2.89 \\times 10^{10}\\,\\text{J}} = 28.9\\,\\text{GJ}$$

### Worked Example 2 — Surface Altitude Effect on $g$
**Problem:** At what altitude $h$ above Earth’s surface does $g$ fall to $25\\%$ of its sea-level value $g_0$?

**Solution:**
$$\\frac{g}{g_0} = \\left(\\frac{R_E}{R_E + h}\\right)^2 = 0.25 \\implies \\frac{R_E}{R_E + h} = 0.50 \\implies h = R_E = \\mathbf{6371\\,\\text{km}}$$

## 3. Common Mistakes & Exam Traps
1. **Measuring $r$ from the Earth’s *surface* instead of its *centre*:** $r = R_E + h$ ALWAYS!
2. **Forgetting the negative sign in $U = -GMm/r$:** Total energy of a **bound** orbit is strictly **negative** ($E < 0$).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute Earth’s escape speed at sea level.
   - *Solution:* $v_{\\text{esc}} = \\sqrt{2gR_E} = \\sqrt{2(9.81)(6.371\\times 10^6)} = \\mathbf{11.18\\,\\text{km s}^{-1}}$.`,
    keyEquations: [
      { label: 'Orbital & Escape Speed', expression: 'v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}, \\quad v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}' },
      { label: 'Kepler’s Third Law', expression: 'T^2 = \\frac{4\\pi^2}{GM}\\,r^3' },
      { label: 'Circular Orbit Energy', expression: 'E = -\\frac{GMm}{2r}' },
    ],
    examTips: [
      'A classic trick question asks why astronauts "float" in the ISS ($h \\approx 400\\,\\text{km}$): $g$ is still $\\sim 89\\%$ of surface $g$! They float because they are in continuous **free fall** around Earth.',
      'To go to a *higher* orbit, a satellite speeds up briefly, climbs, and ends up moving *slower* than before!',
    ],
  },

  'phy101-t22': {
    estimatedMinutes: 50,
    objectives: [
      'Define stress, strain, Hooke’s law, and the three elastic moduli: Young’s ($E$), Shear ($G$), and Bulk ($B$), plus Poisson’s ratio ($\\nu$).',
      'Interpret the full engineering stress–strain curve (proportional limit, yield strength, UTS, necking, fracture).',
      'Calculate elastic strain energy density and solve composite bar (series/parallel) elongation problems.',
    ],
    fullNoteMarkdown: `## 1. Elastic Moduli & Stress–Strain Relations
| Deformation Type | Stress | Strain | Modulus |
| :--- | :--- | :--- | :--- |
| **Axial Tension / Compression** | $\\sigma = \\dfrac{F}{A}$ | $\\varepsilon = \\dfrac{\\Delta L}{L_0}$ | **Young’s:** $E = \\dfrac{\\sigma}{\\varepsilon} = \\dfrac{FL_0}{A\\Delta L}$ |
| **Shear** | $\\tau = \\dfrac{F_\\parallel}{A}$ | $\\gamma = \\dfrac{\\Delta x}{h}$ | **Shear:** $G = \\dfrac{\\tau}{\\gamma}$ |
| **Hydrostatic Volume** | $\\Delta P = -\\dfrac{\\Delta F}{A}$ | $-\\dfrac{\\Delta V}{V_0}$ | **Bulk:** $B = -V_0\\dfrac{\\Delta P}{\\Delta V}$ (compressibility $\\kappa = 1/B$) |

- **Poisson’s Ratio:** $\\nu = -\\dfrac{\\varepsilon_{\\text{lateral}}}{\\varepsilon_{\\text{axial}}}$ (typically $0.25 - 0.35$ for metals; $0.50$ for incompressible rubber).
- **Elastic Strain Energy:** $U = \\frac{1}{2}F\\Delta L = \\frac{1}{2}k(\\Delta L)^2$; **energy density:** $u = \\frac{1}{2}\\sigma\\varepsilon = \\dfrac{\\sigma^2}{2E}$.

## 2. Worked Examples

### Worked Example 1 — Composite Steel–Copper Rod in Tension (Series)
**Problem:** A steel rod ($L_s = 1.50\\,\\text{m}$, $d_s = 20\\,\\text{mm}$, $E_s = 200\\,\\text{GPa}$) is welded end-to-end to a copper rod ($L_c = 1.00\\,\\text{m}$, $d_c = 25\\,\\text{mm}$, $E_c = 110\\,\\text{GPa}$) and pulled by $F = 40.0\\,\\text{kN}$. Find stress, strain, total elongation $\\Delta L$, and stored elastic energy.

**Solution:**
- Areas: $A_s = \\frac{\\pi}{4}(0.020)^2 = 3.142\\times 10^{-4}\\,\\text{m}^2$; $A_c = \\frac{\\pi}{4}(0.025)^2 = 4.909\\times 10^{-4}\\,\\text{m}^2$.
- **Steel:** $\\sigma_s = \\dfrac{40{,}000}{3.142\\times 10^{-4}} = \\mathbf{127.3\\,\\text{MPa}}$; $\\varepsilon_s = \\dfrac{127.3\\times 10^6}{200\\times 10^9} = 6.366\\times 10^{-4}$; $\\Delta L_s = 1.50\\varepsilon_s = \\mathbf{0.955\\,\\text{mm}}$.
- **Copper:** $\\sigma_c = \\dfrac{40{,}000}{4.909\\times 10^{-4}} = \\mathbf{81.49\\,\\text{MPa}}$; $\\varepsilon_c = \\dfrac{81.49\\times 10^6}{110\\times 10^9} = 7.408\\times 10^{-4}$; $\\Delta L_c = 1.00\\varepsilon_c = \\mathbf{0.741\\,\\text{mm}}$.
- **Total elongation:** $\\Delta L = 0.955 + 0.741 = \\mathbf{1.70\\,\\text{mm}}$.
- **Total strain energy:** $U = \\frac{1}{2}F\\Delta L = \\frac{1}{2}(40{,}000)(1.696\\times 10^{-3}) = \\mathbf{33.9\\,\\text{J}}$.

### Worked Example 2 — Bulk Modulus Compression of Water
**Problem:** Water has bulk modulus $B = 2.20\\,\\text{GPa}$. Find the fractional volume reduction of seawater at the bottom of the Mariana Trench ($h = 11{,}000\\,\\text{m}$, $\\rho = 1025\\,\\text{kg m}^{-3}$).

**Solution:**
- Hydrostatic pressure: $\\Delta P = \\rho gh = (1025)(9.81)(11{,}000) = 1.106 \\times 10^8\\,\\text{Pa} = 110.6\\,\\text{MPa}$.
- Fractional volume change:
  $$\\frac{\\Delta V}{V_0} = -\\frac{\\Delta P}{B} = -\\frac{110.6\\times 10^6}{2.20\\times 10^9} = \\mathbf{-0.0503 = -5.03\\%}$$

## 3. Common Mistakes & Exam Traps
1. **Confusing area scaling with diameter:** Halving wire diameter reduces area by **$4\\times$** (so elongation increases **$4\\times$**!).
2. **Leaving $\\text{mm}$ or $\\text{GPa}$ unconverted:** $1\\,\\text{GPa} = 10^9\\,\\text{Pa}$, $1\\,\\text{mm}^2 = 10^{-6}\\,\\text{m}^2$.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A steel wire ($E = 200\\,\\text{GPa}$) stretches by $0.10\\%$. Calculate the tensile stress and elastic energy stored per $\\text{m}^3$.
   - *Solution:* $\\varepsilon = 0.001$; $\\sigma = E\\varepsilon = \\mathbf{200\\,\\text{MPa}}$; $u = \\frac{1}{2}\\sigma\\varepsilon = \\mathbf{1.0 \\times 10^5\\,\\text{J m}^{-3}}$.`,
    keyEquations: [
      { label: 'Young’s Modulus', expression: 'E = \\frac{\\sigma}{\\varepsilon} = \\frac{FL_0}{A\\Delta L}' },
      { label: 'Bulk Modulus', expression: 'B = -V_0\\frac{\\Delta P}{\\Delta V}' },
      { label: 'Elastic Energy Density', expression: 'u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{\\sigma^2}{2E}' },
    ],
    examTips: [
      'Memorise the stress–strain curve landmarks in order: proportional limit → elastic limit → yield point → ultimate tensile strength (UTS) → fracture.',
      'Series rods share equal FORCE $F$; parallel rods share equal ELONGATION $\\Delta L$.',
    ],
  },
};
