export const PHY103_DERIVATIONS_B: Record<string, string> = {
  'phy103-t11': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why No Heat Engine Can Be 100% Efficient (Deep Conceptual Explanation)
The First Law only forbids creating energy; the **Second Law** forbids turning *all* random heat into ordered work without dumping waste heat $Q_C$ to a colder reservoir:
- **Kelvin–Planck Statement**: No cyclic engine can absorb heat from one reservoir and convert 100% of it into work.
- **Clausius Statement**: Heat never flows spontaneously from a colder body to a hotter body without external work input.

### 2. First-Principles Derivation: Carnot Efficiency $\\eta_{\\max} = 1 - \\frac{T_C}{T_H}$
For a reversible Carnot cycle (2 isotherms at $T_H, T_C$ + 2 adiabats connecting $V_1 \\to V_2 \\to V_3 \\to V_4$):
- Heat absorbed on hot isotherm: $Q_H = nRT_H\\ln(V_2/V_1)$.
- Heat rejected on cold isotherm: $Q_C = nRT_C\\ln(V_3/V_4)$.
- Adiabat linking $(2 \\to 3)$: $T_H V_2^{\\gamma-1} = T_C V_3^{\\gamma-1}$.
- Adiabat linking $(4 \\to 1)$: $T_H V_1^{\\gamma-1} = T_C V_4^{\\gamma-1}$.
Divide the two adiabats: $\\left(\\frac{V_2}{V_1}\\right)^{\\gamma-1} = \\left(\\frac{V_3}{V_4}\\right)^{\\gamma-1} \\implies \\frac{V_2}{V_1} = \\frac{V_3}{V_4}$.
Therefore $\\ln(V_2/V_1) = \\ln(V_3/V_4)$ cancels cleanly in the ratio $\\frac{Q_C}{Q_H} = \\frac{T_C}{T_H}$, yielding:
$$\\eta_{\\max} = \\frac{W}{Q_H} = \\frac{Q_H - Q_C}{Q_H} = 1 - \\frac{Q_C}{Q_H} = 1 - \\frac{T_C}{T_H}$$
(**$T_H$ and $T_C$ MUST be in Kelvin!**)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A Carnot engine operates between $327^\\circ\\text{C}$ and $27^\\circ\\text{C}$, absorbing $800\\text{ J}$ per cycle. Find its efficiency, work output per cycle, and heat rejected. If run in reverse as a refrigerator, find its $\\text{COP}_{\\text{ref}}$.

**Step 1 — Convert both temperatures to Kelvin**:
- $T_H = 327 + 273 = 600\\text{ K}$
- $T_C = 27 + 273 = 300\\text{ K}$

**Step 2 — Carnot efficiency, work, and rejected heat**:
$$\\eta = 1 - \\frac{300}{600} = 1 - 0.50 = 0.50 = 50\\%$$
$$W = \\eta Q_H = 0.50 \\times 800 = 400\\text{ J}$$
$$Q_C = Q_H - W = 800 - 400 = 400\\text{ J}$$

**Step 3 — Refrigerator Coefficient of Performance**:
$$\\text{COP}_{\\text{ref}} = \\frac{Q_C}{W} = \\frac{T_C}{T_H - T_C} = \\frac{300}{600 - 300} = 1.0$$

**Common Mistake**: Plugging Celsius values directly: $1 - \\frac{27}{327} = 91.7\\%$ (completely wrong!).
`,

  'phy103-t12': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Entropy as Dispersal of Energy (Deep Conceptual Explanation)
Entropy ($S$, unit $\\text{J K}^{-1}$) is a **state function** quantifying energy dispersal / multiplicity of accessible microstates ($S = k_B\\ln\\Omega$).
For any **reversible** heat transfer at temperature $T$: $dS = \\frac{\\delta Q_{\\text{rev}}}{T}$.
For any spontaneous (irreversible) process in an isolated system: **$\\Delta S_{\\text{universe}} > 0$**.

### 2. First-Principles Derivation: Entropy Change of Heating & Mixing
For constant-pressure or solid/liquid heating from $T_1$ to $T_2$:
$$\\Delta S = \\int_{T_1}^{T_2} \\frac{mc\\,dT}{T} = mc\\ln\\!\\left(\\frac{T_2}{T_1}\\right)$$
For an ideal gas changing both $T$ and $V$ (from First Law $\\delta Q_{\\text{rev}} = nC_V\\,dT + \\frac{nRT}{V}\\,dV$, divide by $T$ and integrate):
$$\\Delta S = nC_V\\ln\\!\\left(\\frac{T_2}{T_1}\\right) + nR\\ln\\!\\left(\\frac{V_2}{V_1}\\right)$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: $0.50\\text{ kg}$ of ice at $0^\\circ\\text{C}$ melts completely into liquid water at $0^\\circ\\text{C}$ inside a large room at $27^\\circ\\text{C}$ ($L_f = 3.34 \\times 10^5\\text{ J kg}^{-1}$). Calculate $\\Delta S_{\\text{ice}}$, $\\Delta S_{\\text{room}}$, and $\\Delta S_{\\text{universe}}$.

**Step 1 — Heat absorbed by ice**:
$$Q = mL_f = 0.50 \\times 3.34 \\times 10^5 = 167{,}000\\text{ J}$$

**Step 2 — Entropy change of ice** (constant $T_{\\text{ice}} = 273\\text{ K}$):
$$\\Delta S_{\\text{ice}} = \\frac{+Q}{T_{\\text{ice}}} = \\frac{+167{,}000}{273} = +611.7\\text{ J K}^{-1}$$

**Step 3 — Entropy change of room** (loses $-Q$ at constant $T_{\\text{room}} = 300\\text{ K}$):
$$\\Delta S_{\\text{room}} = \\frac{-Q}{T_{\\text{room}}} = \\frac{-167{,}000}{300} = -556.7\\text{ J K}^{-1}$$

**Step 4 — Total universe entropy change**:
$$\\Delta S_{\\text{universe}} = 611.7 - 556.7 = +55.0\\text{ J K}^{-1} > 0$$
Positive sign confirms melting is **spontaneous and irreversible**!

**Common Mistake**: Using $T = 0$ in the denominator ($\\Delta S = Q/0$) instead of converting $0^\\circ\\text{C} \\to 273\\text{ K}$!
`,

  'phy103-t13': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Phase Angle & Energy Exchange in SHM (Deep Conceptual Explanation)
In $x(t) = A\\cos(\\omega t + \\phi)$, the phase constant $\\phi$ encodes the starting position and direction at $t = 0$.
Energy oscillates continuously between kinetic ($K = \\frac{1}{2}k(A^2 - x^2)$) and potential ($U = \\frac{1}{2}kx^2$), while total energy $E = \\frac{1}{2}kA^2$ stays strictly constant (frequency of $K$ and $U$ is **$2f$**, twice the oscillation frequency $f$!).

### 2. First-Principles Derivation: Where $K = U$
Set $\\frac{1}{2}k(A^2 - x^2) = \\frac{1}{2}kx^2$:
$$A^2 - x^2 = x^2 \\implies 2x^2 = A^2 \\implies x = \\pm\\frac{A}{\\sqrt{2}} \\approx \\pm 0.707A$$
(NOT at $x = A/2$, where $U$ is only $25\\%$ and $K$ is $75\\%$!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A particle executes SHM with equation $x(t) = 0.08\\cos(4\\pi t + \\frac{\\pi}{3})\\text{ m}$. Find:
(a) amplitude, frequency, and period;
(b) initial position and velocity at $t = 0$;
(c) maximum acceleration.

**Step 1 — Compare directly with $x(t) = A\\cos(\\omega t + \\phi)$**:
- Amplitude: $A = 0.08\\text{ m}$.
- Angular frequency: $\\omega = 4\\pi\\text{ rad s}^{-1}$.
- Frequency: $f = \\frac{\\omega}{2\\pi} = 2.0\\text{ Hz}$; Period: $T = \\frac{1}{f} = 0.50\\text{ s}$.

**Step 2 — Evaluate $x(0)$ and $v(0)$**:
- $x(0) = 0.08\\cos\\!\\left(\\frac{\\pi}{3}\\right) = 0.08(0.5) = +0.04\\text{ m}$.
- Differentiate: $v(t) = -0.08(4\\pi)\\sin(4\\pi t + \\frac{\\pi}{3})$.
- $v(0) = -0.32\\pi\\sin\\!\\left(\\frac{\\pi}{3}\\right) = -0.32\\pi\\left(\\frac{\\sqrt{3}}{2}\\right) = -0.871\\text{ m s}^{-1}$.

**Step 3 — Maximum acceleration**:
$$a_{\\max} = \\omega^2 A = (4\\pi)^2(0.08) = 16\\pi^2(0.08) = 12.6\\text{ m s}^{-2}$$

**Common Mistake**: Reporting the frequency of kinetic energy oscillation as $f$ instead of $2f$ (KE peaks *twice* every full cycle — once moving right and once moving left through $x = 0$!).
`,

  'phy103-t14': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Reading Travelling Wave Equations Instantly (Deep Conceptual Explanation)
A sinusoidal wave travelling along the $x$-axis has form $y(x, t) = A\\sin(kx \\mp \\omega t + \\phi)$:
- **Minus sign** ($kx - \\omega t$): travels in **$+x$** direction (right).
- **Plus sign** ($kx + \\omega t$): travels in **$-x$** direction (left).
- Wave number $k = \\frac{2\\pi}{\\lambda}$, angular frequency $\\omega = 2\\pi f = \\frac{2\\pi}{T}$, wave speed **$v = \\frac{\\omega}{k} = f\\lambda$**.
- Crucially: **wave speed $v$** (how fast the pattern advances) $\\neq$ **max particle speed $v_{p,\\max} = \\omega A$**!

### 2. First-Principles Proof: $y = f(x - vt)$ Solves the 1D Wave Equation
Let $u = x - vt$. By the chain rule:
- $\\frac{\\partial y}{\\partial x} = f'(u) \\implies \\frac{\\partial^2 y}{\\partial x^2} = f''(u)$.
- $\\frac{\\partial y}{\\partial t} = -v f'(u) \\implies \\frac{\\partial^2 y}{\\partial t^2} = (-v)^2 f''(u) = v^2 f''(u)$.
Equating $f''(u)$ yields the universal **1D Wave Equation**:
$$\\frac{\\partial^2 y}{\\partial x^2} = \\frac{1}{v^2}\\frac{\\partial^2 y}{\\partial t^2}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A progressive wave is given by $y(x, t) = 0.04\\sin(5\\pi x - 200\\pi t)\\text{ m}$ (SI units). Determine:
(a) amplitude, wavelength, frequency, period, wave speed, and travel direction;
(b) max transverse particle speed;
(c) phase difference between two points separated by $\\Delta x = 0.10\\text{ m}$.

**Step 1 — Match coefficients with $A\\sin(kx - \\omega t)$**:
- $A = 0.04\\text{ m}$, $k = 5\\pi\\text{ rad m}^{-1}$, $\\omega = 200\\pi\\text{ rad s}^{-1}$.
- Minus sign $\\implies$ travels in **$+x$ direction**.

**Step 2 — Derive $\\lambda, f, T, v$**:
- $\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi}{5\\pi} = 0.40\\text{ m}$.
- $f = \\frac{\\omega}{2\\pi} = \\frac{200\\pi}{2\\pi} = 100\\text{ Hz}$; $T = \\frac{1}{100} = 0.010\\text{ s}$.
- $v = f\\lambda = 100(0.40) = 40\\text{ m s}^{-1}$ (check: $\\omega/k = 200\\pi/5\\pi = 40\\text{ m s}^{-1}$ ✓).

**Step 3 — Max particle speed & phase difference**:
- $v_{p,\\max} = \\omega A = 200\\pi(0.04) = 8\\pi \\approx 25.1\\text{ m s}^{-1}$.
- $\\Delta\\phi = k\\Delta x = 5\\pi(0.10) = 0.5\\pi = \\frac{\\pi}{2}\\text{ rad}$ ($90^\\circ$).

**Common Mistake**: Reporting wave speed as $200\\pi$ or confusing $v = \\omega/k$ with particle speed $v_{p,\\max} = \\omega A$!
`,

  'phy103-t15': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Wave Intensity & Inverse-Square Law (Deep Conceptual Explanation)
For a wave of amplitude $A$ and frequency $f$, energy flux (intensity $I = \\text{Power}/\\text{Area}$, unit $\\text{W m}^{-2}$) satisfies:
$$I \\propto A^2 f^2$$
When an isotropic point source radiates total power $P$ equally into 3D space, at distance $r$ that power spreads over sphere area $4\\pi r^2$:
$$I = \\frac{P}{4\\pi r^2} \\implies I \\propto \\frac{1}{r^2} \\quad \\text{and} \\quad A \\propto \\frac{1}{r}$$
Notice: doubling the distance cuts **intensity** to $\\frac{1}{4}$, while cutting **amplitude** to $\\frac{1}{2}$!

### 2. First-Principles Derivation: Young's Double-Slit Fringe Spacing
Two coherent slits separated by $d$ illuminate a screen distance $D \\gg d$ away. Path difference to a point at height $y$ is $\\Delta = d\\sin\\theta \\approx d\\tan\\theta = \\frac{dy}{D}$.
- Constructive interference (bright fringes): $\\frac{dy_m}{D} = m\\lambda \\implies y_m = \\frac{m\\lambda D}{d}$ ($m = 0, \\pm 1, \\pm 2, \\ldots$).
- Fringe separation: $\\Delta y = y_{m+1} - y_m = \\frac{\\lambda D}{d}$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: In a double-slit experiment with $d = 0.50\\text{ mm}$, $D = 2.0\\text{ m}$, and $\\lambda = 550\\text{ nm}$, find:
(a) fringe spacing $\\Delta y$;
(b) distance from central bright fringe to the 3rd **dark** fringe;
(c) what happens to $\\Delta y$ if the apparatus is submerged in water ($n = 1.33$).

**Step 1 — Convert everything to metres**:
- $d = 5.0 \\times 10^{-4}\\text{ m}$, $D = 2.0\\text{ m}$, $\\lambda = 5.50 \\times 10^{-7}\\text{ m}$.

**Step 2 — Bright fringe spacing**:
$$\\Delta y = \\frac{\\lambda D}{d} = \\frac{(5.50 \\times 10^{-7})(2.0)}{5.0 \\times 10^{-4}} = 2.20 \\times 10^{-3}\\text{ m} = 2.20\\text{ mm}$$

**Step 3 — 3rd dark fringe** (dark fringes at $(m + \\frac{1}{2})\\Delta y$ with $m = 0, 1, 2$ for 1st, 2nd, 3rd):
$$y_{\\text{3rd dark}} = \\left(2 + \\frac{1}{2}\\right)\\Delta y = 2.5 \\times 2.20 = 5.50\\text{ mm}$$

**Step 4 — Submerged in water**:
Wavelength drops to $\\lambda' = \\lambda/n = 550/1.33 = 413.5\\text{ nm}$ (frequency stays unchanged!), so:
$$\\Delta y' = \\frac{\\Delta y}{n} = \\frac{2.20}{1.33} = 1.65\\text{ mm}$$

**Common Mistake**: Using $3.5\\Delta y$ for the 3rd dark fringe instead of $2.5\\Delta y$ (remember the 1st dark fringe is at $0.5\\Delta y$!).
`,

  'phy103-t16': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Speed of Sound & Decibel Scale Intuition (Deep Conceptual Explanation)
Sound is a **longitudinal** mechanical wave travelling fastest in solids, slower in liquids, slowest in gases ($v = \\sqrt{B/\\rho}$ in fluids; $v = \\sqrt{\\gamma RT/M}$ in ideal gases — note speed depends on $\\sqrt{T}$, **independent of pressure** at constant $T$!).
Because human ears span 12 orders of magnitude in intensity, we use the logarithmic **decibel** scale:
$$\\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right) \\qquad (I_0 = 1.0 \\times 10^{-12}\\text{ W m}^{-2})$$
**Handy benchmark**: $+3\\text{ dB} \\approx 2\\times$ intensity; $+10\\text{ dB} = 10\\times$ intensity; $+20\\text{ dB} = 100\\times$ intensity!

### 2. First-Principles Derivation: Decibel Change with Distance
From $I_1 = \\frac{P}{4\\pi r_1^2}$ and $I_2 = \\frac{P}{4\\pi r_2^2}$, $\\frac{I_2}{I_1} = \\left(\\frac{r_1}{r_2}\\right)^2$. Subtract decibel levels:
$$\\beta_2 - \\beta_1 = 10\\log_{10}\\!\\left(\\frac{I_2}{I_1}\\right) = 10\\log_{10}\\!\\left(\\frac{r_1}{r_2}\\right)^2 = 20\\log_{10}\\!\\left(\\frac{r_1}{r_2}\\right)$$
Doubling distance ($r_2 = 2r_1$) lowers sound level by $20\\log_{10}(2) \\approx 6.0\\text{ dB}$!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A siren emits $80\\text{ dB}$ at $r_1 = 5.0\\text{ m}$. Find:
(a) the sound intensity $I_1$ at $5.0\\text{ m}$;
(b) total acoustic power $P$ of the siren;
(c) the sound level $\\beta_2$ at $r_2 = 50\\text{ m}$.

**Step 1 — Invert decibel formula for $I_1$**:
$$80 = 10\\log_{10}\\!\\left(\\frac{I_1}{10^{-12}}\\right) \\implies \\frac{I_1}{10^{-12}} = 10^8 \\implies I_1 = 10^{-4}\\text{ W m}^{-2}$$

**Step 2 — Total power**:
$$P = I_1(4\\pi r_1^2) = (10^{-4})(4\\pi)(25) = 0.0314\\text{ W}$$

**Step 3 — Sound level at $50\\text{ m}$ ($r_2/r_1 = 10$)**:
$$\\beta_2 = \\beta_1 + 20\\log_{10}\\!\\left(\\frac{5.0}{50}\\right) = 80 + 20(-1) = 60\\text{ dB}$$

**Common Mistake**: Thinking two identical $80\\text{ dB}$ speakers produce $160\\text{ dB}$ — doubling intensity adds only **$3\\text{ dB}$**, giving $83\\text{ dB}$!
`,

  'phy103-t17': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. What Changes & What Never Changes During Refraction (Deep Conceptual Explanation)
When a wave crosses from medium 1 to medium 2:
- **Frequency $f$ NEVER changes** (set strictly by the oscillating source).
- **Speed $v$ and wavelength $\\lambda$ change proportionally**: $\\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1}$.
- **Total Internal Reflection (TIR)** happens *only* when light travels from **optically denser $\\to$ less dense** ($n_1 > n_2$) and $\\theta_1 > \\theta_c$, where $\\sin\\theta_c = \\frac{n_2}{n_1}$.

### 2. First-Principles Derivation: Snell's Law (from Huygens' Principle / Wavefronts)
A flat wavefront hits the boundary at angle $\\theta_1$. In time $\\Delta t$, the side still in medium 1 travels distance $d_1 = v_1\\Delta t$ before reaching the boundary, while the refracted side advances $d_2 = v_2\\Delta t$ inside medium 2. Both right triangles share the same hypotenuse $H$ along the boundary:
$$\\sin\\theta_1 = \\frac{v_1\\Delta t}{H}, \\qquad \\sin\\theta_2 = \\frac{v_2\\Delta t}{H}$$
Divide the two equations ($\\Delta t$ and $H$ cancel!):
$$\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1} \\implies \\mathbf{n_1\\sin\\theta_1 = n_2\\sin\\theta_2}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A glass optical fibre core ($n_1 = 1.50$) is coated with cladding ($n_2 = 1.44$). Light in air ($n_0 = 1.00$) enters the end face. Find:
(a) critical angle $\\theta_c$ at the core–cladding boundary;
(b) maximum acceptance angle $\\theta_{\\max}$ in air for guided TIR.

