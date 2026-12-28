export const CHM101_EXAMPLES_A: Record<string, string> = {
  'chm101-t01': `

## Step-by-Step Worked Examples Bank: Introduction to Chemistry

### Example 1 — Significant Figures in Mixed Calculations
**Problem:** Evaluate $(12.45 - 8.2) \\times 0.03650$ and round properly.
- **Step 1 — Subtraction FIRST (decimal places rule!):** $12.45 - 8.2 = 4.25 \\to$ keep **1 d.p.** internally: $4.2\\underline{5}$ ($2$ s.f.!).
- **Step 2 — Multiply (sig figs rule!):** $4.25 \\times 0.03650 = 0.155125$.
- **Step 3 — Round to $2$ s.f. (limited by $4.2\\underline{5}$!):** $\\mathbf{0.16}$.`,

  'chm101-t02': `

## Step-by-Step Worked Examples Bank: Atomic Structure

### Example 1 — Finding Isotopic Abundances From Average Atomic Mass
**Problem:** Boron has isotopes $^{10}\\text{B}$ ($10.013\\,\\text{u}$) and $^{11}\\text{B}$ ($11.009\\,\\text{u}$), with average $A_r = 10.811\\,\\text{u}$. Find the % abundance of each.
- **Step 1 — Let fraction of $^{10}\\text{B} = x$, so $^{11}\\text{B} = 1 - x$.**
- **Step 2 — Set weighted average:** $10.013x + 11.009(1 - x) = 10.811$.
- **Step 3 — Solve:** $-0.996x = -0.198 \\implies x = 0.1988 = \\mathbf{19.9\\%\\;^{10}\\text{B}}$, $\\mathbf{80.1\\%\\;^{11}\\text{B}}$.`,

  'chm101-t03': `

## Step-by-Step Worked Examples Bank: Electronic Configuration

### Example 1 — Paramagnetism Check for Transition Metal Ions
**Problem:** Write full ground-state configurations for $\\ce{Cr}$, $\\ce{Cr^{3+}}$, and $\\ce{Fe^{2+}}$, and count unpaired electrons.
- **Step 1 — $\\ce{Cr}$ ($Z=24$, half-filled exception!):** $[\\ce{Ar}]3d^5 4s^1$ (**6** unpaired $e^-$!).
- **Step 2 — $\\ce{Cr^{3+}}$ (remove $4s^1$ FIRST, then two $3d$!):** $[\\ce{Ar}]3d^3$ (**3** unpaired $e^-$!).
- **Step 3 — $\\ce{Fe^{2+}}$ (from $[\\ce{Ar}]3d^6 4s^2$, remove both $4s$ FIRST!):** $[\\ce{Ar}]3d^6$ (**4** unpaired $e^-$ $\\implies$ strongly paramagnetic!).`,

  'chm101-t04': `

## Step-by-Step Worked Examples Bank: Periodic Table & Periodicity

### Example 1 — Identifying an Unknown Element From Successive IE Data
**Problem:** Element $X$ has successive IEs (kJ/mol): $578,\\; 1817,\\; 2745,\\; \\mathbf{11577},\\; 14842$. Identify its group and oxide formula.
- **Step 1 — Spot the massive jump:** Between **$\\text{IE}_3$ ($2745$) and $\\text{IE}_4$ ($11577$)** — over $4\\times$ jump!
- **Step 2 — Deduction:** Removing the 4th electron breaks into a stable **inner noble-gas core**, so $X$ has **3 valence electrons** (**Group 13**, e.g. Al!).
- **Step 3 — Typical oxide:** $\\mathbf{X_2O_3}$ (amphoteric for Al!).`,

  'chm101-t05': `

## Step-by-Step Worked Examples Bank: Chemical Bonding

### Example 1 — Predicting Geometry, Hybridisation & Polarity of $\\ce{SF4}$
**Problem:** Determine electron domain geometry, molecular shape, hybridisation, and polarity of $\\ce{SF4}$.
- **Step 1 — Count valence electrons:** $6 + 4(7) = 34\\,e^-$.
- **Step 2 — Build Lewis structure:** 4 S–F single bonds use $8\\,e^-$; F octets use $24\\,e^-$; leftover **$2\\,e^-$ = 1 lone pair on S**!
- **Step 3 — Steric number:** $4\\text{ bonding} + 1\\text{ lone pair} = 5 \\implies$ **trigonal bipyramidal** domains, **$sp^3d$** hybridisation!
- **Step 4 — Molecular shape:** Lone pair takes equatorial position $\\implies$ **see-saw** shape (asymmetric $\\implies$ **POLAR!**).`,

  'chm101-t06': `

## Step-by-Step Worked Examples Bank: Mole Concept & Stoichiometry

### Example 1 — Limiting Reagent, Excess Left & Percent Yield
**Problem:** $10.0\\,\\text{g}\\;\\ce{H2}$ ($M=2.02$) reacts with $64.0\\,\\text{g}\\;\\ce{O2}$ ($M=32.0$): $2\\ce{H2} + \\ce{O2} \\to 2\\ce{H2O}$ ($M=18.02$). If $60.0\\,\\text{g}\\;\\ce{H2O}$ is actually collected, find **(a)** limiting reagent, **(b)** excess mass left, and **(c)** % yield.
- **Step 1 — Moles:** $n(\\ce{H2}) = \\frac{10.0}{2.02} = 4.95\\,\\text{mol}$; $n(\\ce{O2}) = \\frac{64.0}{32.0} = 2.00\\,\\text{mol}$.
- **Step 2 — Divide by stoichiometric coeffs:** $\\ce{H2}: 4.95/2 = 2.48$; $\\ce{O2}: 2.00/1 = 2.00$ $\\implies$ **$\\ce{O2}$ is LIMITING!**
- **Step 3 — Excess $\\ce{H2}$ left:** consumes $2(2.00) = 4.00\\,\\text{mol}$ $\\implies$ left $= 0.95\\,\\text{mol} \\times 2.02 = \\mathbf{1.92\\,\\text{g}}$.
- **Step 4 — Theoretical yield & % yield:** $n(\\ce{H2O}) = 2(2.00) = 4.00\\,\\text{mol} \\implies 4.00 \\times 18.02 = 72.1\\,\\text{g}$.
  $$\\%\\text{yield} = \\frac{60.0}{72.1} \\times 100\\% = \\mathbf{83.2\\%}$$`,

  'chm101-t07': `

## Step-by-Step Worked Examples Bank: Chemical Equations & Reactions

### Example 1 — Writing Full Molecular, Complete Ionic & Net Ionic Equations
**Problem:** Mix aqueous $\\ce{Pb(NO3)2}$ and $\\ce{KI}$.
- **Molecular:** $\\ce{Pb(NO3)2(aq) + 2KI(aq) -> PbI2(s) + 2KNO3(aq)}$ *(bright yellow $\\ce{PbI2}$ precipitate!)*
- **Complete Ionic:** $\\ce{Pb^{2+} + 2NO3^- + 2K^+ + 2I^- -> PbI2(s) + 2K^+ + 2NO3^-}$
- **Net Ionic (cancel spectators $\\ce{K^+, NO3^-}$):** $\\mathbf{\\ce{Pb^{2+}(aq) + 2I^-(aq) -> PbI2(s)}}$`,

  'chm101-t08': `

## Step-by-Step Worked Examples Bank: States of Matter

### Example 1 — Clausius–Clapeyron Boiling Point Calculation
**Problem:** Water boils at $373\\,\\text{K}$ at $1.0\\,\\text{atm}$ ($\\Delta H_{\\text{vap}} = 40.7\\,\\text{kJ/mol}$). Estimate its vapour pressure at $353\\,\\text{K}$ ($80^\\circ\\text{C}$).
- **Step 1 — Convert $\\Delta H_{\\text{vap}}$ to J/mol:** $40{,}700\\,\\text{J/mol}$.
- **Step 2 — Apply $\\ln\\frac{P_2}{P_1} = -\\frac{\\Delta H}{R}\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)$:**
  $$\\ln P_2 = -\\frac{40700}{8.314}\\left(\\frac{1}{353}-\\frac{1}{373}\\right) = -4895.4(1.519\\times 10^{-4}) = -0.7436$$
- **Step 3 — Exponentiate:** $P_2 = e^{-0.7436} = \\mathbf{0.475\\,\\text{atm}}$ *(exact experimental value $\\approx 0.467\\,\\text{atm}$! $\\checkmark$)*`,

  'chm101-t09': `

## Step-by-Step Worked Examples Bank: Gas Laws

### Example 1 — Molar Mass Determination From Gas Density
**Problem:** An unknown gas has density $\\rho = 1.96\\,\\text{g/L}$ at STP ($1.00\\,\\text{atm}, 273.15\\,\\text{K}$, $R = 0.08206$). Find its molar mass $M$.
- **Step 1 — Use $M = \\dfrac{\\rho RT}{P}$:**
  $$M = \\frac{1.96 \\times 0.08206 \\times 273.15}{1.00} = \\mathbf{43.9\\,\\text{g/mol}}$$ *(matches $\\ce{CO2} = 44.0\\,\\text{g/mol}$ or $\\ce{C3H8}$!)*`,

  'chm101-t10': `

## Step-by-Step Worked Examples Bank: Chemical Kinetics

### Example 1 — Method of Initial Rates (Determining Rate Law & $k$!)
**Problem:** For $A + B \\to C$:
| Run | $[A]$ (M) | $[B]$ (M) | Initial Rate (M/s) |
| :---: | :---: | :---: | :---: |
| 1 | 0.10 | 0.10 | $2.0\\times 10^{-3}$ |
| 2 | 0.20 | 0.10 | $8.0\\times 10^{-3}$ |
| 3 | 0.20 | 0.30 | $2.4\\times 10^{-2}$ |
- **Step 1 — Order in $A$ (compare Runs 2 & 1, $[B]$ constant):**
  $[A]$ doubles ($2\\times$), rate quadruples ($4\\times = 2^2$) $\\implies$ **$m = 2$** (2nd order in $A$!).
- **Step 2 — Order in $B$ (compare Runs 3 & 2, $[A]$ constant):**
  $[B]$ triples ($3\\times$), rate triples ($3\\times = 3^1$) $\\implies$ **$n = 1$** (1st order in $B$!).
- **Step 3 — Rate Law & overall order:** $\\text{Rate} = k[A]^2[B]$ (overall **3rd order**!).
- **Step 4 — Solve $k$ from Run 1:** $k = \\dfrac{2.0\\times 10^{-3}}{(0.10)^2(0.10)} = \\mathbf{2.0\\,\\text{M}^{-2}\\text{s}^{-1}}$.`,
};
