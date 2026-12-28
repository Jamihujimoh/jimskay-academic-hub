import type { AlignmentEntry } from './part_stem_math';

/**
 * Supplemental textbook sections ensuring every CHM 101, PHY 101, and PHY 103
 * topic note explicitly covers every subtopic, formula, and worked pattern
 * tested in their 5,000-question banks.
 */
export const ALIGNMENT_SCI: Record<string, AlignmentEntry> = {
  // ── CHM 101 ──────────────────────────────────────────────────────────────
  'chm101-t03': {
    markdown: `
## Question-Bank Mastery Addendum: Periodic Position from Electron Configuration
To locate any main-group or $d$-block element directly from its ground-state electron configuration:
- **Period number** = highest principal quantum number $n$ appearing in the configuration (e.g., $\\dots 4s^2 3d^5 \\implies$ Period **4**).
- **Block** = subshell receiving the differentiating (last) electron ($s, p, d, f$).
- **Group number (IUPAC 1–18):**
  - $s$-block: number of $ns$ electrons ($1$ or $2$).
  - $p$-block: $10 + (ns + np)$ electrons (Groups $13$–$18$).
  - $d$-block: $ns + (n-1)d$ electrons (Groups $3$–$12$).`,
  },
  'chm101-t04': {
    markdown: `
## Question-Bank Mastery Addendum: Quantitative Periodic Comparison
- **Effective nuclear charge ($Z_{\\text{eff}}$):** $Z_{\\text{eff}} \\approx Z - S$ (increases across a period as valence electrons shield poorly).
- **Slater trend:** Higher $Z_{\\text{eff}}$ pulls shells inward → **smaller atomic radius**, **higher first ionization energy (IE$_1$)**, and **higher electronegativity**.
- **Classic anomalies to know:** $IE_1(\\text{N}) > IE_1(\\text{O})$ (half-filled $2p^3$ stability) and $IE_1(\\text{Be}) > IE_1(\\text{B})$ (filled $2s^2$ vs single $2p^1$).`,
  },
  'chm101-t07': {
    markdown: `
## Question-Bank Mastery Addendum: Gas-Evolution Stoichiometry
When a balanced reaction produces a gas (e.g., $\\text{CaCO}_3 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$):
1. Compute moles of the limiting reagent ($n_{\\text{LR}}$).
2. Use the stoichiometric ratio to find moles of gas ($n_{\\text{gas}}$).
3. Convert to volume via $V = n_{\\text{gas}} R T / P$ (or molar volume $22.4\\,\\text{L/mol}$ at STP $0^\\circ\\text{C}, 1\\,\\text{atm}$; $24.0\\,\\text{L/mol}$ at RTP $25^\\circ\\text{C}, 1\\,\\text{atm}$).`,
  },
  'chm101-t08': {
    markdown: `
## Question-Bank Mastery Addendum: Phase-Change Heating Curves
Split any heating/cooling calculation across phase boundaries into separate **sloped (sensible heat)** and **flat (latent heat)** segments:
$$q_{\\text{total}} = \\sum m c_i \\Delta T_i + \\sum n \\Delta H_{\\text{phase}}$$
- **Sloped regions:** temperature rises ($q = mc\\Delta T$); phase stays constant.
- **Flat plateaus:** temperature stays **constant** while heat breaks intermolecular forces ($q = mL_f$ at melting, $q = mL_v$ at boiling). Note $L_v \\gg L_f$ because vaporization separates molecules completely.`,
    extraEquations: [
      { label: 'Total Phase-Change Heat', expression: 'q = mc_{\\text{s}}\\Delta T + mL_f + mc_{\\text{l}}\\Delta T + mL_v + mc_{\\text{g}}\\Delta T' },
    ],
  },
  'chm101-t10': {
    markdown: `
## Question-Bank Mastery Addendum: Catalysis & Reaction Energetics
A **catalyst** provides an alternative pathway with a **lower activation energy ($E_a$)**, accelerating **both** the forward and reverse rates equally.
- **Does NOT change:** enthalpy change $\\Delta H = H_{\\text{products}} - H_{\\text{reactants}}$, Gibbs free energy $\\Delta G$, or equilibrium constant $K$.
- **Effect on rate constant:** From Arrhenius $k = Ae^{-E_a/RT}$, lowering $E_a$ exponentially increases $k$.`,
  },
  'chm101-t11': {
    markdown: `
## Question-Bank Mastery Addendum: $K_p$ and $K_c$ Relationship
For a homogeneous gas-phase equilibrium $a\\text{A}(g) + b\\text{B}(g) \\rightleftharpoons c\\text{C}(g) + d\\text{D}(g)$:
$$K_p = K_c (RT)^{\\Delta n_g}$$
where **$\\Delta n_g = (\\text{moles of gaseous products}) - (\\text{moles of gaseous reactants})$** (ignore solids and pure liquids!).
- Use $R = 0.0821\\,\\text{L}\\cdot\\text{atm}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$ and $T$ in **Kelvin**.
- When $\\Delta n_g = 0$, $K_p = K_c$.`,
    extraEquations: [
      { label: 'Kp–Kc Conversion', expression: 'K_p = K_c (RT)^{\\Delta n_g}' },
    ],
  },
  'chm101-t13': {
    markdown: `
## Question-Bank Mastery Addendum: Redox Concept Verification
- **Oxidation** = loss of electrons = **increase** in oxidation number (species is the **reducing agent**).
- **Reduction** = gain of electrons = **decrease** in oxidation number (species is the **oxidizing agent**).
- **Disproportionation:** One element in an intermediate oxidation state is simultaneously oxidized and reduced (e.g., $\\text{Cl}_2 \\to \\text{Cl}^- + \\text{ClO}^-$).`,
  },
  'chm101-t16': {
    markdown: `
## Question-Bank Mastery Addendum: Electrochemical Free Energy ($\\Delta G^\\circ$) & Selective Discharge
### 1. Standard Free Energy & Cell Potential
$$\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}$$
where $n$ = moles of electrons transferred, $F = 96{,}485\\,\\text{C/mol}$ (often rounded to $96{,}500$), and $E^\\circ_{\\text{cell}} > 0 \\implies \\Delta G^\\circ < 0$ (**spontaneous**). Also remember $-RT\\ln K = -nFE^\\circ_{\\text{cell}}$.

### 2. Selective Discharge in Aqueous Electrolysis
At each electrode, when multiple ions compete, discharge depends on:
1. **Position in electrochemical series** (cathode: lower $E^\\circ$ metal or $\\text{H}^+$ discharges; e.g., $\\text{Cu}^{2+}$ beats $\\text{H}^+$, whereas $\\text{H}^+$ beats $\\text{Na}^+$/$\\text{K}^+$).
2. **Concentration effect** (high concentration of $\\text{Cl}^-$ in brine favors $\\text{Cl}_2$ over $\\text{O}_2$ at the anode).
3. **Nature of electrode** (active Cu anode dissolves as $\\text{Cu}^{2+}$ rather than evolving $\\text{O}_2$).`,
    extraEquations: [
      { label: 'Gibbs Free Energy vs EMF', expression: '\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}' },
    ],
  },
  'chm101-t17': {
    markdown: `
## Question-Bank Mastery Addendum: Radiometric Age Determination
First-order radioactive decay follows $N(t) = N_0 e^{-\\lambda t}$ with half-life $t_{1/2} = \\frac{\\ln 2}{\\lambda}$. Solving directly for sample age $t$:
$$t = \\frac{t_{1/2}}{\\ln 2} \\ln\\!\\left(\\frac{N_0}{N(t)}\\right) = \\frac{1}{\\lambda}\\ln\\!\\left(\\frac{A_0}{A}\\right)$$
For quick checks: $1$ half-life leaves $50\\%$, $2$ leave $25\\%$, $3$ leave $12.5\\%$, $n$ leave $(1/2)^n$.`,
    extraEquations: [
      { label: 'Radiometric Age Formula', expression: 't = \\frac{t_{1/2}}{\\ln 2}\\ln\\!\\left(\\frac{N_0}{N}\\right)' },
    ],
  },
  'chm101-t18': {
    markdown: `
## Question-Bank Mastery Addendum: Index of Hydrogen Deficiency (IHD / Degree of Unsaturation)
For molecular formula $\\text{C}_c\\text{H}_h\\text{N}_n\\text{O}_o\\text{X}_x$ (where $\\text{X} = \\text{F, Cl, Br, I}$):
$$\\text{IHD} = \\frac{2c + 2 + n - h - x}{2}$$
- Oxygen ($o$) has **zero effect** on IHD.
- Each **ring** or **$\pi$ bond** adds $+1$ to IHD: double bond $= 1$, triple bond $= 2$, benzene ring $= 4$ ($1$ ring $+ 3\\,\\pi$ bonds).`,
    extraEquations: [
      { label: 'Index of Hydrogen Deficiency', expression: '\\text{IHD} = \\frac{2c + 2 + n - h - x}{2}' },
    ],
  },
  'chm101-t20': {
    markdown: `
## Question-Bank Mastery Addendum: Chromatography Back-Calculation ($R_f$)
Using the retention factor $R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent front}}}$:
- **Back-calculate solute distance:** $d_{\\text{solute}} = R_f \\times d_{\\text{solvent front}}$.
- **Back-calculate solvent front:** $d_{\\text{solvent front}} = \\frac{d_{\\text{solute}}}{R_f}$.
- **Rule:** $0 \\le R_f \\le 1$; always measure from the **origin baseline**, never from the bottom edge of the paper/plate!`,
  },

  // ── PHY 101 ──────────────────────────────────────────────────────────────
  'phy101-t01': {
    markdown: `
## Question-Bank Mastery Addendum: Vernier/Micrometer Least Count & Percentage Discrepancy
- **Vernier caliper least count:** $\\text{LC} = 1\\,\\text{MSD} - 1\\,\\text{VSD} = \\frac{1\\,\\text{MSD}}{N}$ (standard metric: $0.1\\,\\text{mm} = 0.01\\,\\text{cm}$). Total reading $= \\text{MSR} + (\\text{VSR} \\times \\text{LC}) - \\text{zero error}$.
- **Micrometer screw gauge least count:** $\\text{LC} = \\frac{\\text{Pitch}}{\\text{Divisions on circular scale}}$ (standard: $0.5\\,\\text{mm}/50 = 0.01\\,\\text{mm}$).
- **Percentage discrepancy (error vs accepted value):**
$$\\%\\text{ discrepancy} = \\frac{|x_{\\text{exp}} - x_{\\text{true}}|}{x_{\\text{true}}} \\times 100\\%$$`,
    extraEquations: [
      { label: 'Micrometer Least Count', expression: '\\text{LC} = \\frac{\\text{Pitch}}{N_{\\text{thimble}}}' },
      { label: 'Percentage Discrepancy', expression: '\\%\\Delta = \\frac{|x_{\\text{exp}} - x_{\\text{true}}|}{x_{\\text{true}}} \\times 100\\%' },
    ],
  },
  'phy101-t02': {
    markdown: `
## Question-Bank Mastery Addendum: SI Base Unit Decomposition & Atomic Energy Units
- **SI base unit decomposition:** Express any derived unit in $\\text{kg}, \\text{m}, \\text{s}, \\text{A}, \\text{K}, \\text{mol}, \\text{cd}$ (e.g., $\\text{J} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$, $\\text{W} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$, $\\text{Pa} = \\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$, $\\text{V} = \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}$).
- **Atomic energy unit conversion ($\\text{eV} \\to \\text{J}$):**
$$1\\,\\text{eV} = 1.602 \\times 10^{-19}\\,\\text{J}, \\qquad 1\\,\\text{MeV} = 1.602 \\times 10^{-13}\\,\\text{J}$$`,
  },
  'phy101-t05': {
    markdown: `
## Question-Bank Mastery Addendum: Minimum Possible Resultant
For two vectors of magnitudes $A$ and $B$ separated by angle $\\theta$:
$$R_{\\min} = |A - B| \\quad (\\text{at } \\theta = 180^\\circ, \\text{ antiparallel}), \\qquad R_{\\max} = A + B \\quad (\\text{at } \\theta = 0^\\circ)$$
A resultant smaller than $|A-B|$ or larger than $A+B$ is **impossible**.`,
  },
  'phy101-t06': {
    markdown: `
## Question-Bank Mastery Addendum: Harmonic Mean Speed & Vertical Toss Flight Time
- **Harmonic mean average speed (equal distances $d$ at speeds $v_1, v_2$):**
$$v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}$$
Never take the arithmetic mean $(v_1+v_2)/2$ when distances (not times) are equal!
- **Vertical toss flight time (symmetric launch & landing at same height):**
$$T = \\frac{2u}{g}, \\qquad t_{\\text{peak}} = \\frac{u}{g}, \\qquad H = \\frac{u^2}{2g}$$`,
  },
  'phy101-t08': {
    markdown: `
## Question-Bank Mastery Addendum: Projectile Maximum Altitude
For launch speed $u$ at angle $\\theta$ above horizontal:
$$H_{\\max} = \\frac{u^2 \\sin^2\\theta}{2g}$$
Note that at peak altitude, $v_y = 0$ while $v_x = u\\cos\\theta \\neq 0$ (unless $\\theta = 90^\\circ$).`,
  },
  'phy101-t10': {
    markdown: `
## Question-Bank Mastery Addendum: Symmetric Hanging Cable Tension & Torque of a Couple
- **Symmetric hanging cable:** Weight $W = mg$ supported by two symmetric cables each at angle $\\theta$ to the horizontal satisfies $2T\\sin\\theta = W \\implies$:
$$T = \\frac{W}{2\\sin\\theta}$$
As the cable approaches horizontal ($\\theta \\to 0$), tension $T \\to \\infty$.
- **Torque of a couple:** Two equal, opposite, parallel forces $F$ separated by perpendicular distance $d$ produce pure rotation torque independent of pivot point:
$$\\tau_{\\text{couple}} = F \\cdot d$$`,
  },
  'phy101-t14': {
    markdown: `
## Question-Bank Mastery Addendum: Frictionless Coaster Speed & KE $\\to$ GPE Maximum Rise
By conservation of mechanical energy ($\\Delta K + \\Delta U = 0$):
- **Frictionless coaster speed drop $\\Delta h$:** $v = \\sqrt{v_0^2 + 2g\\Delta h}$ (independent of track shape or mass!).
- **Maximum rise from kinetic energy:** $\\frac{1}{2}mv^2 = mgh_{\\max} \\implies h_{\\max} = \\frac{v^2}{2g}$.`,
  },
  'phy101-t15': {
    markdown: `
## Question-Bank Mastery Addendum: Gun Recoil Velocity
By conservation of linear momentum starting from rest ($p_i = 0$):
$$M v_{\\text{gun}} + m v_{\\text{bullet}} = 0 \\implies v_{\\text{gun}} = -\\frac{m}{M} v_{\\text{bullet}}$$
The minus sign indicates recoil **opposite** to the bullet direction. Note: the bullet carries far more kinetic energy ($K \\propto 1/m$ at equal momentum).`,
  },
  'phy101-t17': {
    markdown: `
## Question-Bank Mastery Addendum: Two-Body Centre-of-Mass Offset
For masses $m_1, m_2$ separated by distance $d$:
- Distance of CoM from $m_1$: $r_1 = \\frac{m_2}{m_1 + m_2} d$
- Distance of CoM from $m_2$: $r_2 = \\frac{m_1}{m_1 + m_2} d$
The CoM always lies **closer to the heavier mass** and satisfies $m_1 r_1 = m_2 r_2$.`,
  },
  'phy101-t18': {
    markdown: `
## Question-Bank Mastery Addendum: Angular Kinematics Formulas
Constant angular acceleration $\\alpha$ equations mirror linear SUVAT:
- $\\omega = \\omega_0 + \\alpha t$, $\\quad \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$, $\\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta$
- Linear bridge: $s = r\\theta$, $v = r\\omega$, $a_t = r\\alpha$, $a_c = r\\omega^2 = v^2/r$. Convert $\\text{rpm}$ via $\\omega = \\frac{2\\pi\\cdot\\text{rpm}}{60}\\,\\text{rad/s}$.`,
  },
  'phy101-t20': {
    markdown: `
## Question-Bank Mastery Addendum: Maximum SHM Speed & Acceleration
For simple harmonic motion $x(t) = A\\cos(\\omega t + \\phi)$:
- **Maximum speed (at equilibrium $x = 0$):** $v_{\\max} = \\omega A$
- **Maximum acceleration (at extremes $x = \\pm A$):** $a_{\\max} = \\omega^2 A$
- Useful identity: $\\omega = \\frac{a_{\\max}}{v_{\\max}}$ and $A = \\frac{v_{\\max}^2}{a_{\\max}}$.`,
  },
  'phy101-t22': {
    markdown: `
## Question-Bank Mastery Addendum: Dimensionless Strain
Linear engineering strain $\\varepsilon = \\frac{\\Delta L}{L_0}$ is a ratio of two lengths, making it **completely dimensionless** (unitless, sometimes expressed in $\\%$ or $\\mu\\varepsilon = 10^{-6}$). Young's modulus $E = \\sigma / \\varepsilon$ therefore shares the units of stress ($\\text{Pa}$).`,
  },

  // ── PHY 103 ──────────────────────────────────────────────────────────────
  'phy103-t04': {
    markdown: `
## Question-Bank Mastery Addendum: Unknown Specific Heat Assay & Energy Before Equilibrium
In a thermally isolated calorimeter ($Q_{\\text{lost}} + Q_{\\text{gained}} = 0$):
- **Unknown specific heat assay:** $c_x = \\frac{(m_w c_w + m_c c_c)(T_f - T_i)}{m_x (T_x - T_f)}$.
- **Energy transferred before equilibrium:** Compute the heat magnitude leaving the hot body $Q = m_h c_h (T_h - T_f)$ (equals heat entering the cold body + calorimeter).`,
  },
  'phy103-t05': {
    markdown: `
## Question-Bank Mastery Addendum: Sub-Zero Ice Warming + Melting
To convert ice at $T_i < 0^\\circ\\text{C}$ into water (or steam), **never skip the sensible heating of solid ice** up to $0^\\circ\\text{C}$:
$$Q = m c_{\\text{ice}}(0 - T_i) + m L_f + m c_{\\text{water}}(T_f - 0)$$
Use $c_{\\text{ice}} \\approx 2100\\,\\text{J kg}^{-1}\\text{K}^{-1}$ (roughly **half** of $c_{\\text{water}} \\approx 4186\\,\\text{J kg}^{-1}\\text{K}^{-1}$) and $L_f \\approx 3.34\\times 10^5\\,\\text{J/kg}$.`,
  },
  'phy103-t07': {
    markdown: `
## Question-Bank Mastery Addendum: Adiabatic Index & Heat Capacity
The **adiabatic index (heat capacity ratio)** is $\\gamma = \\frac{C_p}{C_v} > 1$:
- Monatomic ideal gas: $C_v = \\frac{3}{2}R,\\; C_p = \\frac{5}{2}R \\implies \\gamma = \\frac{5}{3} \\approx 1.67$.
- Diatomic ideal gas (room $T$): $C_v = \\frac{5}{2}R,\\; C_p = \\frac{7}{2}R \\implies \\gamma = \\frac{7}{5} = 1.40$.`,
  },
  'phy103-t08': {
    markdown: `
## Question-Bank Mastery Addendum: Gas Law Processes — Boyle, Charles & Adiabatic
- **Boyle's law (isothermal, $T$ constant):** $P_1 V_1 = P_2 V_2$.
- **Charles's law (isobaric, $P$ constant):** $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$ ($T$ strictly in **Kelvin**!).
- **Adiabatic compression/expansion ($Q = 0$, e.g., $\\gamma = 1.4$ for air):**
$$P_1 V_1^{\\gamma} = P_2 V_2^{\\gamma}, \\qquad T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}$$`,
    extraEquations: [
      { label: 'Adiabatic Relation', expression: 'PV^\\gamma = \\text{const},\\quad TV^{\\gamma - 1} = \\text{const}' },
    ],
  },
  'phy103-t09': {
    markdown: `
## Question-Bank Mastery Addendum: Mayer Relation ($C_p - C_v = R$)
For **one mole** of any ideal gas, the difference between molar heat capacity at constant pressure and constant volume equals the universal gas constant:
$$C_p - C_v = R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$$
Combined with $\\gamma = C_p / C_v$, this yields $C_v = \\frac{R}{\\gamma - 1}$ and $C_p = \\frac{\\gamma R}{\\gamma - 1}$.`,
    extraEquations: [
      { label: 'Mayer Relation', expression: 'C_p - C_v = R' },
    ],
  },
  'phy103-t12': {
    markdown: `
## Question-Bank Mastery Addendum: Entropy of Fusion
Melting a solid of mass $m$ reversibly at its constant melting temperature $T_m$ (in **Kelvin**) changes entropy by:
$$\\Delta S_{\\text{fus}} = \\frac{m L_f}{T_m}$$
For freezing, $\\Delta S = -\\frac{m L_f}{T_m}$.`,
  },
  'phy103-t13': {
    markdown: `
## Question-Bank Mastery Addendum: Angular to Linear Frequency
$$\\omega = 2\\pi f = \\frac{2\\pi}{T} \\implies f = \\frac{\\omega}{2\\pi}$$
Never forget the factor of $2\\pi$ when converting between $\\text{rad/s}$ and $\\text{Hz}$.`,
  },
  'phy103-t15': {
    markdown: `
## Question-Bank Mastery Addendum: Phase–Path Difference & Malus's Law Polarization
- **Phase–path difference:** $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$ (a path difference of $\\lambda/2$ corresponds to $\\pi$ radians — destructive interference).
- **Malus's law (polarized light through analyzer at angle $\\theta$):** $I = I_0 \\cos^2\\theta$.
- **Unpolarized light through two polaroids at relative angle $\\theta$:** The first polaroid cuts intensity **in half** ($I_1 = \\frac{1}{2}I_0$); the second applies Malus's law:
$$I_2 = \\tfrac{1}{2} I_0 \\cos^2\\theta$$`,
    extraEquations: [
      { label: "Malus's Law (Two Polaroids)", expression: 'I_2 = \\tfrac{1}{2}I_0\\cos^2\\theta' },
      { label: 'Phase–Path Relation', expression: '\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x' },
    ],
  },
  'phy103-t16': {
    markdown: `
## Question-Bank Mastery Addendum: Decibel Logarithmic Scaling & Sound Wavelength in Air
- **Sound intensity level in decibels:**
$$\\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right) \\quad (I_0 = 10^{-12}\\,\\text{W/m}^2)$$
  - Increasing intensity by **$10\\times$** adds **$+10\\,\\text{dB}$**; doubling intensity ($2\\times$) adds **$+3\\,\\text{dB}$**; increasing by $100\\times$ adds **$+20\\,\\text{dB}$**.
  - Difference rule: $\\beta_2 - \\beta_1 = 10\\log_{10}(I_2/I_1)$.
- **Sound wavelength in air:** $\\lambda = \\frac{v_{\\text{sound}}}{f}$ (at $20^\\circ\\text{C}$, $v \\approx 343\\,\\text{m/s}$).`,
    extraEquations: [
      { label: 'Decibel Intensity Level', expression: '\\beta = 10\\log_{10}(I / I_0)' },
    ],
  },
  'phy103-t17': {
    markdown: `
## Question-Bank Mastery Addendum: Brewster's Polarizing Angle
Unpolarized light reflecting off a dielectric boundary becomes **100% plane-polarized** parallel to the surface when the reflected and refracted rays are perpendicular ($\\theta_p + \\theta_r = 90^\\circ$):
$$\\tan\\theta_p = \\frac{n_2}{n_1}$$`,
    extraEquations: [
      { label: "Brewster's Law", expression: '\\tan\\theta_p = \\frac{n_2}{n_1}' },
    ],
  },
  'phy103-t20': {
    markdown: `
## Question-Bank Mastery Addendum: Classical/Relativistic Redshift & Pass-By Frequency Drop
- **Pass-by Doppler total frequency drop:** For a source moving at speed $v_s$ passing a stationary observer, approach frequency is $f_+ = f_0 \\frac{v}{v - v_s}$ and receding frequency is $f_- = f_0 \\frac{v}{v + v_s}$. The total drop is $\\Delta f = f_+ - f_-$.
- **Classical / relativistic light redshift:** For $v \\ll c$, $\\frac{\\Delta\\lambda}{\\lambda_0} \\approx \\frac{v}{c}$; exact relativistic redshift is $1 + z = \\frac{\\lambda_{\\text{obs}}}{\\lambda_0} = \\sqrt{\\frac{1 + v/c}{1 - v/c}}$.`,
  },
};