**Step 1 — Critical angle inside core**:
$$\\sin\\theta_c = \\frac{n_2}{n_1} = \\frac{1.44}{1.50} = 0.9600 \\implies \\theta_c = \\arcsin(0.9600) = 73.74^\\circ$$

**Step 2 — Angle to normal at end face**:
The refracted ray strikes the side wall at $\\theta_c = 73.74^\\circ$, so it makes angle $\\alpha = 90^\\circ - 73.74^\\circ = 16.26^\\circ$ with the fibre axis (end-face normal).

**Step 3 — Apply Snell's Law at air–core face**:
$$n_0\\sin\\theta_{\\max} = n_1\\sin\\alpha = 1.50\\sin 16.26^\\circ = 1.50(0.2800) = 0.4200$$
(Sanity check using $\\text{NA} = \\sqrt{n_1^2 - n_2^2} = \\sqrt{2.25 - 2.0736} = \\sqrt{0.1764} = 0.4200$ ✓)
$$\\theta_{\\max} = \\arcsin(0.4200) = 24.8^\\circ$$

**Common Mistake**: Computing $\\sin\\theta_c = 1.50/1.44 = 1.04$ (impossible!) — always put the **smaller** index on top!
`,

  'phy103-t18': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Principle of Superposition & Beats (Deep Conceptual Explanation)
When two waves overlap, total displacement is their algebraic sum: $y = y_1 + y_2$.
- **Constructive**: path difference $\\Delta = m\\lambda$ (phase $\\Delta\\phi = 2m\\pi$).
- **Destructive**: path difference $\\Delta = (m + \\frac{1}{2})\\lambda$ (phase $\\Delta\\phi = (2m+1)\\pi$).
- **Beats**: two slightly different frequencies $f_1, f_2$ drift in and out of phase, pulsing at **beat frequency $f_b = |f_1 - f_2|$**!

### 2. First-Principles Derivation of Beat Frequency
Sum two equal-amplitude waves at $x = 0$: $y = A\\cos(2\\pi f_1 t) + A\\cos(2\\pi f_2 t)$.
Use the sum-to-product identity $\\cos P + \\cos Q = 2\\cos\\!\\left(\\frac{P-Q}{2}\\right)\\cos\\!\\left(\\frac{P+Q}{2}\\right)$:
$$y = \\underbrace{2A\\cos\\!\\left(2\\pi\\frac{f_1 - f_2}{2}t\\right)}_{\\text{slow envelope}} \\cos\\!\\left(2\\pi\\frac{f_1 + f_2}{2}t\\right)$$
The ear hears the rapid average frequency $\\frac{f_1 + f_2}{2}$ pulsing in loudness. Because loudness peaks at **both** $+2A$ and $-2A$ (twice per cycle of the envelope!), the beat frequency is **$2 \\times \\frac{|f_1 - f_2|}{2} = |f_1 - f_2|$**!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A tuning fork $X$ produces $5\\text{ beats s}^{-1}$ with a standard $440\\text{ Hz}$ fork. When a tiny piece of wax is added to $X$ (lowering its frequency), the beat rate drops to $2\\text{ beats s}^{-1}$. Find the original frequency of $X$.

**Step 1 — Write both initial candidates**:
$$|f_X - 440| = 5 \\implies f_X = 445\\text{ Hz} \\quad \\text{or} \\quad f_X = 435\\text{ Hz}$$

**Step 2 — Apply the loading (wax) test**:
Adding wax increases inertia, so $f_X$ **decreases**:
- If originally $445\\text{ Hz}$, lowering it moves it **closer to $440$** $\\implies$ beat rate **decreases** ($5 \\to 2$, matches!).
- If originally $435\\text{ Hz}$, lowering it moves it **farther from $440$** $\\implies$ beat rate would *increase* ($5 \\to 8$, contradicts!).

**Final Answer**: Original $f_X = 445\\text{ Hz}$ (after wax, $f_X' = 442\\text{ Hz}$).

**Common Mistake**: Stopping at $440 \\pm 5$ without applying the direction-of-change test!
`,

  'phy103-t19': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Standing Waves on Strings vs. Open & Closed Pipes (Deep Conceptual Explanation)
