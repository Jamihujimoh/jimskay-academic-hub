import type { DeepTopicNote } from './mth101_part1';

export const PHY101_DEEP_PART1: Record<string, DeepTopicNote> = {
  'phy101-t01': {
    estimatedMinutes: 35,
    objectives: [
      'Define physics and map its major branches (classical mechanics, thermodynamics, electromagnetism, optics, relativity, quantum mechanics) to real engineering systems.',
      'Apply the scientific modeling cycle (idealisation, hypothesis, mathematical formulation, experimental verification, error bounds).',
      'Distinguish orders of magnitude, Fermi estimation, and limits of validity of Newtonian mechanics.',
    ],
    fullNoteMarkdown: `## 1. Scope of Physics & Domains of Validity
**Physics** is the quantitative study of matter, energy, space, time, and their fundamental interactions. Every engineering discipline rests directly on physical laws: mechanical engineering applies Newtonian dynamics and thermodynamics; electrical engineering applies Maxwell’s equations and semiconductor quantum theory; civil engineering applies statics and continuum elasticity.

| Regime | Characteristic Scale / Speed | Governing Framework |
| :--- | :--- | :--- |
| **Classical (Newtonian) Mechanics** | $L \\gg 10^{-10}\\,\\text{m}$, $v \\ll c$ | Newton’s laws, conservation laws (PHY 101 scope) |
| **Special Relativity** | $v \\gtrsim 0.1c$ ($c = 3.00\\times 10^8\\,\\text{m s}^{-1}$) | Lorentz transformations, $E = \\gamma mc^2$ |
| **Quantum Mechanics** | $L \\sim 10^{-10}\\,\\text{m}$ (atomic / subatomic) | Schrödinger equation, quantised states |
| **Quantum Field Theory / GR** | High energy + strong gravity | Standard Model, Einstein field equations |

## 2. Scientific Modeling & Measurement Philosophy
Physical theories are **models** with stated assumptions (e.g., *point particle*, *frictionless surface*, *rigid body*, *ideal string*). A good physicist always checks:
1. **Assumptions:** What is neglected (air drag, rotational inertia, mass of string)?
2. **Dimensional consistency:** Do LHS and RHS carry identical units?
3. **Limiting cases:** As a parameter $\\to 0$ or $\\to \\infty$, does the equation reproduce known physics?
4. **Order of magnitude (Fermi estimate):** Does the answer match reality to within a factor of $10$?

## 3. Worked Examples

### Worked Example 1 — Fermi Estimation & Power Density
**Problem:** Estimate the number of heartbeats in an average human lifetime of $75$ years, and estimate the average mechanical power of a human heart pumping $5.0\\,\\text{L min}^{-1}$ at a gauge pressure of $100\\,\\text{mmHg}$.

**Solution:**
1. **Heartbeats:** Resting rate $\\approx 70\\,\\text{beats min}^{-1}$.
   $$N \\approx 70 \\times 60 \\times 24 \\times 365.25 \\times 75 = 2.76 \\times 10^9 \\approx \\mathbf{3 \\times 10^9\\text{ beats}}$$
2. **Mechanical pumping power** ($P = \\Delta p \\cdot Q$, where $Q = dV/dt$):
   - $\\Delta p = \\dfrac{100}{760} \\times 101{,}325 = 1.333 \\times 10^4\\,\\text{Pa}$.
   - $Q = \\dfrac{5.0 \\times 10^{-3}\\,\\text{m}^3}{60\\,\\text{s}} = 8.333 \\times 10^{-5}\\,\\text{m}^3\\text{s}^{-1}$.
   - $P = (1.333\\times 10^4)(8.333\\times 10^{-5}) = \\mathbf{1.11\\,\\text{W}}$ *(remarkably close to real clinical values of $1.1 - 1.3\\,\\text{W}$!)*.

### Worked Example 2 — Regime Boundary Check (Relativistic Factor $\\gamma$)
**Problem:** Compute the Lorentz factor $\\gamma = (1 - v^2/c^2)^{-1/2}$ for (a) a jet aircraft ($v = 300\\,\\text{m s}^{-1}$), (b) an orbiting satellite ($v = 7.8\\,\\text{km s}^{-1}$), and (c) an electron accelerated in a CRT ($v = 0.25c$). State where Newtonian mechanics suffices to $< 1\\%$ error.

**Solution:**
- **(a)** $v/c = 10^{-6} \\implies \\gamma \\approx 1 + \\frac{1}{2}(10^{-12}) = 1.0000000000005$ (Newtonian exact!).
- **(b)** $v/c = 2.6\\times 10^{-5} \\implies \\gamma \\approx 1 + 3.4\\times 10^{-10}$ (Newtonian exact for dynamics; GPS still corrects atomic clocks!).
- **(c)** $v/c = 0.25 \\implies \\gamma = (1 - 0.0625)^{-1/2} = \\mathbf{1.0328}$ ($3.3\\%$ deviation — relativity required!).

## 4. Common Mistakes & Exam Traps
1. **Confusing models with exact reality:** Assuming "point mass" applies to a rolling cylinder omits rotational kinetic energy $\\frac{1}{2}I\\omega^2$.
2. **Ignoring limiting-case sanity checks:** If your formula predicts range decreases as launch speed increases, there is an algebra error!

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Convert the Earth–Sun distance ($1\\,\\text{AU} = 1.496\\times 10^{11}\\,\\text{m}$) into light-minutes.
   - *Solution:* $t = 1.496\\times 10^{11} / (2.998\\times 10^8) = 499.0\\,\\text{s} = \\mathbf{8.32\\,\\text{light-minutes}}$.`,
    keyEquations: [
      { label: 'Lorentz Factor', expression: '\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}' },
      { label: 'Fluid Pumping Power', expression: 'P = \\Delta p \\cdot Q = \\Delta p \\cdot \\frac{dV}{dt}' },
    ],
    examTips: [
      'Use order-of-magnitude checks at the end of every numerical exam problem to catch slipped powers of 10.',
      'State explicitly which idealising assumptions (no friction, inextensible string, rigid body) underpin your solution.',
    ],
  },

  'phy101-t02': {
    estimatedMinutes: 45,
    objectives: [
      'List all seven SI base quantities, units, and symbols, and derive compound SI units from first principles.',
      'Convert fluently across SI prefixes (femto to tera) and derived/non-SI engineering units.',
      'Evaluate precision, accuracy, systematic vs. random errors, least counts of Vernier callipers/micrometer screw gauges, and uncertainty propagation.',
    ],
    fullNoteMarkdown: `## 1. The Seven SI Base Units & Key Derived Units
| Base Quantity | SI Unit | Symbol | Derived Example | Base Unit Breakdown |
| :--- | :--- | :---: | :--- | :--- |
| Length | metre | $\\text{m}$ | Force (newton, $\\text{N}$) | $\\text{kg m s}^{-2}$ |
| Mass | kilogram | $\\text{kg}$ | Energy (joule, $\\text{J}$) | $\\text{kg m}^2\\text{s}^{-2}$ |
| Time | second | $\\text{s}$ | Power (watt, $\\text{W}$) | $\\text{kg m}^2\\text{s}^{-3}$ |
| Electric current | ampere | $\\text{A}$ | Pressure (pascal, $\\text{Pa}$) | $\\text{kg m}^{-1}\\text{s}^{-2}$ |
| Temperature | kelvin | $\\text{K}$ | Frequency (hertz, $\\text{Hz}$) | $\\text{s}^{-1}$ |
| Amount | mole | $\\text{mol}$ | Charge (coulomb, $\\text{C}$) | $\\text{A s}$ |
| Luminous intensity | candela | $\\text{cd}$ | Voltage (volt, $\\text{V}$) | $\\text{kg m}^2\\text{s}^{-3}\\text{A}^{-1}$ |

### Instrument Precision & Uncertainty Propagation
- **Vernier callipers:** typical least count $= 0.1\\,\\text{mm} = 0.01\\,\\text{cm}$ ($0.02\\,\\text{mm}$ high-precision).
- **Micrometer screw gauge:** typical least count $= 0.01\\,\\text{mm} = 0.001\\,\\text{cm}$. Reading $= \\text{MSR} + (\\text{CSR} \\times \\text{LC}) - \\text{zero error}$.
- **Error propagation** for $y = k\\,a^p b^q / c^r$:
  - *Worst-case (max bound):* $\\dfrac{\\Delta y}{y} = |p|\\dfrac{\\Delta a}{a} + |q|\\dfrac{\\Delta b}{b} + |r|\\dfrac{\\Delta c}{c}$
  - *Independent random (quadrature):* $\\dfrac{\\sigma_y}{y} = \\sqrt{\\left(p\\dfrac{\\sigma_a}{a}\\right)^2 + \\left(q\\dfrac{\\sigma_b}{b}\\right)^2 + \\left(r\\dfrac{\\sigma_c}{c}\\right)^2}$

## 2. Worked Examples

### Worked Example 1 — Micrometer Zero Error & Young’s Modulus Uncertainty
**Problem:** A micrometer screw gauge has a positive zero error of $+0.03\\,\\text{mm}$. Measuring a wire diameter gives MSR $= 0.5\\,\\text{mm}$ and CSR $= 28$ divisions ($\\text{LC} = 0.01\\,\\text{mm}$). If $g = 4\\pi^2 L / T^2$ is measured with $L = 1.000 \\pm 0.002\\,\\text{m}$ and $T = 2.00 \\pm 0.01\\,\\text{s}$, calculate: (a) the true wire diameter; (b) $g$ and its max percentage and absolute uncertainty.

**Solution:**
- **(a)** Observed reading $= 0.5 + 28(0.01) = 0.78\\,\\text{mm}$. Subtract positive zero error:
  $$d_{\\text{true}} = 0.78 - 0.03 = \\mathbf{0.75\\,\\text{mm}} = 7.5 \\times 10^{-4}\\,\\text{m}$$
- **(b)** Acceleration due to gravity:
  $$g = \\frac{4\\pi^2 (1.000)}{(2.00)^2} = \\pi^2 = \\mathbf{9.870\\,\\text{m s}^{-2}}$$
  Max fractional uncertainty (power of $T$ is $2$!):
  $$\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T} = \\frac{0.002}{1.000} + 2\\left(\\frac{0.01}{2.00}\\right) = 0.002 + 0.010 = \\mathbf{0.012 = 1.2\\%}$$
  Absolute uncertainty: $\\Delta g = 9.870 \\times 0.012 = \\pm 0.118 \\approx \\pm 0.12\\,\\text{m s}^{-2}$.
  Final result: **$\\mathbf{g = 9.87 \\pm 0.12\\,\\text{m s}^{-2}}$**.

### Worked Example 2 — Quadrature vs. Worst-Case Uncertainty (Cylinder Volume)
**Problem:** A brass cylinder has $d = 2.40 \\pm 0.02\\,\\text{cm}$ and $h = 5.00 \\pm 0.05\\,\\text{cm}$. Find $V = \\frac{\\pi}{4}d^2 h$ with both worst-case and quadrature uncertainties.

**Solution:**
- $V = \\frac{\\pi}{4}(2.40)^2(5.00) = \\mathbf{22.62\\,\\text{cm}^3}$.
- Fractional uncertainties: $\\Delta d/d = 0.00833$ ($0.83\\%$), $\\Delta h/h = 0.0100$ ($1.00\\%$).
- **Worst-case:** $2(0.83\\%) + 1.00\\% = 2.67\\% \\implies \\Delta V = \\pm 0.60\\,\\text{cm}^3$.
- **Quadrature:** $\\sqrt{(2\\times 0.83\\%)^2 + (1.00\\%)^2} = \\sqrt{2.78 + 1.00} = 1.94\\% \\implies \\sigma_V = \\pm 0.44\\,\\text{cm}^3$.

## 3. Common Mistakes & Exam Traps
1. **Adding positive zero error instead of subtracting:** Corrected reading = Observed $-$ Zero Error (works for BOTH positive and negative zero errors!).
2. **Forgetting exponents in percentage uncertainty:** Error in $r^3$ is **$3\\times (\\%\\Delta r)$**, and in $T^{-2}$ is **$2\\times (\\%\\Delta T)$** (always **add** absolute values of powers!).
3. **Writing \`N/m²\` or \`kg\` inconsistently:** Always convert grams, cm, and km/h to **SI base units** (kg, m, s) first.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Convert $108\\,\\text{km h}^{-1}$ to $\\text{m s}^{-1}$ and $13.6\\,\\text{g cm}^{-3}$ to $\\text{kg m}^{-3}$.
   - *Solution:* $108 / 3.6 = \\mathbf{30.0\\,\\text{m s}^{-1}}$; $13.6 \\times 1000 = \\mathbf{1.36 \\times 10^4\\,\\text{kg m}^{-3}}$.`,
    keyEquations: [
      { label: 'Zero-Error Correction', expression: 'x_{\\text{true}} = x_{\\text{obs}} - x_{\\text{zero}}' },
      { label: 'Worst-Case Power Rule', expression: '\\frac{\\Delta(a^p b^q)}{a^p b^q} = |p|\\frac{\\Delta a}{a} + |q|\\frac{\\Delta b}{b}' },
      { label: 'Quadrature Rule', expression: '\\frac{\\sigma_y}{y} = \\sqrt{\\sum_i \\left(p_i \\frac{\\sigma_{x_i}}{x_i}\\right)^2}' },
    ],
    examTips: [
      'Always time $20$ or $50$ oscillations of a pendulum instead of 1 oscillation to slash $\\%\\Delta T$ by a factor of $20$–$50$!',
      'Exponents in uncertainty propagation ALWAYS enter as positive magnitudes $|p|$, even for denominators like $T^{-2}$.',
    ],
  },

  'phy101-t03': {
    estimatedMinutes: 50,
    objectives: [
      'Determine dimensions $[M^a L^b T^c I^d \\Theta^e]$ of any mechanical, thermal, or electromagnetic quantity.',
      'Check homogeneity of physical equations and expose dimensionally invalid formulas.',
      'Derive power-law physical relationships using Rayleigh’s indicial method and identify dimensionless numbers (Reynolds, Mach).',
    ],
    fullNoteMarkdown: `## 1. Principle of Dimensional Homogeneity
Every valid physical equation must have **identical dimensions on both sides** and across **every added/subtracted term**. Transcendental functions ($\\sin, \\cos, \\exp, \\ln$) require **dimensionless arguments** and return dimensionless outputs.

| Physical Quantity | Formula | Dimensions $[M^a L^b T^c]$ |
| :--- | :--- | :---: |
| Velocity / Acceleration | $v$, $a$ | $[LT^{-1}]$, $[LT^{-2}]$ |
| Force | $F = ma$ | $[MLT^{-2}]$ |
| Work / Energy / Torque | $Fd$, $r\\times F$ | $[ML^2T^{-2}]$ |
| Power | $W/t$ | $[ML^2T^{-3}]$ |
| Pressure / Stress / Modulus | $F/A$ | $[ML^{-1}T^{-2}]$ |
| Dynamic Viscosity ($\\eta$) | $F = \\eta A(dv/dy)$ | $[ML^{-1}T^{-1}]$ |
| Universal Gravitation ($G$) | $Fr^2/(m_1 m_2)$ | $[M^{-1}L^3T^{-2}]$ |
| Surface Tension ($\\gamma$) | $F/L$ | $[MT^{-2}]$ |
| Angular Momentum ($L$) | $mvr$ | $[ML^2T^{-1}]$ |

## 2. Worked Examples

### Worked Example 1 — Deriving Stokes’ Viscous Drag Law (Rayleigh’s Method)
**Problem:** A small sphere of radius $r$ moves slowly at speed $v$ through a fluid of dynamic viscosity $\\eta$. Assume the drag force obeys $F = k\\,\\eta^a r^b v^c$ ($k$ dimensionless). Use dimensional analysis to determine $a, b, c$.

**Solution:**
Write dimensions on both sides:
$$[MLT^{-2}] = [ML^{-1}T^{-1}]^a [L]^b [LT^{-1}]^c = [M^a\\,L^{-a+b+c}\\,T^{-a-c}]$$
Equate exponents of $M, L, T$:
- $M$: $a = 1$
- $T$: $-a - c = -2 \\implies -1 - c = -2 \\implies c = 1$
- $L$: $-a + b + c = 1 \\implies -1 + b + 1 = 1 \\implies b = 1$
Hence **$\\mathbf{F = k\\,\\eta r v}$** *(exact experiment gives $k = 6\\pi$: Stokes’ Law $F = 6\\pi\\eta r v$!)*.

### Worked Example 2 — Checking Homogeneity & Extracting Units of van der Waals Constants
**Problem:** In the van der Waals equation $\\left(P + \\dfrac{an^2}{V^2}\\right)(V - nb) = nRT$, determine the dimensions and SI units of $a$ and $b$.

**Solution:**
By homogeneity, terms being added or subtracted must have identical dimensions:
1. $[nb] = [V] \\implies [b] = \\dfrac{[V]}{[n]} = [L^3 N^{-1}]$, SI unit: **$\\text{m}^3\\text{mol}^{-1}$**.
2. $\\left[\\dfrac{an^2}{V^2}\\right] = [P] \\implies [a] = \\dfrac{[P][V^2]}{[n^2]} = \\dfrac{[ML^{-1}T^{-2}][L^6]}{[N^2]} = [ML^5T^{-2}N^{-2}]$.
   SI unit: **$\\text{Pa m}^6\\text{mol}^{-2}$** ($= \\text{kg m}^5\\text{s}^{-2}\\text{mol}^{-2}$).

### Worked Example 3 — Deriving Wave Speed on a Stretched String & Limitations
**Problem:** Derive the speed $v$ of transverse waves on a string in terms of tension $F$, length $L$, and mass $m$.

**Solution:**
Assume $v = k F^a L^b m^c$:
$$[LT^{-1}] = [MLT^{-2}]^a [L]^b [M]^c = [M^{a+c} L^{a+b} T^{-2a}]$$
- $T$: $-2a = -1 \\implies a = \\frac{1}{2}$
- $M$: $a + c = 0 \\implies c = -\\frac{1}{2}$
- $L$: $a + b = 1 \\implies b = \\frac{1}{2}$
Therefore: **$\\mathbf{v = k\\sqrt{\\dfrac{FL}{m}} = k\\sqrt{\\dfrac{F}{\\mu}}}$** (where linear mass density $\\mu = m/L$; exact theory gives $k=1$).

## 3. Common Mistakes & Exam Traps
1. **Thinking dimensional correctness proves an equation is exact:** It CANNOT detect wrong numerical factors ($\\frac{1}{2}$ vs. $1$ vs. $2\\pi$) or missing dimensionless functions ($\\sin\\theta$).
2. **Checking only $M, L, T$ on thermodynamic or electrical problems:** Include $[I]$ (current) or $[\\Theta]$ (temperature) or $[N]$ (mole) when needed.
3. **Mixing two quantities with identical dimensions:** Work $[ML^2T^{-2}]$ and torque $[ML^2T^{-2}]$ share dimensions even though work is a scalar and torque is a pseudovector!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Show that the Reynolds number $Re = \\rho v D / \\eta$ is dimensionless.
   - *Solution:* $[ML^{-3}][LT^{-1}][L] / [ML^{-1}T^{-1}] = [ML^{-1}T^{-1}]/[ML^{-1}T^{-1}] = [M^0L^0T^0] = 1$. $\\checkmark$
2. **Exercise 2:** Find the dimensions of $B$ in $x = A\\sin(\\omega t + B) + C\\,e^{-\\alpha t}$.
   - *Solution:* $B$ is dimensionless $[1]$; $[\\omega] = [\\alpha] = [T^{-1}]$; $[A] = [C] = [L]$.`,
    keyEquations: [
      { label: 'Reynolds Number', expression: 'Re = \\frac{\\rho v D}{\\eta} \\; (\\text{dimensionless})' },
      { label: 'Stokes’ Drag Law', expression: 'F = 6\\pi\\eta r v' },
      { label: 'String Wave Speed', expression: 'v = \\sqrt{\\frac{F}{\\mu}}' },
    ],
    examTips: [
      'Dimensional analysis cannot resolve more than 3 unknowns if only $M, L, T$ are involved—group variables like $\\mu = m/L$ when appropriate.',
      'Arguments of $\\sin(\\cdot), \\cos(\\cdot), e^{(\\cdot)}, \\ln(\\cdot)$ are ALWAYS strictly dimensionless.',
    ],
  },

  'phy101-t04': {
    estimatedMinutes: 40,
    objectives: [
      'Distinguish scalars from vectors with concrete mechanical examples and unit-vector notation $\\hat{i}, \\hat{j}, \\hat{k}$.',
      'Compute vector magnitudes, direction cosines, dot products (work, angle between vectors, projection), and cross products (torque, area).',
    ],
    fullNoteMarkdown: `## 1. Scalars vs. Vectors & Unit-Vector Notation
- **Scalar:** fully specified by magnitude (and sign/unit), e.g., mass, time, temperature, speed, distance, energy, work, density.
- **Vector:** requires **both magnitude and direction** and obeys vector addition, e.g., displacement, velocity, acceleration, force, momentum, torque, electric field.
- In Cartesian coordinates: $\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}$, with magnitude $|\\vec{A}| = \\sqrt{A_x^2 + A_y^2 + A_z^2}$ and unit vector $\\hat{u}_A = \\vec{A}/|\\vec{A}|$.

## 2. Dot Product vs. Cross Product
| Product | Notation | Formula | Output Type | Geometric Meaning | Physics Uses |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **Dot (Scalar)** | $\\vec{A}\\cdot\\vec{B}$ | $AB\\cos\\theta = A_xB_x+A_yB_y+A_zB_z$ | Scalar | Projection of $\\vec{A}$ onto $\\vec{B}$ | Work $W = \\vec{F}\\cdot\\vec{d}$, Power $P = \\vec{F}\\cdot\\vec{v}$ |
| **Cross (Vector)** | $\\vec{A}\\times\\vec{B}$ | $AB\\sin\\theta\\,\\hat{n}$ ($3\\times 3$ determinant) | Vector ($\\perp$ plane) | Area of parallelogram | Torque $\\vec{\\tau}=\\vec{r}\\times\\vec{F}$, $\\vec{L}=\\vec{r}\\times\\vec{p}$ |

- Orthogonality test: $\\vec{A}\\perp\\vec{B} \\iff \\vec{A}\\cdot\\vec{B} = 0$.
- Parallelism test: $\\vec{A}\\parallel\\vec{B} \\iff \\vec{A}\\times\\vec{B} = \\vec{0}$.
- Anti-commutativity: $\\vec{A}\\times\\vec{B} = -(\\vec{B}\\times\\vec{A})$.

## 3. Worked Examples

### Worked Example 1 — Angle, Projection & Torque via 3D Vector Products
**Problem:** A force $\\vec{F} = (4\\hat{i} - 2\\hat{j} + 3\\hat{k})\\,\\text{N}$ acts at position $\\vec{r} = (2\\hat{i} + 5\\hat{j} - \\hat{k})\\,\\text{m}$ relative to a pivot. Compute: (a) the angle between $\\vec{r}$ and $\\vec{F}$; (b) the scalar component of $\\vec{F}$ along $\\vec{r}$; (c) the torque vector $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ and its magnitude.

**Solution:**
- **(a)** $\\vec{r}\\cdot\\vec{F} = (2)(4) + (5)(-2) + (-1)(3) = 8 - 10 - 3 = -5$.
  $$|\\vec{r}| = \\sqrt{4+25+1} = \\sqrt{30} = 5.477, \\qquad |\\vec{F}| = \\sqrt{16+4+9} = \\sqrt{29} = 5.385$$
  $$\\cos\\theta = \\frac{-5}{\\sqrt{30}\\sqrt{29}} = \\frac{-5}{29.496} = -0.1695 \\implies \\theta = \\mathbf{99.8^\\circ}$$
- **(b)** Scalar projection of $\\vec{F}$ onto $\\vec{r}$:
  $$\\text{comp}_{\\vec{r}}\\vec{F} = \\frac{\\vec{r}\\cdot\\vec{F}}{|\\vec{r}|} = \\frac{-5}{\\sqrt{30}} = \\mathbf{-0.913\\,\\text{N}}$$
- **(c)** Torque determinant:
  $$\\vec{\\tau} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & 5 & -1 \\\\ 4 & -2 & 3 \\end{vmatrix} = (15 - 2)\\hat{i} - (6 + 4)\\hat{j} + (-4 - 20)\\hat{k}$$
  $$\\vec{\\tau} = \\mathbf{(13\\hat{i} - 10\\hat{j} - 24\\hat{k})\\,\\text{N m}}, \\qquad |\\vec{\\tau}| = \\sqrt{169 + 100 + 576} = \\sqrt{845} = \\mathbf{29.1\\,\\text{N m}}$$
  Check orthogonality: $\\vec{\\tau}\\cdot\\vec{r} = 26 - 50 + 24 = 0$ $\\checkmark$; $\\vec{\\tau}\\cdot\\vec{F} = 52 + 20 - 72 = 0$ $\\checkmark$!

## 4. Common Mistakes & Exam Traps
1. **Sign error on the $\\hat{j}$-component** of the $3\\times 3$ determinant (always subtract $a_x b_z - a_z b_x$!).
2. **Writing $\\vec{r}\\times\\vec{F} = \\vec{F}\\times\\vec{r}$:** Torque is **strictly** $\\vec{r}\\times\\vec{F}$; reversing gives the opposite sign!

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Find $k$ so that $\\vec{u} = 2\\hat{i} + k\\hat{j} - 3\\hat{k}$ and $\\vec{v} = 4\\hat{i} - 2\\hat{j} + 2\\hat{k}$ are perpendicular.
   - *Solution:* $8 - 2k - 6 = 0 \\implies 2k = 2 \\implies \\mathbf{k = 1}$.`,
    keyEquations: [
      { label: 'Dot Product', expression: '\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta = \\sum A_i B_i' },
      { label: 'Cross Product Magnitude', expression: '|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta' },
      { label: 'Unit Vector', expression: '\\hat{u}_A = \\frac{\\vec{A}}{|\\vec{A}|}' },
    ],
    examTips: [
      'Always verify your cross product answer by taking dot products with BOTH input vectors — both must equal zero!',
      'Speed is a scalar ($|\\vec{v}|$), velocity is a vector; distance is a scalar, displacement is a vector.',
    ],
  },

  'phy101-t05': {
    estimatedMinutes: 45,
    objectives: [
      'Add and subtract coplanar vectors using graphical (head-to-tail, parallelogram) and analytical component methods.',
      'Resolve forces and velocities into orthogonal $(x, y)$ components (including tilted axes along inclined planes).',
      'Apply the Law of Cosines, Law of Sines, and quadrant-safe $\\operatorname{atan2}$ angle determination for resultants and equilibrants.',
    ],
    fullNoteMarkdown: `## 1. Analytical Component Method (Gold Standard)
For any collection of coplanar vectors $\\vec{F}_1, \\vec{F}_2, \\dots, \\vec{F}_n$ at angles $\\theta_i$ measured counterclockwise from $+x$:
$$R_x = \\sum_{i=1}^n F_i\\cos\\theta_i, \\qquad R_y = \\sum_{i=1}^n F_i\\sin\\theta_i$$
$$R = \\sqrt{R_x^2 + R_y^2}, \\qquad \\theta = \\tan^{-1}\\!\\left(\\frac{R_y}{R_x}\\right) \\text{ (+ quadrant adjustment!)}$$
- **Two-vector cosine law:** $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\phi}$ (where $\\phi$ is the angle *between* the tails of $\\vec{A}$ and $\\vec{B}$).
- **Equilibrant:** $\\vec{E} = -\\vec{R}$ (same magnitude, opposite direction $180^\\circ$ away, producing $\\sum\\vec{F} = \\vec{0}$).

## 2. Worked Examples

### Worked Example 1 — Multi-Force Resultant, Quadrant Angle & Equilibrant
**Problem:** Three coplanar forces act on a mooring ring:
- $\\vec{F}_1 = 80\\,\\text{N}$ at $30^\\circ$ above $+x$,
- $\\vec{F}_2 = 120\\,\\text{N}$ at $145^\\circ$ from $+x$,
- $\\vec{F}_3 = 60\\,\\text{N}$ pointing due $-y$ ($270^\\circ$).
Find the resultant $\\vec{R}$ (magnitude and direction) and the equilibrant force $\\vec{E}$.

**Solution:**
| Force | $F$ (N) | $\\theta$ | $F_x = F\\cos\\theta$ (N) | $F_y = F\\sin\\theta$ (N) |
| :--- | :---: | :---: | :---: | :---: |
| $\\vec{F}_1$ | $80$ | $30^\\circ$ | $+69.28$ | $+40.00$ |
| $\\vec{F}_2$ | $120$ | $145^\\circ$ | $-98.30$ | $+68.83$ |
| $\\vec{F}_3$ | $60$ | $270^\\circ$ | $0.00$ | $-60.00$ |
| **Sum** | — | — | **$R_x = -29.02$** | **$R_y = +48.83$** |

- Magnitude: $R = \\sqrt{(-29.02)^2 + (48.83)^2} = \\sqrt{842.2 + 2384.4} = \\mathbf{56.8\\,\\text{N}}$.
- Reference angle: $\\alpha = \\tan^{-1}(48.83/29.02) = 59.3^\\circ$.
- Since $R_x < 0$ and $R_y > 0$, $\\vec{R}$ lies in **Quadrant II**: $\\theta_R = 180^\\circ - 59.3^\\circ = \\mathbf{120.7^\\circ}$ from $+x$.
- **Equilibrant $\\vec{E} = -\\vec{R}$:** **$56.8\\,\\text{N}$ at $120.7^\\circ + 180^\\circ = \\mathbf{300.7^\\circ}$** (Quadrant IV).

### Worked Example 2 — Inclined-Plane Resolution & Wind Triangle
**Problem:** A $50\\,\\text{kg}$ crate rests on a $28^\\circ$ incline ($g = 9.81\\,\\text{m s}^{-2}$). Resolve its weight $\\vec{W}$ parallel and perpendicular to the plane. Then determine the required heading for a pilot flying at airspeed $250\\,\\text{km h}^{-1}$ to travel due North against a $50\\,\\text{km h}^{-1}$ wind blowing from the West.

**Solution:**
1. **Incline resolution:** $W = mg = 490.5\\,\\text{N}$.
   - Parallel (down-plane): $W_\\parallel = mg\\sin 28^\\circ = 490.5(0.4695) = \\mathbf{230.3\\,\\text{N}}$.
   - Perpendicular (into-plane): $W_\\perp = mg\\cos 28^\\circ = 490.5(0.8829) = \\mathbf{433.1\\,\\text{N}}$.
2. **Pilot heading:** Wind blows **Eastward** ($+50\\hat{i}$). To cancel East drift, pilot sets $v_{p,x} = -50\\,\\text{km h}^{-1}$:
   - $\\sin\\theta = 50/250 = 0.200 \\implies \\theta = \\mathbf{11.5^\\circ\\text{ West of North}}$ (bearing $348.5^\\circ$).
   - Ground speed due North: $v_g = \\sqrt{250^2 - 50^2} = \\mathbf{244.9\\,\\text{km h}^{-1}}$.

## 3. Common Mistakes & Exam Traps
1. **Blindly trusting calculator $\\tan^{-1}(R_y/R_x)$:** Calculators only output Quadrant I/IV ($-90^\\circ$ to $+90^\\circ$)! Always inspect the **signs of $(R_x, R_y)$** and add $180^\\circ$ when $R_x < 0$.
2. **Swapping $\\sin$ and $\\cos$ on inclined planes:** Parallel component is **$mg\\sin\\theta$** (goes to $0$ as $\\theta\\to 0$!) and normal component is **$mg\\cos\\theta$**.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Two forces $10\\,\\text{N}$ and $16\\,\\text{N}$ act with an angle of $60^\\circ$ between them. Find their resultant.
   - *Solution:* $R = \\sqrt{100 + 256 + 2(10)(16)(0.5)} = \\sqrt{516} = \\mathbf{22.7\\,\\text{N}}$.`,
    keyEquations: [
      { label: 'Resultant Magnitude', expression: 'R = \\sqrt{R_x^2 + R_y^2}, \\quad R_x = \\sum F_i\\cos\\theta_i' },
      { label: 'Two-Vector Cosine Law', expression: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\phi}' },
      { label: 'Incline Weight Components', expression: 'W_\\parallel = mg\\sin\\theta, \\quad W_\\perp = mg\\cos\\theta' },
    ],
    examTips: [
      'Always sketch the $(R_x, R_y)$ vector arrow in its proper quadrant BEFORE reading off $\\tan^{-1}$.',
      'Check inclined-plane limits: at $\\theta = 0^\\circ$, $W_\\parallel$ must be $0$ (picks $\\sin$) and $W_\\perp$ must be $mg$ (picks $\\cos$).',
    ],
  },

  'phy101-t06': {
    estimatedMinutes: 55,
    objectives: [
      'Distinguish average vs. instantaneous velocity and acceleration using calculus ($v = dx/dt$, $a = dv/dt = v\\,dv/dx$).',
      'Apply and derive the four SUVAT constant-acceleration equations and interpret $x$–$t$, $v$–$t$, and $a$–$t$ graphs.',
      'Solve multi-stage kinematics, free-fall, meeting/overtaking, and non-constant acceleration problems.',
    ],
    fullNoteMarkdown: `## 1. Calculus Kinematics & SUVAT Equations
For 1D motion along the $x$-axis:
$$v = \\frac{dx}{dt}, \\qquad a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}$$
When **$a = \\text{constant}$**, integrating yields the four SUVAT equations:
1. $v = u + at$
2. $s = ut + \\frac{1}{2}at^2$
3. $v^2 = u^2 + 2as$
4. $s = \\frac{1}{2}(u + v)t$

**Graph rules:** slope of $x$–$t$ $= v$; slope of $v$–$t$ $= a$; **signed area** under $v$–$t$ $= \\Delta x$ (unsigned area = total distance!).

## 2. Worked Examples

### Worked Example 1 — Variable Acceleration via Integration
**Problem:** A particle starts at $x_0 = 2.0\\,\\text{m}$ with $u = 3.0\\,\\text{m s}^{-1}$ and experiences $a(t) = (6t - 4)\\,\\text{m s}^{-2}$. Find: (a) $v(t)$ and $x(t)$; (b) the times when velocity is zero; (c) total **distance** travelled from $t = 0$ to $t = 3\\,\\text{s}$ (NOT just displacement!).

**Solution:**
- **(a)** Integrate:
  $$v(t) = 3 + \\int_0^t (6t' - 4)\\,dt' = \\mathbf{3t^2 - 4t + 3}$$
  Wait — check discriminant of $3t^2 - 4t + 3$: $16 - 36 < 0$ (never reverses!). Let's check displacement vs distance: since $v(t) > 0$ for all $t$, velocity never hits zero and distance equals displacement!
  $$x(t) = 2 + \\int_0^t (3t'^2 - 4t' + 3)\\,dt' = \\mathbf{t^3 - 2t^2 + 3t + 2}$$
- **(b)** Since $\\Delta = (-4)^2 - 4(3)(3) = -20 < 0$, the particle **never stops** (minimum speed occurs at $a=0 \\implies t = \\frac{2}{3}\\,\\text{s}$, $v_{\\min} = \\frac{5}{3}\\,\\text{m s}^{-1}$).
- **(c)** Distance $= x(3) - x(0) = (27 - 18 + 9 + 2) - 2 = \\mathbf{18.0\\,\\text{m}}$.

### Worked Example 2 — Two-Object Vertical Throw & Catch (Free Fall)
**Problem:** A ball is thrown vertically **upward** from ground level at $u_1 = 25.0\\,\\text{m s}^{-1}$. Exactly $1.50\\,\\text{s}$ later, a second ball is dropped from rest from a balcony $h = 45.0\\,\\text{m}$ directly above ($g = 9.81\\,\\text{m s}^{-2}$). When and at what height do they collide?

**Solution:**
Measure $y$ upward from ground, $t = 0$ when ball 1 is launched:
- Ball 1: $y_1(t) = 25.0t - \\frac{1}{2}(9.81)t^2 = 25.0t - 4.905t^2$
- Ball 2 (released at $t = 1.50\\,\\text{s}$, valid for $t \\ge 1.50$): $y_2(t) = 45.0 - 4.905(t - 1.50)^2$
Set $y_1 = y_2$ (notice $-4.905t^2$ cancels cleanly!):
$$25.0t - 4.905t^2 = 45.0 - 4.905(t^2 - 3.00t + 2.25)$$
$$25.0t = 45.0 + 14.715t - 11.036$$
$$10.285t = 33.964 \\implies \\mathbf{t = 3.30\\,\\text{s}}$$
Height: $y_1(3.30) = 25.0(3.30) - 4.905(3.30)^2 = 82.50 - 53.42 = \\mathbf{29.1\\,\\text{m}}$ above ground!
Check ball 2: $45.0 - 4.905(1.80)^2 = 45.0 - 15.89 = 29.1\\,\\text{m}$. $\\checkmark$

### Worked Example 3 — Velocity-Dependent Acceleration ($a = -kv^2$)
**Problem:** A boat coasting with engine off enters water at $v_0 = 8.0\\,\\text{m s}^{-1}$ and experiences $a = -0.25v^2$ (SI units). Derive $v(x)$ and find the speed after coasting $x = 4.0\\,\\text{m}$.

**Solution:**
Use $a = v\\dfrac{dv}{dx}$:
$$v\\frac{dv}{dx} = -0.25v^2 \\implies \\frac{dv}{v} = -0.25\\,dx$$
Integrate from $(0, v_0)$ to $(x, v)$:
$$\\ln\\!\\left(\\frac{v}{v_0}\\right) = -0.25x \\implies v(x) = v_0 e^{-0.25x}$$
At $x = 4.0\\,\\text{m}$: $v = 8.0 e^{-1.00} = \\mathbf{2.94\\,\\text{m s}^{-1}}$.

## 3. Common Mistakes & Exam Traps
1. **Using SUVAT when acceleration depends on $t$ or $x$:** Never apply $s = ut + \\frac{1}{2}at^2$ to $a(t) = 6t - 4$ — **integrate** instead!
2. **Confusing distance with displacement:** Split integrals at every root where $v(t) = 0$ and sum absolute values $|\\Delta x|$.
3. **Mixing sign conventions in free fall:** Pick **one** positive axis (e.g., UP $+$, so $g = -9.81\\,\\text{m s}^{-2}$) and keep it strictly consistent.

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A car accelerates from rest at $2.5\\,\\text{m s}^{-2}$ for $8\\,\\text{s}$, cruises for $12\\,\\text{s}$, then brakes uniformly to rest in $5\\,\\text{s}$. Find total distance.
   - *Solution:* $v_{\\max} = 20\\,\\text{m s}^{-1}$. Area of trapezoid $= \\frac{1}{2}(25 + 12)(20) = \\mathbf{370\\,\\text{m}}$.`,
    keyEquations: [
      { label: 'Calculus Definitions', expression: 'v = \\frac{dx}{dt}, \\quad a = \\frac{dv}{dt} = v\\frac{dv}{dx}' },
      { label: 'Constant-a Equations', expression: 'v = u+at, \\; s = ut+\\frac{1}{2}at^2, \\; v^2 = u^2+2as' },
    ],
    examTips: [
      'When acceleration is given as a function of position $a(x)$ or velocity $a(v)$, immediately switch to $a = v\\,dv/dx$.',
      'Always check if a particle turns around ($v(t)=0$) inside the interval before reporting total distance travelled.',
    ],
  },

  'phy101-t07': {
    estimatedMinutes: 45,
    objectives: [
      'Represent planar motion using $\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}$, velocity $\\vec{v} = d\\vec{r}/dt$, and acceleration $\\vec{a} = d\\vec{v}/dt$.',
      'Decompose total acceleration into tangential ($a_t = dv/dt$) and normal/centripetal ($a_n = v^2/\\rho$) components.',
      'Solve relative velocity problems in 2D (boats crossing rivers, aircraft in crosswinds, raindrop angles).',
    ],
    fullNoteMarkdown: `## 1. Planar Vector Kinematics & Relative Velocity
$$\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}, \\qquad \\vec{v} = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j}, \\qquad \\vec{a} = \\frac{d^2x}{dt^2}\\hat{i} + \\frac{d^2y}{dt^2}\\hat{j}$$
- **Intrinsic (tangential–normal) components:**
  - $a_t = \\dfrac{dv}{dt} = \\dfrac{\\vec{a}\\cdot\\vec{v}}{|\\vec{v}|}$ (changes **speed**).
  - $a_n = \\dfrac{v^2}{\\rho} = \\sqrt{|\\vec{a}|^2 - a_t^2}$ (changes **direction**; $\\rho =$ radius of curvature).
- **Galilean Relative Velocity:** $\\vec{v}_{A/C} = \\vec{v}_{A/B} + \\vec{v}_{B/C}$ (note inner subscripts cancel!).

## 2. Worked Examples

### Worked Example 1 — Curvature, $a_t$, and $a_n$ for a Parametric Curve
**Problem:** A drone moves along $\\vec{r}(t) = (3t^2)\\hat{i} + (4t - t^3)\\hat{j}$ (metres). At $t = 1.0\\,\\text{s}$, compute: (a) $\\vec{v}, |\\vec{v}|, \\vec{a}$; (b) $a_t$ and $a_n$; (c) the radius of curvature $\\rho$.

**Solution:**
- **(a)** $\\vec{v}(t) = (6t)\\hat{i} + (4 - 3t^2)\\hat{j}$; $\\vec{a}(t) = 6\\hat{i} - (6t)\\hat{j}$.
  At $t = 1.0\\,\\text{s}$: $\\vec{v} = 6\\hat{i} + 1\\hat{j}\\,\\text{m s}^{-1}$ ($|\\vec{v}| = \\sqrt{37} = \\mathbf{6.083\\,\\text{m s}^{-1}}$); $\\vec{a} = 6\\hat{i} - 6\\hat{j}\\,\\text{m s}^{-2}$ ($|\\vec{a}| = 6\\sqrt{2} = 8.485\\,\\text{m s}^{-2}$).
- **(b)** Tangential acceleration:
  $$a_t = \\frac{\\vec{a}\\cdot\\vec{v}}{|\\vec{v}|} = \\frac{(6)(6) + (-6)(1)}{\\sqrt{37}} = \\frac{30}{\\sqrt{37}} = \\mathbf{4.932\\,\\text{m s}^{-2}}$$
  Normal acceleration:
  $$a_n = \\sqrt{|\\vec{a}|^2 - a_t^2} = \\sqrt{72 - \\frac{900}{37}} = \\sqrt{\\frac{1764}{37}} = \\frac{42}{\\sqrt{37}} = \\mathbf{6.905\\,\\text{m s}^{-2}}$$
- **(c)** Radius of curvature: $\\rho = \\dfrac{v^2}{a_n} = \\dfrac{37}{42/\\sqrt{37}} = \\dfrac{37^{3/2}}{42} = \\mathbf{5.36\\,\\text{m}}$.

### Worked Example 2 — River Crossing (Shortest Time vs. Shortest Path)
**Problem:** A river $240\\,\\text{m}$ wide flows East at $v_r = 3.0\\,\\text{m s}^{-1}$. A motorboat moves at $v_{b/r} = 5.0\\,\\text{m s}^{-1}$ relative to water. Compare: (a) heading due North (**shortest time**); (b) landing directly opposite (**shortest path**).

**Solution:**
- **(a) Shortest time** ($t = W/v_{b/r}$): $t = 240/5.0 = \\mathbf{48.0\\,\\text{s}}$. Downstream drift $= 3.0 \\times 48.0 = \\mathbf{144\\,\\text{m East}}$.
- **(b) Shortest path** (aim upstream to cancel drift): $\\sin\\theta = 3.0/5.0 = 0.600 \\implies \\theta = \\mathbf{36.9^\\circ\\text{ West of North}}$. Net North speed $= \\sqrt{5^2 - 3^2} = 4.0\\,\\text{m s}^{-1}$; crossing time $t = 240/4.0 = \\mathbf{60.0\\,\\text{s}}$ (zero drift!).

## 3. Common Mistakes & Exam Traps
1. **Confusing $|\\vec{a}|$ with $dv/dt$:** $dv/dt$ is ONLY the **tangential** component $a_t$; total acceleration magnitude is $\\sqrt{a_t^2 + a_n^2}$.
2. **Thinking crossing time depends on river speed** when aiming straight across: the $y$-component of velocity is $v_{b/r}$, independent of $v_r$!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A cyclist rides East at $12\\,\\text{m s}^{-1}$ while rain falls vertically at $16\\,\\text{m s}^{-1}$. Find the apparent velocity and tilt angle of the rain relative to the cyclist.
   - *Solution:* $\\vec{v}_{r/c} = -12\\hat{i} - 16\\hat{j}$; speed $= \\mathbf{20\\,\\text{m s}^{-1}}$, tilted $\\tan^{-1}(12/16) = \\mathbf{36.9^\\circ}$ from vertical (blowing into the cyclist's face).`,
    keyEquations: [
      { label: 'Tangential & Normal Accel', expression: 'a_t = \\frac{\\vec{a}\\cdot\\vec{v}}{v}, \\quad a_n = \\frac{v^2}{\\rho} = \\sqrt{a^2 - a_t^2}' },
      { label: 'Relative Velocity', expression: '\\vec{v}_{A/C} = \\vec{v}_{A/B} + \\vec{v}_{B/C}' },
    ],
    examTips: [
      'Use the inner-subscript chain rule $\\vec{v}_{A/C} = \\vec{v}_{A/B} + \\vec{v}_{B/C}$ so you never subtract when you should add!',
      'At a maximum/minimum of speed, $a_t = 0$ and the acceleration vector is purely perpendicular to velocity.',
    ],
  },

  'phy101-t08': {
    estimatedMinutes: 55,
    objectives: [
      'Derive trajectory equation, time of flight, maximum height, and horizontal range of a projectile neglecting air resistance.',
      'Solve asymmetric launch/landing heights, inclined-plane projectiles, and minimum-speed clearance problems.',
      'Interpret complementary angles ($\\theta$ and $90^\\circ - \\theta$) giving equal level-ground ranges.',
    ],
    fullNoteMarkdown: `## 1. Independent Motion & Trajectory Equation
For launch speed $u$ at angle $\\theta$ above horizontal from $(0,0)$ with $a_x = 0, a_y = -g$:
$$x(t) = (u\\cos\\theta)\\,t, \\qquad y(t) = (u\\sin\\theta)\\,t - \\frac{1}{2}gt^2$$
Eliminating $t$ gives the exact parabolic **trajectory equation**:
$$y(x) = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta - \\frac{gx^2}{2u^2}(1 + \\tan^2\\theta)$$
*(For **level landing** $y = 0$ only!)*:
- Time to peak: $t_p = \\dfrac{u\\sin\\theta}{g}$ &emsp; Total time: $T = \\dfrac{2u\\sin\\theta}{g}$
- Max height: $H = \\dfrac{u^2\\sin^2\\theta}{2g}$ &emsp; Horizontal range: $R = \\dfrac{u^2\\sin 2\\theta}{g}$ (max at $\\theta = 45^\\circ$, equal for $\\theta$ and $90^\\circ - \\theta$).

## 2. Worked Examples

### Worked Example 1 — Elevated Cliff Launch & Impact Velocity
**Problem:** A stone is launched from a $40.0\\,\\text{m}$ cliff at $u = 30.0\\,\\text{m s}^{-1}$ at $\\theta = 35.0^\\circ$ above the horizontal ($g = 9.81\\,\\text{m s}^{-2}$). Find: (a) time of flight; (b) horizontal range; (c) max height above sea level; (d) impact speed and angle below horizontal.

**Solution:**
Components: $u_x = 30.0\\cos 35^\\circ = 24.57\\,\\text{m s}^{-1}$; $u_y = 30.0\\sin 35^\\circ = 17.21\\,\\text{m s}^{-1}$.
- **(a) Time of flight** (set $y = -40.0\\,\\text{m}$):
  $$-40.0 = 17.21t - 4.905t^2 \\implies 4.905t^2 - 17.21t - 40.0 = 0$$
  $$t = \\frac{17.21 + \\sqrt{17.21^2 + 4(4.905)(40.0)}}{2(4.905)} = \\frac{17.21 + \\sqrt{1080.9}}{9.81} = \\frac{17.21 + 32.88}{9.81} = \\mathbf{5.11\\,\\text{s}}$$
- **(b) Horizontal range:** $x = u_x t = 24.57 \\times 5.11 = \\mathbf{125.5\\,\\text{m}}$.
- **(c) Max height above sea:** $H_{\\text{sea}} = 40.0 + \\dfrac{u_y^2}{2g} = 40.0 + \\dfrac{296.2}{19.62} = \\mathbf{55.1\\,\\text{m}}$.
- **(d) Impact velocity:** $v_x = 24.57\\,\\text{m s}^{-1}$; $v_y = 17.21 - 9.81(5.11) = -32.92\\,\\text{m s}^{-1}$.
  $$v = \\sqrt{24.57^2 + (-32.92)^2} = \\mathbf{41.1\\,\\text{m s}^{-1}} \\quad \\text{(check energy: }\\sqrt{30^2 + 2(9.81)(40)} = 41.05\\,\\text{m s}^{-1}\\checkmark\\text{!)}$$
  Angle: $\\phi = \\tan^{-1}(32.92/24.57) = \\mathbf{53.3^\\circ\\text{ below horizontal}}$.

### Worked Example 2 — Clearing a Wall (Two Possible Angles!)
**Problem:** A ball kicked at $u = 25.0\\,\\text{m s}^{-1}$ must pass cleanly through a target window $10.0\\,\\text{m}$ high situated $35.0\\,\\text{m}$ horizontally away. Find the **two** possible launch angles $\\theta$.

**Solution:**
Substitute $x = 35.0, y = 10.0, u = 25.0, g = 9.81$ into the quadratic-in-$\\tan\\theta$ trajectory equation:
$$10.0 = 35.0\\tan\\theta - \\frac{9.81(35.0)^2}{2(25.0)^2}(1 + \\tan^2\\theta)$$
Notice $k = \\dfrac{12{,}017.25}{1250} = 9.614$:
$$9.614\\tan^2\\theta - 35.0\\tan\\theta + 19.614 = 0$$
$$\\tan\\theta = \\frac{35.0 \\pm \\sqrt{1225 - 4(9.614)(19.614)}}{19.228} = \\frac{35.0 \\pm \\sqrt{470.7}}{19.228} = \\frac{35.0 \\pm 21.70}{19.228}$$
- Low trajectory: $\\tan\\theta_1 = 0.692 \\implies \\mathbf{\\theta_1 = 34.7^\\circ}$
- High lob trajectory: $\\tan\\theta_2 = 2.949 \\implies \\mathbf{\\theta_2 = 71.3^\\circ}$

## 3. Common Mistakes & Exam Traps
1. **Using $R = u^2\\sin 2\\theta/g$ on cliff/elevated landings:** That formula ONLY holds when $y_{\\text{launch}} = y_{\\text{land}}$!
2. **Thinking velocity = 0 at the peak:** Only **$v_y = 0$**; horizontal speed $v_x = u\\cos\\theta$ and acceleration $a_y = -g$ remain non-zero!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Prove that for a projectile launched up a slope of inclination $\\beta$, the range along the slope is maximised when $\\theta = \\frac{\\pi}{4} + \\frac{\\beta}{2}$ (angle bisector of vertical and slope!).
   - *Solution:* Substitute $y = x\\tan\\beta$ into the trajectory equation, solve for $x$, write $R_s = x/\\cos\\beta = \\dfrac{2u^2\\cos\\theta\\sin(\\theta-\\beta)}{g\\cos^2\\beta} = \\dfrac{u^2[\\sin(2\\theta-\\beta) - \\sin\\beta]}{g\\cos^2\\beta}$. Maximised when $\\sin(2\\theta-\\beta) = 1 \\implies 2\\theta - \\beta = 90^\\circ \\implies \\mathbf{\\theta = 45^\\circ + \\beta/2}$. $\\square$`,
    keyEquations: [
      { label: 'Trajectory Equation', expression: 'y = x\\tan\\theta - \\frac{gx^2}{2u^2}(1+\\tan^2\\theta)' },
      { label: 'Level Range & Height', expression: 'R = \\frac{u^2\\sin 2\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}' },
      { label: 'Level Time of Flight', expression: 'T = \\frac{2u\\sin\\theta}{g}' },
    ],
    examTips: [
      'Always verify cliff-impact speed using conservation of energy: $v = \\sqrt{u^2 + 2gh}$ — takes 5 seconds and guarantees no arithmetic slip!',
      'Using $1/\\cos^2\\theta = 1 + \\tan^2\\theta$ turns any "find launch angle to hit $(x,y)$" problem into a simple quadratic in $\\tan\\theta$.',
    ],
  },
};
