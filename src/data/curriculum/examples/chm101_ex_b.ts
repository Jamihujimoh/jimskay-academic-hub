export const CHM101_EXAMPLES_B: Record<string, string> = {
  'chm101-t11': `

## Step-by-Step Worked Examples Bank: Chemical Equilibrium

### Example 1 — Full ICE Table With Perfect-Square Shortcut
**Problem:** For $\\ce{H2(g) + I2(g) <=> 2HI(g)}$, $K_c = 49.0$ at $450^\\circ\\text{C}$. If initially $[\\ce{H2}] = [\\ce{I2}] = 0.50\\,\\text{M}$ and $[\\ce{HI}] = 0$, find ALL equilibrium concentrations.
- **Step 1 — Set up ICE table:**
  - $\\ce{H2}$: $0.50 - x$ | $\\ce{I2}$: $0.50 - x$ | $\\ce{HI}$: $+2x$.
- **Step 2 — Plug into $K_c$:**
  $$\\frac{(2x)^2}{(0.50 - x)^2} = 49.0$$
- **Step 3 — Take positive square root of BOTH sides (instant — avoids quadratic!):**
  $$\\frac{2x}{0.50 - x} = 7.0 \\implies 2x = 3.50 - 7x \\implies 9x = 3.50 \\implies x = 0.389\\,\\text{M}$$
- **Step 4 — Equilibrium values:** $[\\ce{H2}] = [\\ce{I2}] = \\mathbf{0.111\\,\\text{M}}$, $[\\ce{HI}] = 2(0.389) = \\mathbf{0.778\\,\\text{M}}$.
  *Verify:* $(0.778)^2/(0.111)^2 = 49.1$. $\\checkmark$`,

  'chm101-t12': `

## Step-by-Step Worked Examples Bank: Acids, Bases & Salts

### Example 1 — Weak Acid pH + Henderson–Hasselbalch Buffer
**Problem:** Find **(a)** pH of $0.10\\,\\text{M}$ acetic acid ($K_a = 1.8\\times 10^{-5}$) and **(b)** pH after adding $0.10\\,\\text{M}\\;\\ce{CH3COONa}$.
- **(a) Weak acid ($[\\ce{H^+}] \\approx \\sqrt{K_a C}$):**
  $$[\\ce{H^+}] = \\sqrt{(1.8\\times 10^{-5})(0.10)} = 1.34\\times 10^{-3}\\,\\text{M} \\implies \\text{pH} = -\\log(1.34\\times 10^{-3}) = \\mathbf{2.87}$$
- **(b) Buffer ($[\\text{HA}] = [\\text{A}^-] = 0.10\\,\\text{M}$):**
  $$\\text{pH} = \\text{p}K_a + \\log(1) = -\\log(1.8\\times 10^{-5}) = \\mathbf{4.74}$$`,

  'chm101-t13': `

## Step-by-Step Worked Examples Bank: Redox Reactions

### Example 1 — Balancing $\\ce{MnO4^- + Fe^{2+}}$ in Acidic Solution (**E-O-H-e$^-$**)
- **Reduction half:** $\\ce{MnO4^- -> Mn^{2+}}$
  - O: $+4\\ce{H2O}$ on RHS | H: $+8\\ce{H^+}$ on LHS | Charge ($+7 \\to +2$): **$+5e^-$** on LHS:
    $$\\ce{MnO4^- + 8H^+ + 5e^- -> Mn^{2+} + 4H2O}$$
- **Oxidation half (multiply by $5$!):** $5\\ce{Fe^{2+} -> 5Fe^{3+} + 5e^-}$.
- **Add & cancel $5e^-$:**
  $$\\mathbf{\\ce{MnO4^- + 5Fe^{2+} + 8H^+ -> Mn^{2+} + 5Fe^{3+} + 4H2O}}$$`,

  'chm101-t14': `

## Step-by-Step Worked Examples Bank: Thermochemistry

### Example 1 — Hess's Law Multi-Equation Assembly
**Problem:** Find $\\Delta H$ for $\\ce{C(s) + 1/2 O2(g) -> CO(g)}$ given:
1. $\\ce{C(s) + O2(g) -> CO2(g)}$, $\\Delta H_1 = -393.5\\,\\text{kJ}$
2. $\\ce{CO(g) + 1/2 O2(g) -> CO2(g)}$, $\\Delta H_2 = -283.0\\,\\text{kJ}$
- **Step 1 — Keep Eq. 1** (puts $\\ce{C(s)}$ on LHS!): $-393.5\\,\\text{kJ}$.
- **Step 2 — Reverse Eq. 2** (puts $\\ce{CO(g)}$ on RHS & flips sign!): $+283.0\\,\\text{kJ}$.
- **Step 3 — Add equations (cancel $\\ce{CO2}$ and $\\frac{1}{2}\\ce{O2}$):**
  $$\\Delta H = -393.5 + 283.0 = \\mathbf{-110.5\\,\\text{kJ/mol}}$$`,

  'chm101-t15': `

## Step-by-Step Worked Examples Bank: Solutions & Concentration

### Example 1 — Freezing Point Depression With Electrolyte ($i = 3$)
**Problem:** Find the freezing point of a $0.20\\,m$ aqueous $\\ce{CaCl2}$ solution ($K_f = 1.86\\,\\text{K kg/mol}$, assume complete dissociation).
- **Step 1 — van 't Hoff factor:** $\\ce{CaCl2 -> Ca^{2+} + 2Cl^-}$ $\\implies \\mathbf{i = 3}$.
- **Step 2 — Depression:** $\\Delta T_f = i K_f m = 3(1.86)(0.20) = 1.12^\\circ\\text{C}$.
- **Step 3 — Subtract from $0^\\circ\\text{C}$:** $T_f = 0 - 1.12 = \\mathbf{-1.12^\\circ\\text{C}}$.`,

  'chm101-t16': `

## Step-by-Step Worked Examples Bank: Electrochemistry

### Example 1 — Faraday's Electrolysis Mass Calculation
**Problem:** A constant current of $2.50\\,\\text{A}$ passes through aqueous $\\ce{CuSO4}$ for $30.0\\,\\text{minutes}$ ($M_{\\ce{Cu}} = 63.55\\,\\text{g/mol}, F = 96{,}485$). What mass of Cu deposits?
- **Step 1 — Time in seconds:** $t = 30.0 \\times 60 = 1800\\,\\text{s}$.
- **Step 2 — Total charge $Q = It$:** $2.50 \\times 1800 = 4500\\,\\text{C}$.
- **Step 3 — Moles of electrons:** $n_{e^-} = \\frac{4500}{96{,}485} = 0.04664\\,\\text{mol }e^-$.
- **Step 4 — $\\ce{Cu^{2+} + 2e^- -> Cu}$ ($z=2$):** $n_{\\ce{Cu}} = \\frac{0.04664}{2} = 0.02332\\,\\text{mol}$.
- **Step 5 — Mass:** $0.02332 \\times 63.55 = \\mathbf{1.48\\,\\text{g Cu}}$.`,

  'chm101-t17': `

## Step-by-Step Worked Examples Bank: Nuclear Chemistry

### Example 1 — Radiocarbon Dating Age Calculation
**Problem:** A wooden relic contains $25\\%$ of the $^{14}\\text{C}$ found in living wood ($t_{1/2} = 5730\\,\\text{yr}$). How old is it?
- **Step 1 — Count halvings:** $100\\% \\to 50\\% \\to 25\\%$ is **$2$ half-lives**.
- **Step 2 — Age:** $2 \\times 5730 = \\mathbf{11{,}460\\text{ years}}$. *(Formula check: $t = \\frac{5730\\ln(4)}{\\ln 2} = 2\\times 5730$! $\\checkmark$)*`,

  'chm101-t18': `

## Step-by-Step Worked Examples Bank: Introduction to Organic Chemistry

### Example 1 — Degree of Unsaturation + IUPAC Naming
**Problem:** Compute IHD for $\\ce{C6H10O}$ and name \`CH3-CH(OH)-CH2-CH=CH2\`.
- **IHD:** $6 - \\frac{10}{2} + 1 = \\mathbf{2}$ (e.g. cyclohexanone, or 1 double bond + 1 ring, or 1 triple bond!).
- **IUPAC Name of \`CH3-CH(OH)-CH2-CH=CH2\`:** Alcohol (\`-ol\`) **beats** alkene (\`-ene\`) in suffix priority $\\implies$ number from the **OH end** (C-2, NOT C-1 from alkene!): **pent-4-en-2-ol**!`,

  'chm101-t19': `

## Step-by-Step Worked Examples Bank: Chemical Energetics

### Example 1 — Finding the Exact Crossover Temperature ($\\Delta G = 0$)
**Problem:** For $\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, $\\Delta H^\\circ = +178.3\\,\\text{kJ/mol}$ and $\\Delta S^\\circ = +160.5\\,\\text{J/(mol K)}$. Above what temperature does decomposition become spontaneous?
- **Step 1 — Convert $\\Delta S^\\circ$ to kJ/(mol K):** $160.5 / 1000 = 0.1605\\,\\text{kJ/(mol K)}$.
- **Step 2 — Set $\\Delta G = 0$:** $T = \\dfrac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\dfrac{178.3}{0.1605} = \\mathbf{1111\\,\\text{K} \\; (838^\\circ\\text{C})}$.
- **Conclusion:** Since $\\Delta H > 0, \\Delta S > 0$, spontaneous **above $838^\\circ\\text{C}$** (inside a lime kiln!).`,

  'chm101-t20': `

## Step-by-Step Worked Examples Bank: Laboratory Safety & Techniques

### Example 1 — Calculating Retention Factor ($R_f$) & Standard Solution Prep
**Problem:** A dye spot travelled $4.8\\,\\text{cm}$ while the solvent front travelled $8.0\\,\\text{cm}$. Also, how many mL of $12.0\\,\\text{M}\\;\\ce{HCl}$ are needed to make $500\\,\\text{mL}$ of $0.60\\,\\text{M}\\;\\ce{HCl}$?
- **$R_f$:** $\\dfrac{4.8}{8.0} = \\mathbf{0.60}$ *(always between $0$ and $1$, unitless!)*.
- **Dilution ($M_1 V_1 = M_2 V_2$):** $V_1 = \\dfrac{0.60 \\times 500}{12.0} = \\mathbf{25.0\\,\\text{mL}}$ — **always add the $25\\,\\text{mL}$ acid slowly INTO ~$350\\,\\text{mL}$ water**, then top up to $500\\,\\text{mL}$!`,
};
