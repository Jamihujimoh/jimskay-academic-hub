export const PHY101_DERIVATIONS_A: Record<string, string> = {
  'phy101-t01': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Physics Treats Measurements as Intervals, Not Exact Numbers (Deep Conceptual Explanation)
Every physical measurement has finite **uncertainty** due to instrument resolution (least count) and observer limits. Writing $L = 2.45 \\pm 0.01\\text{ cm}$ asserts that the true value lies within $[2.44, 2.46]\\text{ cm}$.
- **Precision** = repeatability (small random scatter).
- **Accuracy** = closeness to the true value (small systematic bias, e.g. zero error).
A ruler with a snapped tip can be very precise yet completely inaccurate!

### 2. First-Principles Derivation: Error Propagation Rules
1. **Sum / Difference** ($Q = A \\pm B$): Using worst-case bounds $A \\in [A - \\Delta A, A + \\Delta A]$ and $B \\in [B - \\Delta B, B + \\Delta B]$, the largest deviation in $Q$ occurs when errors reinforce:
   $$\\Delta Q = \\Delta A + \\Delta B$$
   (Notice errors **add** even for subtraction $A - B$!)
2. **Product / Quotient / Power** ($Q = k A^p B^q$): Take the natural log first:
   $$\\ln Q = \\ln k + p\\ln A + q\\ln B$$
   Differentiate (using $d(\\ln x) = dx/x$):
   $$\\frac{dQ}{Q} = p\\frac{dA}{A} + q\\frac{dB}{B}$$
   For maximum fractional (worst-case) error, take absolute values of the powers:
   $$\\frac{\\Delta Q}{Q} = |p|\\frac{\\Delta A}{A} + |q|\\frac{\\Delta B}{B}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: In an OAU PHY 101 pendulum lab, $T = 2.00 \\pm 0.02\\text{ s}$ and $l = 1.000 \\pm 0.005\\text{ m}$. Using $g = \\frac{4\\pi^2 l}{T^2}$, calculate $g$ and its **absolute uncertainty** $\\Delta g$.

**Step 1 — Compute the central value of $g$**:
$$g = \\frac{4\\pi^2(1.000)}{(2.00)^2} = \\frac{4(9.8696)(1.000)}{4.00} = 9.87\\text{ m s}^{-2}$$

**Step 2 — Apply the fractional error propagation formula**:
Because $l$ has power $+1$ and $T$ has power $-2$:
$$\\frac{\\Delta g}{g} = 1\\cdot\\frac{\\Delta l}{l} + 2\\cdot\\frac{\\Delta T}{T}$$
(Notice $4\\pi^2$ is an exact mathematical constant with zero uncertainty!)

**Step 3 — Substitute values carefully**:
- $\\frac{\\Delta l}{l} = \\frac{0.005}{1.000} = 0.005$ ($0.5\\%$)
- $2\\cdot\\frac{\\Delta T}{T} = 2\\cdot\\frac{0.02}{2.00} = 2(0.01) = 0.020$ ($2.0\\%$)
$$\\frac{\\Delta g}{g} = 0.005 + 0.020 = 0.025 \\quad (2.5\\%)$$

**Step 4 — Convert fractional error to absolute error**:
$$\\Delta g = 0.025 \\times 9.87 = 0.2468 \\approx 0.25\\text{ m s}^{-2}$$
Final answer: **$g = 9.87 \\pm 0.25\\text{ m s}^{-2}$** (or $9.9 \\pm 0.2\\text{ m s}^{-2}$ to 1 d.p. matching uncertainty sig. figs.).

**Common Mistake**: Subtracting $2\\frac{\\Delta T}{T}$ because $T^2$ is in the denominator — uncertainties **never cancel** in worst-case propagation!
`,

  'phy101-t02': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why SI Base Units Form a Complete Basis (Deep Conceptual Explanation)
All physical quantities in mechanics, electromagnetism, and thermodynamics derive from **7 independent SI base units**: metre ($\\text{m}$), kilogram ($\\text{kg}$), second ($\\text{s}$), ampere ($\\text{A}$), kelvin ($\\text{K}$), mole ($\\text{mol}$), and candela ($\\text{cd}$). Always convert **before** substituting into any formula (e.g. $\\text{cm} \\to \\text{m}$, $\\text{g} \\to \\text{kg}$, $\\text{km h}^{-1} \\to \\text{m s}^{-1}$).

### 2. First-Principles Derivation: Common Unit Conversion Factors
1. **Speed ($\\text{km h}^{-1} \\to \\text{m s}^{-1}$)**:
   $$1\\text{ km h}^{-1} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{5}{18}\\text{ m s}^{-1}$$
   Reverse: multiply $\\text{m s}^{-1}$ by $\\frac{18}{5} = 3.6$.
2. **Density ($\\text{g cm}^{-3} \\to \\text{kg m}^{-3}$)**:
   $$1\\text{ g cm}^{-3} = \\frac{10^{-3}\\text{ kg}}{(10^{-2}\\text{ m})^3} = \\frac{10^{-3}\\text{ kg}}{10^{-6}\\text{ m}^3} = 10^{3}\\text{ kg m}^{-3} = 1000\\text{ kg m}^{-3}$$
3. **Energy ($1\\text{ eV} \\to \\text{J}$)**: Work moving charge $e = 1.602 \\times 10^{-19}\\text{ C}$ through $\\Delta V = 1\\text{ V}$: $W = qV = 1.602 \\times 10^{-19}\\text{ J}$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Express the universal gravitational constant $G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}$ in:
(a) SI **base units** only;
(b) CGS units ($\\text{dyn cm}^2\\text{ g}^{-2}$, given $1\\text{ N} = 10^5\\text{ dyn}$).

#### Part (a)
From $F = ma$, $1\\text{ N} = 1\\text{ kg m s}^{-2}$. Substitute directly:
$$1\\text{ N m}^2\\text{ kg}^{-2} = (\\text{kg m s}^{-2})(\\text{m}^2)(\\text{kg}^{-2}) = \\text{kg}^{1-2}\\text{ m}^{1+2}\\text{ s}^{-2} = \\text{m}^3\\text{ kg}^{-1}\\text{ s}^{-2}$$
So $G = 6.67 \\times 10^{-11}\\text{ m}^3\\text{ kg}^{-1}\\text{ s}^{-2}$.

#### Part (b)
Replace each SI unit by its CGS equivalent ($1\\text{ N} = 10^5\\text{ dyn}$, $1\\text{ m} = 10^2\\text{ cm}$, $1\\text{ kg} = 10^3\\text{ g}$):
$$G = 6.67 \\times 10^{-11} \\times \\frac{(10^5\\text{ dyn})(10^2\\text{ cm})^2}{(10^3\\text{ g})^2}$$
Combine powers of $10$:
$$= 6.67 \\times 10^{-11} \\times \\frac{10^5 \\times 10^4}{10^6} = 6.67 \\times 10^{-11 + 5 + 4 - 6} = 6.67 \\times 10^{-8}\\text{ dyn cm}^2\\text{ g}^{-2}$$

**Common Mistake**: Forgetting to square $10^2$ when converting $\\text{m}^2$ to $\\text{cm}^2$ ($1\\text{ m}^2 = 10^4\\text{ cm}^2$, **not** $10^2\\text{ cm}^2$!).
`,

  'phy101-t03': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Dimensional Homogeneity Is a Powerful Sanity Check (Deep Conceptual Explanation)
You can only add, subtract, or equate physical quantities with the **exact same dimensions** $[M^a L^b T^c]$. Dimensionless numbers ($2, \\pi, \\frac{1}{2}$) and arguments of transcendental functions ($\\sin\\theta$, $e^x$, $\\ln x$) must be completely dimensionless $[M^0 L^0 T^0]$.

**Critical limitation**: Dimensional analysis **cannot** determine dimensionless constants ($\\frac{1}{2}$, $2\\pi$), cannot distinguish quantities with identical dimensions (e.g. work vs. torque, both $[ML^2T^{-2}]$), and fails if a formula contains sums of different terms.

### 2. First-Principles Derivation: Period of a Simple Pendulum $T = k\\sqrt{l/g}$
Assume $T$ depends only on mass $m$, length $l$, and gravitational acceleration $g$:
$$T = k\\,m^a l^b g^c$$
Write dimensions of both sides:
$$[T^1] = [M]^a [L]^b [LT^{-2}]^c = M^a L^{b+c} T^{-2c}$$
Equate exponents of $M$, $L$, and $T$:
- $M$: $a = 0$ (period is **independent of bob mass**!)
- $T$: $1 = -2c \\implies c = -\\frac{1}{2}$
- $L$: $0 = b + c \\implies b = -c = +\\frac{1}{2}$
Substitute back:
$$T = k\\,m^0 l^{1/2} g^{-1/2} = k\\sqrt{\\frac{l}{g}}$$
(Experiment/calculus supplies the dimensionless constant $k = 2\\pi$.)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: The speed $v$ of a transverse wave on a stretched string depends on tension $F$, string length $l$, and total mass $m$. Use dimensional analysis to derive the formula for $v$.

**Step 1 — Write the trial power law**:
$$v = k\\,F^a l^b m^c$$

**Step 2 — Convert every quantity to $[M, L, T]$**:
- $[v] = L^1 T^{-1}$
- $[F] = [ma] = M^1 L^1 T^{-2}$
- $[l] = L^1$
- $[m] = M^1$

**Step 3 — Equate dimensions**:
$$M^0 L^1 T^{-1} = (M^1 L^1 T^{-2})^a (L^1)^b (M^1)^c = M^{a+c} L^{a+b} T^{-2a}$$

**Step 4 — Solve the linear system exponent by exponent**:
- $T$: $-1 = -2a \\implies a = \\frac{1}{2}$
- $L$: $1 = a + b \\implies b = 1 - \\frac{1}{2} = \\frac{1}{2}$
- $M$: $0 = a + c \\implies c = -\\frac{1}{2}$

**Step 5 — Reconstruct the equation**:
$$v = k\\,F^{1/2} l^{1/2} m^{-1/2} = k\\sqrt{\\frac{F}{m/l}} = k\\sqrt{\\frac{F}{\\mu}}$$
where $\\mu = m/l$ is the linear mass density ($\\text{kg m}^{-1}$). (Exact wave-equation derivation gives $k = 1$.)

**Sanity check**: Check units of $\\sqrt{F/\\mu}$: $\\sqrt{\\frac{\\text{kg m s}^{-2}}{\\text{kg m}^{-1}}} = \\sqrt{\\text{m}^2\\text{ s}^{-2}} = \\text{m s}^{-1}$ ✓

**Common Mistake**: Setting $T = -2a$ wrong by dropping the minus sign on $T^{-1}$, yielding $a = -1/2$ (which gives wave speed decreasing when string tension increases — physically impossible!).
`,

  'phy101-t04': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Dot Product and Cross Product Measure Different Geometry (Deep Conceptual Explanation)
- **Dot (scalar) product** $\\mathbf{A} \\cdot \\mathbf{B} = AB\\cos\\theta$: measures how much two vectors point **along** each other (gives a scalar; zero when perpendicular; max when parallel).
- **Cross (vector) product** $\\mathbf{A} \\times \\mathbf{B} = (AB\\sin\\theta)\\,\\hat{\\mathbf{n}}$: measures how **perpendicular** two vectors are (gives a vector perpendicular to both via the right-hand rule; zero when parallel; magnitude equals the **parallelogram area** spanned by $\\mathbf{A}$ and $\\mathbf{B}$).
Crucial sign law: $\\mathbf{A} \\times \\mathbf{B} = -(\\mathbf{B} \\times \\mathbf{A})$ (anti-commutative!).

### 2. First-Principles Derivation: Cross Product Determinant Formula
From the right-handed triad $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$, $\\mathbf{j} \\times \\mathbf{k} = \\mathbf{i}$, $\\mathbf{k} \\times \\mathbf{i} = \\mathbf{j}$ (and $\\mathbf{i}\\times\\mathbf{i} = \\mathbf{j}\\times\\mathbf{j} = \\mathbf{k}\\times\\mathbf{k} = \\mathbf{0}$), expand $(A_x\\mathbf{i} + A_y\\mathbf{j} + A_z\\mathbf{k}) \\times (B_x\\mathbf{i} + B_y\\mathbf{j} + B_z\\mathbf{k})$ term by term:
- $\\mathbf{i}$-component: $A_y B_z(\\mathbf{j}\\times\\mathbf{k}) + A_z B_y(\\mathbf{k}\\times\\mathbf{j}) = (A_y B_z - A_z B_y)\\mathbf{i}$
- $\\mathbf{j}$-component: $A_z B_x(\\mathbf{k}\\times\\mathbf{i}) + A_x B_z(\\mathbf{i}\\times\\mathbf{k}) = -(A_x B_z - A_z B_x)\\mathbf{j}$
- $\\mathbf{k}$-component: $A_x B_y(\\mathbf{i}\\times\\mathbf{j}) + A_y B_x(\\mathbf{j}\\times\\mathbf{i}) = (A_x B_y - A_y B_x)\\mathbf{k}$
This matches the $3\\times 3$ determinant $\\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix}$ exactly!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A force $\\mathbf{F} = (4\\mathbf{i} - 2\\mathbf{j} + 5\\mathbf{k})\\text{ N}$ acts at position vector $\\mathbf{r} = (2\\mathbf{i} + 3\\mathbf{j} - \\mathbf{k})\\text{ m}$ relative to a pivot $O$. Find the torque vector $\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}$ and its magnitude.

**Step 1 — Write the determinant with $\\mathbf{r}$ in row 2 and $\\mathbf{F}$ in row 3 (order matters!)**:
$$\\boldsymbol{\\tau} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 2 & 3 & -1 \\\\ 4 & -2 & 5 \\end{vmatrix}$$

**Step 2 — Expand along row 1 (checkerboard signs $+, -, +$)**:
- $\\mathbf{i}$: $+\\big[(3)(5) - (-1)(-2)\\big] = +(15 - 2) = +13$
- $\\mathbf{j}$: $-\\big[(2)(5) - (-1)(4)\\big] = -(10 - (-4)) = -(10 + 4) = -14$
- $\\mathbf{k}$: $+\\big[(2)(-2) - (3)(4)\\big] = +(-4 - 12) = -16$

Result: **$\\boldsymbol{\\tau} = (13\\mathbf{i} - 14\\mathbf{j} - 16\\mathbf{k})\\text{ N m}$**.

**Step 3 — Magnitude**:
$$|\\boldsymbol{\\tau}| = \\sqrt{13^2 + (-14)^2 + (-16)^2} = \\sqrt{169 + 196 + 256} = \\sqrt{621} \\approx 24.9\\text{ N m}$$

**Sanity check (torque must be perpendicular to both $\\mathbf{r}$ and $\\mathbf{F}$)**:
- $\\boldsymbol{\\tau} \\cdot \\mathbf{r} = 13(2) + (-14)(3) + (-16)(-1) = 26 - 42 + 16 = 0$ ✓
- $\\boldsymbol{\\tau} \\cdot \\mathbf{F} = 13(4) + (-14)(-2) + (-16)(5) = 52 + 28 - 80 = 0$ ✓

**Common Mistake**: Computing $\\mathbf{F} \\times \\mathbf{r}$ instead of $\\mathbf{r} \\times \\mathbf{F}$, which flips every single sign of the torque vector!
`,

  'phy101-t05': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Component Resolution Method (Deep Conceptual Explanation)
When 3 or more forces act at different angles in a plane, convert every force into its orthogonal $x$ (East) and $y$ (North) components, sum separately to get $R_x$ and $R_y$, then recombine with Pythagoras and $\\arctan$.
- For a force $F$ at angle $\\theta$ measured **from the horizontal**: $F_x = F\\cos\\theta$, $F_y = F\\sin\\theta$.
- **Memory rule**: **Cos** is **C**lose (adjacent to the given angle); **Sin** is opposite to the given angle! If an angle is given from the *vertical*, $\\cos$ goes on $y$ and $\\sin$ goes on $x$!

### 2. First-Principles Derivation: Lami's Theorem (Three Coplanar Equilibrium Forces)
If three coplanar concurrent forces $\\mathbf{F}_1 + \\mathbf{F}_2 + \\mathbf{F}_3 = \\mathbf{0}$ act in equilibrium, place them head-to-tail to form a closed triangle. The exterior angles between tails equal $\\alpha, \\beta, \\gamma$ (angles opposite $F_1, F_2, F_3$ respectively), so the interior triangle angles are $\\pi - \\alpha, \\pi - \\beta, \\pi - \\gamma$. Apply the Sine Rule using $\\sin(\\pi - \\theta) = \\sin\\theta$:
$$\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Three forces act on a particle at the origin:
- $F_1 = 20\\text{ N}$ due East ($0^\\circ$);
- $F_2 = 30\\text{ N}$ at $60^\\circ$ North of East ($60^\\circ$);
- $F_3 = 25\\text{ N}$ at $30^\\circ$ West of North ($120^\\circ$ from $+x$-axis).
Find the magnitude and direction of the resultant force $\\mathbf{R}$ and the **equilibrant** $\\mathbf{E}$.

**Step 1 — Resolve every force into $x$ and $y$ components**:
| Force | $F_x = F\\cos\\theta$ (N) | $F_y = F\\sin\\theta$ (N) |
| :--- | :---: | :---: |
| $F_1 = 20$ at $0^\\circ$ | $20\\cos 0^\\circ = +20.00$ | $20\\sin 0^\\circ = 0.00$ |
| $F_2 = 30$ at $60^\\circ$ | $30\\cos 60^\\circ = +15.00$ | $30\\sin 60^\\circ = +25.98$ |
| $F_3 = 25$ at $120^\\circ$ | $25\\cos 120^\\circ = -12.50$ | $25\\sin 120^\\circ = +21.65$ |

**Step 2 — Sum components**:
$$R_x = 20.00 + 15.00 - 12.50 = +22.50\\text{ N}$$
$$R_y = 0.00 + 25.98 + 21.65 = +47.63\\text{ N}$$

**Step 3 — Recombine magnitude and direction**:
$$R = \\sqrt{22.50^2 + 47.63^2} = \\sqrt{506.25 + 2268.62} = \\sqrt{2774.87} = 52.68\\text{ N}$$
Since both $R_x > 0$ and $R_y > 0$, $\\mathbf{R}$ lies in **Quadrant I**:
$$\\theta_R = \\arctan\\!\\left(\\frac{47.63}{22.50}\\right) = \\arctan(2.117) = 64.7^\\circ\\text{ North of East}$$

**Step 4 — Equilibrant** $\\mathbf{E} = -\\mathbf{R}$:
$E = 52.7\\text{ N}$ at $64.7^\\circ + 180^\\circ = 244.7^\\circ$ (i.e. $64.7^\\circ$ South of West).

**Common Mistake**: Using $30^\\circ$ instead of $120^\\circ$ for $F_3$ ("$30^\\circ$ West of North" is $90^\\circ + 30^\\circ = 120^\\circ$ from East, giving a **negative** $x$-component!).
`,

  'phy101-t06': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why the Four SUVAT Equations Require Constant Acceleration (Deep Conceptual Explanation)
The kinematic equations only hold when acceleration $a$ is **strictly constant**! Always pick a positive sign convention (e.g. **upward = $+$, downward = $-$, so $a = -g = -9.8\\text{ m s}^{-2}$**) and stick to it consistently. Remember: displacement $s$ is *change in position* ($x - x_0$), not total distance travelled.

### 2. First-Principles Derivation of All Four Kinematic Equations (from Calculus)
Given $a = \\frac{dv}{dt} = \\text{constant}$, initial velocity $v(0) = u$, initial position $x(0) = 0$:
1. **Integrate $a$ with respect to $t$**:
   $$\\int_u^v dv = \\int_0^t a\\,dt \\implies v - u = at \\implies \\mathbf{v = u + at}$$
2. **Integrate $v = \\frac{ds}{dt} = u + at$**:
   $$\\int_0^s ds = \\int_0^t (u + at)\\,dt \\implies \\mathbf{s = ut + \\frac{1}{2}at^2}$$
3. **Average velocity form**: Substitute $at = v - u$ into equation (2):
   $$s = ut + \\frac{1}{2}(v - u)t = \\mathbf{\\frac{1}{2}(u + v)t}$$
4. **Time-independent equation**: From (1), $t = \\frac{v - u}{a}$. Substitute into (3):
   $$s = \\frac{1}{2}(v + u)\\left(\\frac{v - u}{a}\\right) = \\frac{v^2 - u^2}{2a} \\implies \\mathbf{v^2 = u^2 + 2as}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A ball is thrown vertically **upward** from the roof of a $45\\text{ m}$ tall building at $u = 20\\text{ m s}^{-1}$ ($g = 10\\text{ m s}^{-2}$). Find:
(a) maximum height above the **ground**;
(b) total time until it strikes the ground;
(c) velocity just before hitting the ground.

**Sign convention**: Origin at roof level ($s = 0$), **UP = $+$**, so $u = +20\\text{ m s}^{-1}$, $a = -10\\text{ m s}^{-2}$, ground is at $s = -45\\text{ m}$.

#### Part (a) — Max height (at peak, $v = 0$)
$$v^2 = u^2 + 2as \\implies 0 = 20^2 + 2(-10)s_{\\max} \\implies 20s_{\\max} = 400 \\implies s_{\\max} = +20\\text{ m}$$
Above the **ground**: $H = 45 + 20 = 65\\text{ m}$.

#### Part (b) — Time to hit ground ($s = -45\\text{ m}$)
$$s = ut + \\frac{1}{2}at^2 \\implies -45 = 20t - 5t^2$$
Rearrange: $5t^2 - 20t - 45 = 0$. Divide by $5$:
$$t^2 - 4t - 9 = 0$$
Quadratic formula:
$$t = \\frac{4 \\pm \\sqrt{(-4)^2 - 4(1)(-9)}}{2} = \\frac{4 \\pm \\sqrt{16 + 36}}{2} = \\frac{4 \\pm \\sqrt{52}}{2} = 2 \\pm \\sqrt{13}$$
Reject negative time $2 - 3.606 < 0$:
$$t = 2 + 3.606 = 5.61\\text{ s}$$

#### Part (c) — Impact velocity
$$v = u + at = 20 + (-10)(5.606) = -36.1\\text{ m s}^{-1} \\quad (36.1\\text{ m s}^{-1}\\text{ downward})$$
**Sanity check via $v^2 = u^2 + 2as$**: $v^2 = 20^2 + 2(-10)(-45) = 400 + 900 = 1300 \\implies v = -\\sqrt{1300} = -36.1\\text{ m s}^{-1}$ ✓

**Common Mistake**: Using $s = +45\\text{ m}$ instead of $s = -45\\text{ m}$ for the ground below the launch point!
`,

  'phy101-t07': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Relative Velocity Uses Vector Subtraction (Deep Conceptual Explanation)
In 2D motion, the $x$ and $y$ motions are **completely independent** except for sharing the same clock time $t$.
For relative motion: $\\mathbf{v}_{A/B}$ means "velocity of $A$ as observed by $B$":
$$\\mathbf{v}_{A/B} = \\mathbf{v}_A - \\mathbf{v}_B$$
Notice the helpful chain rule (matching matrix indices!):
$$\\mathbf{v}_{A/C} = \\mathbf{v}_{A/B} + \\mathbf{v}_{B/C}$$
(e.g. boat relative to ground = boat relative to river + river relative to ground).

### 2. First-Principles Derivation: River-Crossing Time vs. Drift
Let river width be $W$, river flow speed $v_r$ (along $+x$), and boat speed in still water $v_b$ steered at angle $\\theta$ upstream of the perpendicular ($+y$):
- Across-river component: $v_y = v_b\\cos\\theta \\implies$ crossing time $t = \\frac{W}{v_b\\cos\\theta}$ (minimised when $\\theta = 0^\\circ$, i.e. aim **straight across**!).
- Along-river component: $v_x = v_r - v_b\\sin\\theta \\implies$ zero drift occurs iff $v_b\\sin\\theta = v_r \\implies \\sin\\theta = \\frac{v_r}{v_b}$ (possible **only if** $v_b > v_r$).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A river $120\\text{ m}$ wide flows East at $3\\text{ m s}^{-1}$. A boat whose still-water speed is $5\\text{ m s}^{-1}$ crosses to reach a point **directly opposite** on the North bank.
(a) In what direction must the boat be steered?
(b) How long does the crossing take?
(c) Compare with the **minimum crossing time**.

**Step 1 — Zero-drift condition** ($v_x = 0$):
Let $\\theta$ be the angle **West of North** (upstream).
$$v_b\\sin\\theta = v_r \\implies 5\\sin\\theta = 3 \\implies \\sin\\theta = 0.6 \\implies \\theta = 36.87^\\circ\\text{ West of North}$$

**Step 2 — Resultant northward speed**:
By Pythagoras (3–4–5 right triangle!):
$$v_y = \\sqrt{v_b^2 - v_r^2} = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = 4\\text{ m s}^{-1}$$

**Step 3 — Crossing time (directly opposite)**:
$$t = \\frac{W}{v_y} = \\frac{120}{4} = 30\\text{ s}$$

**Step 4 — Minimum crossing time** (aim straight North, $\\theta = 0^\\circ$):
$$t_{\\min} = \\frac{W}{v_b} = \\frac{120}{5} = 24\\text{ s}$$
(During those $24\\text{ s}$, it drifts downstream by $x = v_r t_{\\min} = 3 \\times 24 = 72\\text{ m}$.)

**Common Mistake**: Using $v_y = 5\\text{ m s}^{-1}$ for part (b) when the boat aims upstream — only the *northward component* ($4\\text{ m s}^{-1}$) carries the boat across the river!
`,

  'phy101-t08': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Projectiles Follow Parabolas (Deep Conceptual Explanation)
Neglecting air resistance, a projectile has:
- **Horizontal motion**: $a_x = 0 \\implies v_x = u\\cos\\theta = \\text{constant}$, $x = (u\\cos\\theta)t$.
- **Vertical motion**: $a_y = -g \\implies v_y = u\\sin\\theta - gt$, $y = (u\\sin\\theta)t - \\frac{1}{2}gt^2$.
At the peak of flight, $v_y = 0$, **NOT** total velocity $v = 0$! At the peak, $v = u\\cos\\theta$ (purely horizontal).

### 2. First-Principles Derivation of Every Projectile Formula
1. **Time of Flight $T$** (level ground: set $y = 0$):
   $$0 = (u\\sin\\theta)t - \\frac{1}{2}gt^2 = t\\left(u\\sin\\theta - \\frac{1}{2}gt\\right)$$
   Ignoring launch $t = 0$:
   $$T = \\frac{2u\\sin\\theta}{g}$$
2. **Maximum Height $H$** (set $v_y = 0$ in $v_y^2 = u_y^2 - 2gy$):
   $$0 = u^2\\sin^2\\theta - 2gH \\implies H = \\frac{u^2\\sin^2\\theta}{2g}$$
3. **Horizontal Range $R$** (substitute $t = T$ into $x = (u\\cos\\theta)t$):
   $$R = (u\\cos\\theta)\\left(\\frac{2u\\sin\\theta}{g}\\right) = \\frac{u^2(2\\sin\\theta\\cos\\theta)}{g} = \\frac{u^2\\sin 2\\theta}{g}$$
   Maximum range occurs when $\\sin 2\\theta = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$, and complementary angles $\\theta$ and $(90^\\circ - \\theta)$ share the same range because $\\sin(2(90^\\circ - \\theta)) = \\sin(180^\\circ - 2\\theta) = \\sin 2\\theta$!
4. **Trajectory Equation $y(x)$**: Solve $x = (u\\cos\\theta)t$ for $t = \\frac{x}{u\\cos\\theta}$ and substitute into $y$:
   $$y = (u\\sin\\theta)\\frac{x}{u\\cos\\theta} - \\frac{1}{2}g\\left(\\frac{x}{u\\cos\\theta}\\right)^2 = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$$
   (A downward-opening parabola in $x$!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A projectile is launched from the top of a $40\\text{ m}$ cliff at $u = 50\\text{ m s}^{-1}$ at $37^\\circ$ above the horizontal ($\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$, $g = 10\\text{ m s}^{-2}$). Find:
(a) total time to reach the ground below the cliff;
(b) horizontal distance from the base of the cliff;
(c) impact speed.

**Step 1 — Resolve initial velocity**:
- $u_x = 50(0.8) = 40\\text{ m s}^{-1}$
- $u_y = 50(0.6) = +30\\text{ m s}^{-1}$

**Step 2 — Use vertical displacement $y = -40\\text{ m}$ (DO NOT use level-ground $T = \\frac{2u\\sin\\theta}{g}$!)**:
$$-40 = 30t - \\frac{1}{2}(10)t^2 \\implies 5t^2 - 30t - 40 = 0$$
Divide by $5$:
$$t^2 - 6t - 8 = 0 \\implies t = \\frac{6 + \\sqrt{36 + 32}}{2} = \\frac{6 + \\sqrt{68}}{2} = 3 + \\sqrt{17} \\approx 7.12\\text{ s}$$

**Step 3 — Horizontal distance**:
$$x = u_x t = 40 \\times 7.123 = 284.9\\text{ m}$$

**Step 4 — Impact velocity components & speed**:
- $v_x = 40\\text{ m s}^{-1}$ (constant!)
- $v_y = 30 - 10(7.123) = -41.23\\text{ m s}^{-1}$
$$v = \\sqrt{40^2 + (-41.23)^2} = \\sqrt{1600 + 1700} = \\sqrt{3300} = 57.4\\text{ m s}^{-1}$$
**Energy sanity check**: $v^2 = u^2 + 2gh = 50^2 + 2(10)(40) = 2500 + 800 = 3300$ ✓

**Common Mistake**: Applying $R = \\frac{u^2\\sin 2\\theta}{g}$ when launch and landing elevations differ!
`,

  'phy101-t09': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Newton's Laws Connect Force to Acceleration — Never Velocity (Deep Conceptual Explanation)
- **1st Law (Inertia)**: Zero net force ($\\Sigma\\mathbf{F} = \\mathbf{0}$) means **constant velocity** (rest or uniform straight-line motion), NOT just "at rest".
- **2nd Law**: $\\Sigma\\mathbf{F} = \\frac{d\\mathbf{p}}{dt} = m\\mathbf{a}$ (for constant mass $m$). Force causes **acceleration**, so an object can move upward while its net force points downward!
- **3rd Law**: Action–reaction pairs are equal in magnitude, opposite in direction, and **ALWAYS act on TWO DIFFERENT bodies** — so they never cancel each other on a single free-body diagram!

### 2. First-Principles Derivation: Atwood Machine & Lift Apparent Weight
1. **Atwood Machine** (masses $m_1 > m_2$ over ideal pulley):
   - Free-body for $m_1$ (downward $+$): $m_1 g - T = m_1 a \\quad (1)$
   - Free-body for $m_2$ (upward $+$): $T - m_2 g = m_2 a \\quad (2)$
   Add $(1) + (2)$ to eliminate $T$:
   $$(m_1 - m_2)g = (m_1 + m_2)a \\implies a = \\frac{m_1 - m_2}{m_1 + m_2}g$$
   Substitute $a$ back into $(2)$:
   $$T = m_2(g + a) = \\frac{2m_1 m_2}{m_1 + m_2}g$$
2. **Apparent Weight in a Lift**: Normal reaction $N$ from scale minus weight $mg$: $N - mg = ma \\implies N = m(g + a)$ (take $a > 0$ accelerating upward, $a < 0$ downward, $a = -g$ free-fall $\\implies N = 0$ weightlessness).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $6\\text{ kg}$ block on a frictionless table is attached by a light string over a smooth pulley to a hanging $4\\text{ kg}$ block ($g = 10\\text{ m s}^{-2}$). Find the system acceleration $a$ and string tension $T$.

**Step 1 — Draw separate Free-Body Diagrams (FBDs)**:
- Hanging $4\\text{ kg}$ block (downward $+$): $m_2 g - T = m_2 a \\implies 40 - T = 4a \\quad (1)$
- Table $6\\text{ kg}$ block (rightward $+$): $T = m_1 a \\implies T = 6a \\quad (2)$

**Step 2 — Add $(1)$ and $(2)$ to eliminate $T$**:
$$40 = (4 + 6)a = 10a \\implies a = 4.0\\text{ m s}^{-2}$$

**Step 3 — Find tension $T$ from $(2)$**:
$$T = 6(4.0) = 24\\text{ N}$$

**Sanity check**: Check equation (1): $40 - 24 = 16 = 4(4.0)$ ✓. Notice $T = 24\\text{ N} < 40\\text{ N}$ (must be less than weight of hanging block so it accelerates downward!).

**Common Mistake**: Setting $T = m_2 g = 40\\text{ N}$, which is only true in **static equilibrium** ($a = 0$)!
`,

  'phy101-t10': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Both Necessary Conditions for Rigid-Body Equilibrium (Deep Conceptual Explanation)
Zero net force alone ($\\Sigma\\mathbf{F} = \\mathbf{0}$) stops linear acceleration — but a body can still spin! (Think of a **couple**: two equal opposite forces offset by distance $d$.) Complete static equilibrium requires **both**:
1. **Translational**: $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$.
2. **Rotational**: $\\Sigma\\tau = 0$ about **ANY** chosen pivot!
Pro tip: always take moments about the point where an **unknown force** acts so that unknown's moment arm is $0$ and it disappears from the equation immediately.

### 2. First-Principles Proof: Pivot Independence
If $\\Sigma\\mathbf{F} = \\mathbf{0}$ and $\\Sigma\\tau_O = 0$ about origin $O$, shift the pivot to any other point $P$ (position $\\mathbf{r}_P$):
$$\\Sigma\\tau_P = \\sum(\\mathbf{r}_i - \\mathbf{r}_P) \\times \\mathbf{F}_i = \\underbrace{\\sum \\mathbf{r}_i \\times \\mathbf{F}_i}_{=\\,0} - \\mathbf{r}_P \\times \\underbrace{\\sum \\mathbf{F}_i}_{=\\,0} = \\mathbf{0}$$
So you are mathematically free to pick the most convenient pivot!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A uniform beam $AB$ of length $6\\text{ m}$ and weight $200\\text{ N}$ rests horizontally on two supports: $A$ at $0\\text{ m}$ and $C$ at $4\\text{ m}$ from $A$. A $400\\text{ N}$ student stands at $B$ ($6\\text{ m}$). Find the reactions $R_A$ and $R_C$.

**Step 1 — List all vertical forces and positions from $A$**:
- Upward: $R_A$ at $0\\text{ m}$, $R_C$ at $4\\text{ m}$.
- Downward: Beam weight $200\\text{ N}$ at midpoint $3\\text{ m}$, student $400\\text{ N}$ at $6\\text{ m}$.

**Step 2 — Take moments about $A$ (eliminates $R_A$)**:
Counter-clockwise ($+$) = Clockwise ($-$):
$$R_C(4) = 200(3) + 400(6)$$
$$4R_C = 600 + 2400 = 3000 \\implies R_C = \\frac{3000}{4} = 750\\text{ N}$$

**Step 3 — Apply vertical force balance $\\Sigma F_y = 0$**:
$$R_A + R_C = 200 + 400 = 600\\text{ N}$$
$$R_A = 600 - 750 = -150\\text{ N}$$
The **negative sign** tells us support $A$ must **pull downward** (bolt/hold-down strap) with $150\\text{ N}$ — otherwise the beam tips clockwise about $C$!

**Sanity check (moments about $C$)**:
Clockwise: $400(2) = 800\\text{ N m}$. Counter-clockwise: $200(1) + 150(4) = 200 + 600 = 800\\text{ N m}$ ✓

**Common Mistake**: Assuming the beam stays balanced simply because $R_A$ is supposed to be upward — a negative reaction reveals tipping/clamping!
`,

  'phy101-t11': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Static vs. Kinetic Friction (Deep Conceptual Explanation)
- **Static friction** $f_s$ is **self-adjusting**: it equals whatever force is needed to prevent slipping, up to a ceiling $f_{s,\\max} = \\mu_s N$. It is NOT always equal to $\\mu_s N$!
- **Kinetic friction** $f_k = \\mu_k N$ acts once sliding begins, opposes *relative* motion between surfaces, and typically satisfies $\\mu_k < \\mu_s$.
- Remember: $N$ is **NOT always $mg$**! On an incline of angle $\\theta$, $N = mg\\cos\\theta$; with an angled pulling force, $N = mg - F\\sin\\theta$.

### 2. First-Principles Derivation: Angle of Repose ($\\mu_s = \\tan\\theta_c$)
Place a block of mass $m$ on a rough incline gradually raised until slipping is imminent at critical angle $\\theta_c$:
- Perpendicular to slope: $N - mg\\cos\\theta_c = 0 \\implies N = mg\\cos\\theta_c$.
- Parallel to slope (at verge of slipping, $f_s = f_{s,\\max} = \\mu_s N$):
  $$mg\\sin\\theta_c = \\mu_s N = \\mu_s mg\\cos\\theta_c$$
Divide both sides by $mg\\cos\\theta_c$ (mass $m$ and $g$ cancel completely!):
$$\\mu_s = \\frac{\\sin\\theta_c}{\\cos\\theta_c} = \\tan\\theta_c$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A $10\\text{ kg}$ crate rests on a horizontal floor ($\\mu_s = 0.50$, $\\mu_k = 0.40$, $g = 10\\text{ m s}^{-2}$). A force $F = 60\\text{ N}$ pulls at $37^\\circ$ above the horizontal ($\\sin 37^\\circ = 0.6$, $\\cos 37^\\circ = 0.8$).
(a) Does the crate move? (b) If yes, find its acceleration.

**Step 1 — Find the normal reaction $N$ (vertical equilibrium)**:
$$N + F\\sin 37^\\circ = mg \\implies N = 10(10) - 60(0.6) = 100 - 36 = 64\\text{ N}$$

**Step 2 — Check static friction threshold**:
$$f_{s,\\max} = \\mu_s N = 0.50 \\times 64 = 32\\text{ N}$$
Horizontal driving force:
$$F_x = F\\cos 37^\\circ = 60(0.8) = 48\\text{ N}$$
Since $F_x = 48\\text{ N} > f_{s,\\max} = 32\\text{ N}$, the crate **breaks loose and accelerates!**

**Step 3 — Switch to kinetic friction $f_k$ to compute acceleration**:
$$f_k = \\mu_k N = 0.40 \\times 64 = 25.6\\text{ N}$$
$$F_x - f_k = ma \\implies 48 - 25.6 = 10a \\implies 22.4 = 10a \\implies a = 2.24\\text{ m s}^{-2}$$

**Common Mistake**: Using $N = mg = 100\\text{ N}$ (ignoring the upward lift $F\\sin 37^\\circ = 36\\text{ N}$) or computing acceleration with $f_{s,\\max}$ instead of $f_k$!
`,
};