Two identical waves moving in **opposite** directions superpose into stationary nodes (always $y = 0$) and antinodes (max oscillation). Distance between adjacent nodes $= \\frac{\\lambda}{2}$; node to next antinode $= \\frac{\\lambda}{4}$.

| System | Boundary Conditions | Allowed Wavelengths | Allowed Frequencies | Harmonics Present |
| :--- | :--- | :---: | :---: | :--- |
| String fixed both ends | N – N | $\\lambda_n = \\frac{2L}{n}$ | $f_n = \\frac{nv}{2L}$ | **All** ($1, 2, 3, \\ldots$) |
| Open–open pipe | A – A | $\\lambda_n = \\frac{2L}{n}$ | $f_n = \\frac{nv}{2L}$ | **All** ($1, 2, 3, \\ldots$) |
| Closed–open pipe | N – A | $\\lambda_n = \\frac{4L}{n}$ | $f_n = \\frac{nv}{4L}$ | **Odd only** ($1, 3, 5, \\ldots$) |

### 2. First-Principles Derivation: Standing Wave Equation
Add $y_1 = A\\sin(kx - \\omega t)$ and $y_2 = A\\sin(kx + \\omega t)$ using $\\sin(a-b) + \\sin(a+b) = 2\\sin a\\cos b$:
$$y(x, t) = \\big(2A\\sin kx\\big)\\cos(\\omega t)$$
Notice $x$ and $t$ **separate completely**! Nodes occur wherever $\\sin kx = 0 \\implies kx = n\\pi \\implies x = \\frac{n\\lambda}{2}$ (no wave travel!). For fixed ends at $x = 0$ and $x = L$: $L = \\frac{n\\lambda_n}{2} \\implies f_n = \\frac{nv}{2L} = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A resonance tube closed at one end resonates strongly with a $512\\text{ Hz}$ fork at first water-drop length $L_1 = 16.0\\text{ cm}$ and next at $L_2 = 50.0\\text{ cm}$. Calculate:
(a) the speed of sound $v$ in air; (b) the **end correction $e$**!

