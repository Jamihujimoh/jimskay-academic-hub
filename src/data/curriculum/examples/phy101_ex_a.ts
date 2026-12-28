export const PHY101_EXAMPLES_A: Record<string, string> = {
  'phy101-t01': `

## Step-by-Step Worked Examples Bank: Introduction to Physics

### Example 1 — Error Propagation in Cylinder Density
**Problem:** A solid cylinder has mass $m = (500.0 \\pm 2.0)\\,\\text{g}$, radius $r = (2.00 \\pm 0.04)\\,\\text{cm}$, and height $h = (10.00 \\pm 0.05)\\,\\text{cm}$. Find the density $\\rho$ and its **absolute uncertainty**.

**Step-by-Step Solution:**
- **Step 1 — Write formula:** $\\rho = \\dfrac{m}{\\pi r^2 h}$.
- **Step 2 — Compute central value:** $\\rho = \\dfrac{500.0}{\\pi(2.00)^2(10.00)} = \\dfrac{500.0}{125.66} = 3.979\\,\\text{g/cm}^3$.
- **Step 3 — Add percentage uncertainties (multiply $r$ by $2$ because of $r^2$!):**
  - $\\%m = \\frac{2.0}{500.0}\\times 100\\% = 0.40\\%$
  - $2\\%r = 2\\left(\\frac{0.04}{2.00}\\times 100\\%\\right) = 4.00\\%$
  - $\\%h = \\frac{0.05}{10.00}\\times 100\\% = 0.50\\%$
  - Total $\\%\\rho = 0.40 + 4.00 + 0.50 = \\mathbf{4.90\\%}$.
- **Step 4 — Convert back to absolute uncertainty:** $\\Delta\\rho = 0.0490 \\times 3.979 = 0.195 \\approx 0.20\\,\\text{g/cm}^3$.
- **Final Answer:** $\\mathbf{\\rho = (3.98 \\pm 0.20)\\,\\text{g/cm}^3}$ *(round value to match the decimal place of $\\Delta\\rho$!)*.

### Example 2 — Difference Uncertainty Trap
**Problem:** Two lengths are $L_1 = (12.4 \\pm 0.2)\\,\\text{cm}$ and $L_2 = (10.2 \\pm 0.3)\\,\\text{cm}$. Find $L_1 - L_2$ and its **percentage uncertainty**.
- **Step 1 — Subtract values:** $12.4 - 10.2 = 2.2\\,\\text{cm}$.
- **Step 2 — **ADD** absolute uncertainties (NEVER subtract!):** $0.2 + 0.3 = 0.5\\,\\text{cm}$.
- **Step 3 — Percentage uncertainty:** $\\frac{0.5}{2.2}\\times 100\\% = \\mathbf{22.7\\%}$ *(note how huge the % error gets when subtracting close values!)*.`,

  'phy101-t02': `

## Step-by-Step Worked Examples Bank: Physical Quantities & Units

### Example 1 — Vernier Caliper Reading With Positive Zero Error
**Problem:** A Vernier caliper reads main scale $3.2\\,\\text{cm}$, Vernier scale line $7$ coincides ($\\text{LC} = 0.01\\,\\text{cm}$), and zero error is $+0.04\\,\\text{cm}$. Find the true length in **mm**.
- **Step 1 — Raw reading:** $3.2 + (7 \\times 0.01) = 3.27\\,\\text{cm}$.
- **Step 2 — Subtract positive zero error:** $3.27 - (+0.04) = 3.23\\,\\text{cm}$.
- **Step 3 — Convert to mm ($\\times 10$):** $\\mathbf{32.3\\,\\text{mm}}$.

### Example 2 — Multi-Unit Density Conversion
**Problem:** Convert a flow rate of $36\\,\\text{km/h}$ to $\\text{m/s}$, and oil density $0.85\\,\\text{g/cm}^3$ to $\\text{kg/m}^3$.
- **Speed:** $36 \\times \\frac{1000\\,\\text{m}}{3600\\,\\text{s}} = \\mathbf{10\\,\\text{m/s}}$.
- **Density:** $0.85 \\times \\frac{10^{-3}\\,\\text{kg}}{(10^{-2}\\,\\text{m})^3} = 0.85 \\times 10^3 = \\mathbf{850\\,\\text{kg/m}^3}$.`,

  'phy101-t03': `

## Step-by-Step Worked Examples Bank: Dimensions & Dimensional Analysis

### Example 1 — Finding Dimensions of van der Waals Constants $a$ and $b$
**Problem:** In $\\left(P + \\dfrac{a}{V^2}\\right)(V - b) = RT$, find the dimensions and SI units of $a$ and $b$.
- **Step 1 — Principle of Homogeneity:** Terms added/subtracted MUST share identical dimensions!
  - $[b] = [V] = \\mathbf{L^3}$ (unit: $\\text{m}^3$).
  - $[a/V^2] = [P] \\implies [a] = [P][V]^2 = (ML^{-1}T^{-2})(L^3)^2 = \\mathbf{ML^5T^{-2}}$ (unit: $\\text{kg}\\cdot\\text{m}^5\\text{s}^{-2}$ or $\\text{Pa}\\cdot\\text{m}^6$).

### Example 2 — Deriving the Speed of Sound in a Stretched String
**Problem:** Speed $v$ on a string depends on tension $T$, length $L$, and mass $m$. Derive $v$ dimensionally.
- **Step 1 — Assume $v = k T^a L^b m^c$:**
  $$LT^{-1} = (MLT^{-2})^a (L)^b (M)^c = M^{a+c} L^{a+b} T^{-2a}$$
- **Step 2 — Equate exponents:**
  - $T$: $-2a = -1 \\implies \\mathbf{a = \\frac{1}{2}}$
  - $M$: $a + c = 0 \\implies \\mathbf{c = -\\frac{1}{2}}$
  - $L$: $a + b = 1 \\implies \\mathbf{b = \\frac{1}{2}}$
- **Step 3 — Assemble formula:** $v = k\\sqrt{\\dfrac{TL}{m}} = k\\sqrt{\\dfrac{T}{m/L}} = \\mathbf{k\\sqrt{\\frac{T}{\\mu}}}$ *(exact $k = 1$!)*.`,

  'phy101-t04': `

## Step-by-Step Worked Examples Bank: Scalars & Vectors

### Example 1 — Distance vs Displacement on a Semicircle
**Problem:** A runner runs halfway around a circular track of radius $R = 70\\,\\text{m}$ in $22\\,\\text{s}$ ($\\pi = \\frac{22}{7}$). Find **(a)** average speed and **(b)** magnitude of average velocity.
- **Step 1 — Distance (arc length):** $d = \\pi R = \\frac{22}{7}(70) = 220\\,\\text{m} \\implies v_{\\text{avg,speed}} = \\frac{220}{22} = \\mathbf{10\\,\\text{m/s}}$.
- **Step 2 — Displacement (straight diameter!):** $|\\vec{s}| = 2R = 140\\,\\text{m} \\implies |\\vec{v}_{\\text{avg}}| = \\frac{140}{22} = \\mathbf{6.36\\,\\text{m/s}}$.

### Example 2 — Checking Vector vs Scalar Quantities
**Problem:** A $2\\,\\text{kg}$ ball rebounds off a wall at $10\\,\\text{m/s}$ after hitting it at $10\\,\\text{m/s}$. Find **(a)** change in speed, **(b)** change in kinetic energy, **(c)** magnitude of change in momentum.
- **(a)** $\\Delta|\\vec{v}| = 10 - 10 = \\mathbf{0}$.
- **(b)** $\\Delta K = \\frac{1}{2}(2)(10^2) - \\frac{1}{2}(2)(10^2) = \\mathbf{0\\,\\text{J}}$ (scalar!).
- **(c)** $|\\Delta\\vec{p}| = |2(-10) - 2(+10)| = \\mathbf{40\\,\\text{kg}\\cdot\\text{m/s}}$ (vector flips direction!).`,

  'phy101-t05': `

## Step-by-Step Worked Examples Bank: Vector Addition & Resolution

### Example 1 — Asymmetric Hanging Sign (2-Tension Equilibrium)
**Problem:** A $120\\,\\text{N}$ traffic light hangs from two cables: left cable makes $37^\\circ$ with ceiling, right cable makes $53^\\circ$ with ceiling ($\\sin 37^\\circ=0.6,\\; \\cos 37^\\circ=0.8$). Find $T_1$ and $T_2$.
- **Step 1 — Horizontal balance ($\\sum F_x = 0$):**
  $$T_1\\cos 37^\\circ = T_2\\cos 53^\\circ \\implies 0.8 T_1 = 0.6 T_2 \\implies T_2 = \\frac{4}{3}T_1$$
- **Step 2 — Vertical balance ($\\sum F_y = 0$):**
  $$T_1\\sin 37^\\circ + T_2\\sin 53^\\circ = 120 \\implies 0.6 T_1 + 0.8\\left(\\frac{4}{3}T_1\\right) = 120$$
  $$\\left(\\frac{3}{5} + \\frac{16}{15}\\right)T_1 = \\frac{25}{15}T_1 = \\frac{5}{3}T_1 = 120 \\implies \\mathbf{T_1 = 72\\,\\text{N}}$$
- **Step 3 — Solve $T_2$:** $T_2 = \\frac{4}{3}(72) = \\mathbf{96\\,\\text{N}}$. *(Pythagorean check: $72^2+96^2 = 120^2$! $\\checkmark$)*`,

  'phy101-t06': `

## Step-by-Step Worked Examples Bank: Motion in One Dimension

### Example 1 — Three-Stage Train Journey ($v$–$t$ Graph Calculation)
**Problem:** A train accelerates uniformly from rest at $2\\,\\text{m/s}^2$ for $10\\,\\text{s}$, cruises at constant speed for $30\\,\\text{s}$, then brakes uniformly to rest in $5\\,\\text{s}$. Find **(a)** max speed, **(b)** braking deceleration, and **(c)** total distance.
- **Step 1 — Stage 1:** $v_{\\max} = 0 + 2(10) = \\mathbf{20\\,\\text{m/s}}$; $s_1 = \\frac{1}{2}(20)(10) = 100\\,\\text{m}$.
- **Step 2 — Stage 2 (cruise):** $s_2 = 20 \\times 30 = 600\\,\\text{m}$.
- **Step 3 — Stage 3 (braking):** $a_3 = \\frac{0 - 20}{5} = \\mathbf{-4\\,\\text{m/s}^2}$; $s_3 = \\frac{1}{2}(20)(5) = 50\\,\\text{m}$.
- **Step 4 — Total distance (trapezoid area!):** $100 + 600 + 50 = \\mathbf{750\\,\\text{m}}$.

### Example 2 — Non-Constant Acceleration Using Calculus
**Problem:** A particle starts from rest at $x = 0$ with $a(t) = 6t - 2\\,\\text{m/s}^2$. Find **(a)** $v(t)$, **(b)** $x(t)$, and **(c)** position when it momentarily stops again ($t>0$).
- **Step 1 — Integrate $a(t)$ to get $v(t)$ ($v(0)=0$):** $v(t) = 3t^2 - 2t\\,\\text{m/s}$.
- **Step 2 — Integrate $v(t)$ to get $x(t)$ ($x(0)=0$):** $x(t) = t^3 - t^2\\,\\text{m}$.
- **Step 3 — Set $v(t) = 0$:** $t(3t - 2) = 0 \\implies t = \\frac{2}{3}\\,\\text{s}$.
- **Step 4 — Plug into $x(t)$:** $x(\\frac{2}{3}) = \\frac{8}{27} - \\frac{4}{9} = \\mathbf{-\\frac{4}{27}\\,\\text{m} \\approx -0.148\\,\\text{m}}$.`,

  'phy101-t07': `

## Step-by-Step Worked Examples Bank: Motion in Two Dimensions

### Example 1 — Aircraft Heading Against Crosswind
**Problem:** A plane flies at airspeed $250\\,\\text{km/h}$ and must travel **due North**. A wind blows **due East** at $70\\,\\text{km/h}$. Find **(a)** heading angle West of North and **(b)** groundspeed.
- **Step 1 — Cancel the East wind component:** $250\\sin\\theta = 70 \\implies \\sin\\theta = 0.28 \\implies \\mathbf{\\theta = 16.3^\\circ}$ West of North.
- **Step 2 — Groundspeed (North component):** $v_g = 250\\cos 16.3^\\circ = \\sqrt{250^2 - 70^2} = \\sqrt{57600} = \\mathbf{240\\,\\text{km/h}}$.`,

  'phy101-t08': `

## Step-by-Step Worked Examples Bank: Projectile Motion

### Example 1 — Clearing a Wall (Trajectory Equation Application)
**Problem:** A ball is kicked at $20\\,\\text{m/s}$ at $45^\\circ$ toward a $6\\,\\text{m}$ high wall located $24\\,\\text{m}$ away ($g = 10\\,\\text{m/s}^2$). Does it clear the wall, and by how much?
- **Step 1 — Compute range $R$:** $R = \\frac{u^2\\sin 90^\\circ}{g} = \\frac{400}{10} = 40\\,\\text{m}$.
- **Step 2 — Plug $x = 24$ into trajectory shortcut $y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$:**
  $$y = 24(1)\\left(1 - \\frac{24}{40}\\right) = 24(0.4) = \\mathbf{9.6\\,\\text{m}}$$
- **Step 3 — Compare to wall height:** $9.6 - 6 = \\mathbf{3.6\\,\\text{m}}$ — **YES, it clears the wall by $3.6\\,\\text{m}$!**

### Example 2 — Horizontal Launch From a Tower
**Problem:** A parcel drops horizontally at $30\\,\\text{m/s}$ from a plane $180\\,\\text{m}$ high ($g = 10\\,\\text{m/s}^2$). Find **(a)** time to land, **(b)** horizontal range, and **(c)** impact velocity magnitude & angle below horizontal.
- **Step 1 — Vertical free fall ($u_y = 0$):** $180 = \\frac{1}{2}(10)t^2 \\implies t^2 = 36 \\implies \\mathbf{t = 6.0\\,\\text{s}}$.
- **Step 2 — Horizontal distance:** $x = 30 \\times 6 = \\mathbf{180\\,\\text{m}}$.
- **Step 3 — Velocity components at impact:** $v_x = 30\\,\\text{m/s}$, $v_y = gt = 60\\,\\text{m/s}$.
  - Speed: $v = \\sqrt{30^2 + 60^2} = \\sqrt{4500} = \\mathbf{67.1\\,\\text{m/s}}$.
  - Angle below horizontal: $\\theta = \\arctan(60/30) = \\mathbf{63.4^\\circ}$.`,

  'phy101-t09': `

## Step-by-Step Worked Examples Bank: Newton's Laws of Motion

### Example 1 — Two-Block Contact Force Problem
**Problem:** Two blocks ($m_1 = 3\\,\\text{kg}$, $m_2 = 5\\,\\text{kg}$) sit touching on a **smooth** floor. A horizontal force $F = 24\\,\\text{N}$ pushes $m_1$ to the right. Find **(a)** acceleration and **(b)** contact force between the blocks.
- **Step 1 — System acceleration:** $a = \\frac{F}{m_1 + m_2} = \\frac{24}{3 + 5} = \\mathbf{3.0\\,\\text{m/s}^2}$.
- **Step 2 — Isolate $m_2$ (only the contact force $N_{12}$ pushes $m_2$!):**
  $$N_{12} = m_2 a = 5(3.0) = \\mathbf{15\\,\\text{N}}$$
  *(Check on $m_1$: $24 - 15 = 9 = 3(3.0)$. $\\checkmark$)*

### Example 2 — Elevator Apparent Weight
**Problem:** A $70\\,\\text{kg}$ student stands on a scale inside an elevator ($g = 10\\,\\text{m/s}^2$). Find the scale reading when **(a)** accelerating up at $2\\,\\text{m/s}^2$, **(b)** moving up at constant speed, **(c)** accelerating down at $3\\,\\text{m/s}^2$.
- **(a)** $N = 70(10 + 2) = \\mathbf{840\\,\\text{N}}$.
- **(b)** $N = 70(10) = \\mathbf{700\\,\\text{N}}$.
- **(c)** $N = 70(10 - 3) = \\mathbf{490\\,\\text{N}}$.`,

  'phy101-t10': `

## Step-by-Step Worked Examples Bank: Forces & Equilibrium

### Example 1 — Simply Supported Uniform Beam With Point Load
**Problem:** A uniform $6.0\\,\\text{m}$ plank of weight $200\\,\\text{N}$ rests horizontally on supports $A$ (at $0\\,\\text{m}$) and $B$ (at $6\\,\\text{m}$). A $400\\,\\text{N}$ crate sits $2.0\\,\\text{m}$ from $A$. Find reactions $R_A$ and $R_B$.
- **Step 1 — Moments about $A$ (eliminates $R_A$!):**
  $$R_B(6.0) = 400(2.0) + 200(3.0) = 800 + 600 = 1400 \\implies \\mathbf{R_B = 233.3\\,\\text{N}}$$
- **Step 2 — Vertical force balance:**
  $$R_A + R_B = 400 + 200 = 600 \\implies \\mathbf{R_A = 366.7\\,\\text{N}}$$
  *(Sanity check: crate is closer to $A$, so $R_A > R_B$! $\\checkmark$)*`,

  'phy101-t11': `

## Step-by-Step Worked Examples Bank: Friction

### Example 1 — Pushing a Crate Up a Rough Inclined Plane
**Problem:** A $10\\,\\text{kg}$ crate is pushed at **constant speed** up a rough $37^\\circ$ ramp ($\\mu_k = 0.25,\\; \\sin 37^\\circ=0.6,\\; \\cos 37^\\circ=0.8,\\; g=10\\,\\text{m/s}^2$) by a force $F$ parallel to the ramp. Find $F$.
- **Step 1 — Normal force:** $N = mg\\cos 37^\\circ = 10(10)(0.8) = 80\\,\\text{N}$.
- **Step 2 — Kinetic friction (points DOWN the ramp, opposing upward motion!):**
  $$f_k = \\mu_k N = 0.25(80) = 20\\,\\text{N}$$
- **Step 3 — Gravity component down ramp:** $mg\\sin 37^\\circ = 100(0.6) = 60\\,\\text{N}$.
- **Step 4 — Constant speed ($a=0$):** $F = 60 + 20 = \\mathbf{80\\,\\text{N}}$.

### Example 2 — Stopping Distance of a Skidding Car
**Problem:** A car travelling at $20\\,\\text{m/s}$ locks its brakes on dry asphalt ($\\mu_k = 0.8,\\; g=10\\,\\text{m/s}^2$). Find stopping distance.
- **Step 1 — Deceleration:** $a = -\\mu_k g = -8\\,\\text{m/s}^2$ *(mass cancels!)*.
- **Step 2 — Use $v^2 = u^2 + 2as$:** $0 = 400 + 2(-8)s \\implies \\mathbf{s = 25\\,\\text{m}}$.`,
};