**Step 1 — Write both resonance equations including end correction $e$**:
- 1st resonance: $L_1 + e = \\frac{\\lambda}{4} \\quad (1)$
- 2nd resonance: $L_2 + e = \\frac{3\\lambda}{4} \\quad (2)$

**Step 2 — Subtract $(1)$ from $(2)$ (end correction $e$ cancels!)**:
$$L_2 - L_1 = \\frac{\\lambda}{2} \\implies 50.0 - 16.0 = 34.0\\text{ cm} = \\frac{\\lambda}{2} \\implies \\lambda = 68.0\\text{ cm} = 0.680\\text{ m}$$

**Step 3 — Compute speed of sound $v = f\\lambda$**:
$$v = 512 \\times 0.680 = 348.2\\text{ m s}^{-1}$$

**Step 4 — Recover end correction $e$ from $(1)$**:
$$e = \\frac{\\lambda}{4} - L_1 = \\frac{68.0}{4} - 16.0 = 17.0 - 16.0 = 1.0\\text{ cm}$$

**Common Mistake**: Using $v = 4fL_1 = 4(512)(0.16) = 327.7\\text{ m s}^{-1}$, ignoring the end correction $e$!
`,

  'phy103-t20': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Foolproof Sign Rule for the Doppler Effect (Deep Conceptual Explanation)
The observed frequency is:
$$f' = f_0\\left(\\frac{v \\pm v_O}{v \\mp v_S}\\right)$$
**Forget memorizing $\\pm$!** Use pure physical intuition:
- **Numerator** (observer speed $v_O$): Moving **toward** source catches crests *faster* $\\implies$ higher $f'$ $\\implies$ use **$+$**. Moving away $\\implies$ **$-$**.
- **Denominator** (source speed $v_S$): Moving **toward** observer squashes wavelength $\\implies$ higher $f'$ $\\implies$ **smaller denominator** $\\implies$ use **$-$**. Moving away $\\implies$ **$+$**.

### 2. First-Principles Derivation (Moving Source)
In one period $T_0 = 1/f_0$, the wave advances $vT_0$ while the source moves forward $v_S T_0$ toward the observer. Thus compressed wavelength is:
$$\\lambda' = (v - v_S)T_0 = \\frac{v - v_S}{f_0}$$
A stationary observer measures frequency:
$$f' = \\frac{v}{\\lambda'} = f_0\\left(\\frac{v}{v - v_S}\\right)$$
If the observer also moves toward the source at $v_O$, relative wave speed becomes $(v + v_O)$, giving:
$$f' = f_0\\left(\\frac{v + v_O}{v - v_S}\\right)$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: An ambulance siren emits $f_0 = 700\\text{ Hz}$ while driving at $v_S = 30\\text{ m s}^{-1}$ toward a cyclist moving at $v_O = 10\\text{ m s}^{-1}$ toward the ambulance ($v = 340\\text{ m s}^{-1}$). Find the frequency heard (a) while approaching, and (b) after passing each other.

#### Part (a) — Approaching (both raise pitch!)
- Observer toward source $\\implies$ numerator **$v + v_O = 340 + 10 = 350$**.
- Source toward observer $\\implies$ denominator **$v - v_S = 340 - 30 = 310$**.
$$f'_{\\text{app}} = 700\\left(\\frac{350}{310}\\right) = 700(1.1290) = 790.3\\text{ Hz}$$

#### Part (b) — Receding (both lower pitch!)
- Observer away $\\implies$ numerator **$340 - 10 = 330$**.
- Source away $\\implies$ denominator **$340 + 30 = 370$**.
$$f'_{\\text{rec}} = 700\\left(\\frac{330}{370}\\right) = 700(0.8919) = 624.3\\text{ Hz}$$

**Common Mistake**: Putting $+$ in the denominator for an approaching source (which lowers pitch instead of raising it!).
`,
};
