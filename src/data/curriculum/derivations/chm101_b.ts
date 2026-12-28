export const CHM101_DERIVATIONS_B: Record<string, string> = {
  'chm101-t11': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Dynamic Equilibrium & $Q$ vs. $K$ (Deep Conceptual Explanation)
At equilibrium, forward and reverse **rates** are equal (NOT concentrations!). Pure solids $(s)$ and pure liquids $(l)$ have constant activity ($1$) and are **omitted** from $K_c$ and $K_p$.
- If $Q < K$: reaction shifts **forward** ($\\to$ products).
- If $Q > K$: reaction shifts **reverse** ($\\to$ reactants).
- If $Q = K$: already at equilibrium.
- Only **temperature** changes the numerical value of $K$! Pressure, volume, concentration, and catalysts leave $K$ unchanged.

### 2. First-Principles Derivation: $K_p = K_c(RT)^{\\Delta n_g}$
For $a\\text{A}(g) + b\\text{B}(g) \\rightleftharpoons c\\text{C}(g) + d\\text{D}(g)$, the ideal gas law relates partial pressure to molar concentration $[i] = n_i/V$:
$$P_i = [i]RT$$
Substitute into $K_p$:
$$K_p = \\frac{P_C^c P_D^d}{P_A^a P_B^b} = \\frac{([C]RT)^c ([D]RT)^d}{([A]RT)^a ([B]RT)^b} = \\underbrace{\\frac{[C]^c[D]^d}{[A]^a[B]^b}}_{=\\,K_c}(RT)^{(c+d)-(a+b)} = K_c(RT)^{\\Delta n_g}$$
where $\\Delta n_g = (\\text{moles gas products}) - (\\text{moles gas reactants})$.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: For $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$, $K_c = 4.63 \\times 10^{-3}$ at $298\\text{ K}$.
(a) Compute $K_p$ ($R = 0.08206\\text{ L atm mol}^{-1}\\text{ K}^{-1}$).
(b) Initially $[\\text{N}_2\\text{O}_4] = 0.500\\text{ M}$ and $[\\text{NO}_2] = 0$. Set up the ICE table and find equilibrium concentrations.

#### Part (a)
$\\Delta n_g = 2 - 1 = +1$.
$$K_p = (4.63 \\times 10^{-3})(0.08206 \\times 298)^1 = (4.63 \\times 10^{-3})(24.45) = 0.113$$

#### Part (b) — ICE Table
| | $\\text{N}_2\\text{O}_4(g)$ | $\\rightleftharpoons 2\\text{NO}_2(g)$ |
| :--- | :---: | :---: |
| **I**nitial | $0.500$ | $0$ |
| **C**hange | $-x$ | $+2x$ |
| **E**quilibrium | $0.500 - x$ | $2x$ |

Substitute into $K_c$:
$$4.63 \\times 10^{-3} = \\frac{(2x)^2}{0.500 - x} = \\frac{4x^2}{0.500 - x}$$
Test small-$x$ approximation ($0.500 - x \\approx 0.500$):
$$4x^2 \\approx 0.500(4.63 \\times 10^{-3}) = 2.315 \\times 10^{-3} \\implies x^2 = 5.788 \\times 10^{-4} \\implies x = 0.0241\\text{ M}$$
Check 5% rule: $\\frac{x}{0.500} = \\frac{0.0241}{0.500} = 4.8\\% < 5\\%$ (valid ✓!).
So $[\\text{NO}_2] = 2(0.0241) = 0.0482\\text{ M}$, $[\\text{N}_2\\text{O}_4] = 0.500 - 0.0241 = 0.476\\text{ M}$.

**Common Mistake**: Forgetting to **square the $2$** inside $(2x)^2 = 4x^2$ (writing $2x^2$ instead)!
`,

  'chm101-t12': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Strong vs. Weak Acids, $K_w$, and Buffer Intuition (Deep Conceptual Explanation)
At $25^\\circ\\text{C}$, $K_w = [\\text{H}^+][\\text{OH}^-] = 1.0 \\times 10^{-14} \\implies \\text{pH} + \\text{pOH} = 14.00$.
For a **strong** acid, $[\\text{H}^+] = C_a$ directly. For a **weak** acid ($K_a \\ll 1$), only a tiny fraction $\\alpha$ ionises, so $[\\text{H}^+] \\approx \\sqrt{K_a C_a}$ (valid when $\\alpha < 5\\%$).
A **buffer** contains a weak acid AND its conjugate base in comparable amounts so added $\\text{H}^+$ or $\\text{OH}^-$ is immediately absorbed with minimal pH drift.

### 2. First-Principles Derivation: Henderson–Hasselbalch Equation
Start from weak acid dissociation $HA \\rightleftharpoons H^+ + A^-$:
$$K_a = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}$$
Solve for $[\\text{H}^+]$:
$$[\\text{H}^+] = K_a \\frac{[\\text{HA}]}{[\\text{A}^-]}$$
Take $-\\log_{10}$ of both sides:
$$-\\log_{10}[\\text{H}^+] = -\\log_{10}K_a - \\log_{10}\\!\\left(\\frac{[\\text{HA}]}{[\\text{A}^-]}\\right)$$
Invert the log fraction to flip minus to plus:
$$\\mathbf{\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)}$$
(Maximum buffer capacity occurs when $[\\text{A}^-] = [\\text{HA}] \\implies \\text{pH} = \\text{p}K_a$!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A buffer contains $0.20\\text{ M}$ $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a = 4.74$) and $0.30\\text{ M}$ $\\text{CH}_3\\text{COONa}$ in $1.00\\text{ L}$.
(a) Find initial pH.
(b) Find new pH after adding $0.05\\text{ mol}$ solid $\\text{NaOH}$ (negligible volume change).

#### Part (a)
$$\\text{pH} = 4.74 + \\log_{10}\\!\\left(\\frac{0.30}{0.20}\\right) = 4.74 + \\log_{10}(1.50) = 4.74 + 0.18 = 4.92$$

#### Part (b) — Stoichiometric reaction BEFORE Henderson–Hasselbalch!
Added $\\text{OH}^-$ neutralises acetic acid one-for-one:
$$\\text{CH}_3\\text{COOH} + \\text{OH}^- \\longrightarrow \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$$
- New mol $\\text{HA} = 0.20 - 0.05 = 0.15\\text{ mol}$ (in $1.00\\text{ L} \\implies 0.15\\text{ M}$).
- New mol $\\text{A}^- = 0.30 + 0.05 = 0.35\\text{ mol}$ (in $1.00\\text{ L} \\implies 0.35\\text{ M}$).
$$\\text{pH} = 4.74 + \\log_{10}\\!\\left(\\frac{0.35}{0.15}\\right) = 4.74 + \\log_{10}(2.333) = 4.74 + 0.37 = 5.11$$
(Notice pH rose by only **$0.19$ units**, whereas adding $0.05\\text{ mol}$ NaOH to pure water shoots pH from $7.0$ to **$12.7$**!)

**Common Mistake**: Putting $[\\text{acid}]$ on top of the fraction instead of $[\\text{base}]$ ($[\\text{A}^-]$).
`,

  'chm101-t13': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Oxidation Numbers & OIL RIG (Deep Conceptual Explanation)
**O**xidation **I**s **L**oss of electrons (oxidation number **increases**); **R**eduction **I**s **G**ain of electrons (oxidation number **decreases**).
- The **oxidising agent** gets *reduced*; the **reducing agent** gets *oxidised*.
- Always remember the **Half-Reaction Balancing Sequence** in acidic medium: balance **atoms** (except O, H) $\\to$ **O** with $\\text{H}_2\\text{O}$ $\\to$ **H** with $\\text{H}^+$ $\\to$ **charge** with $e^-$ $\\to$ equalise $e^-$ $\\to$ add and cancel!
- For **basic** medium: finish the acidic balance first, then add $\\text{OH}^-$ to *both* sides equal to the $\\text{H}^+$ count, turning $\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$!

### 2. Why Total Electron Gain Must Equal Electron Loss
Redox reactions cannot create or destroy free electrons in solution — conservation of electric charge forces total electrons released by oxidation to match total electrons accepted by reduction identically.

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Balance in **acidic** solution:
$$\\text{MnO}_4^-(aq) + \\text{Fe}^{2+}(aq) \\longrightarrow \\text{Mn}^{2+}(aq) + \\text{Fe}^{3+}(aq)$$

**Step 1 — Split into two half-reactions**:
- Reduction: $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$ (Mn drops $+7 \\to +2$)
- Oxidation: $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ (Fe rises $+2 \\to +3$)

**Step 2 — Balance the reduction half-reaction atom-by-atom and charge-by-charge**:
- Balance O with $4\\text{H}_2\\text{O}$: $\\text{MnO}_4^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$
- Balance H with $8\\text{H}^+$: $8\\text{H}^+ + \\text{MnO}_4^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$
- Check charges: LHS $= +8 - 1 = +7$; RHS $= +2$. Add $5e^-$ to LHS:
  $$5e^- + 8\\text{H}^+ + \\text{MnO}_4^- \\longrightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$$

**Step 3 — Balance the oxidation half-reaction and multiply by $5$**:
$$\\text{Fe}^{2+} \\longrightarrow \\text{Fe}^{3+} + e^- \\quad \\xrightarrow{\\times 5} \\quad 5\\text{Fe}^{2+} \\longrightarrow 5\\text{Fe}^{3+} + 5e^-$$

**Step 4 — Add both halves and cancel $5e^-$**:
$$\\text{MnO}_4^-(aq) + 5\\text{Fe}^{2+}(aq) + 8\\text{H}^+(aq) \\longrightarrow \\text{Mn}^{2+}(aq) + 5\\text{Fe}^{3+}(aq) + 4\\text{H}_2\\text{O}(l)$$

**Step 5 — Final charge & atom check**:
- Charge LHS: $(-1) + 5(+2) + 8(+1) = +17$.
- Charge RHS: $(+2) + 5(+3) + 0 = +17$ ✓
- O: 4 vs 4; H: 8 vs 8; Mn: 1 vs 1; Fe: 5 vs 5 ✓

**Common Mistake**: Leaving net charge unbalanced (e.g. writing $1\\text{Fe}^{2+}$ instead of $5\\text{Fe}^{2+}$).
`,

  'chm101-t14': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Hess's Law & Sign Discipline in Thermochemistry (Deep Conceptual Explanation)
Enthalpy ($H$) is a **state function**, so $\\Delta H$ depends strictly on initial reactants and final products — never the pathway!
- **Exothermic**: $\\Delta H < 0$ (heat released; solution warms up).
- **Endothermic**: $\\Delta H > 0$ (heat absorbed; solution cools down).
- **Bond-enthalpy rule** (**WATCH THE SIGN!**): Breaking bonds **absorbs** heat ($+$); forming bonds **releases** heat ($-$):
  $$\\Delta H_{\\text{rxn}} \\approx \\sum \\text{BE}(\\text{bonds broken}) - \\sum \\text{BE}(\\text{bonds formed})$$
  (Compare with formation enthalpy, which is **Products $-$ Reactants**!)

### 2. First-Principles Derivation: $\\Delta H^\\circ_{\\text{rxn}} = \\sum \\nu\\Delta H_f^\\circ(\\text{prod}) - \\sum \\nu\\Delta H_f^\\circ(\\text{react})$
Build a Hess's Law detour through standard elements:
$$\\text{Reactants} \\xrightarrow{-\\Delta H_f^\\circ(\\text{react})} \\text{Elements} \\xrightarrow{+\\Delta H_f^\\circ(\\text{prod})} \\text{Products}$$
Because decomposing reactants into elements is the *reverse* of forming them, its sign flips negative, yielding:
$$\\Delta H^\\circ_{\\text{rxn}} = \\sum \\nu_p \\Delta H_f^\\circ(\\text{products}) - \\sum \\nu_r \\Delta H_f^\\circ(\\text{reactants})$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Calculate $\\Delta H^\\circ_{\\text{rxn}}$ for the combustion of ethanol:
$$\\text{C}_2\\text{H}_5\\text{OH}(l) + 3\\text{O}_2(g) \\longrightarrow 2\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$$
Given $\\Delta H_f^\\circ$ ($\\text{kJ mol}^{-1}$): $\\text{C}_2\\text{H}_5\\text{OH}(l) = -277.7$, $\\text{CO}_2(g) = -393.5$, $\\text{H}_2\\text{O}(l) = -285.8$, $\\text{O}_2(g) = 0$.

**Step 1 — Sum products (multiply by coefficients!)**:
$$\\sum \\text{Prod} = 2(-393.5) + 3(-285.8) = -787.0 + (-857.4) = -1644.4\\text{ kJ mol}^{-1}$$

**Step 2 — Sum reactants**:
$$\\sum \\text{React} = 1(-277.7) + 3(0) = -277.7\\text{ kJ mol}^{-1}$$

**Step 3 — Subtract (Products $-$ Reactants) carefully keeping double minus**:
$$\\Delta H^\\circ_{\\text{rxn}} = -1644.4 - (-277.7) = -1644.4 + 277.7 = -1366.7\\text{ kJ mol}^{-1}$$
(Strongly exothermic — matches combustion!)

**Common Mistake**: Writing $-1644.4 - 277.7 = -1922.1$ (losing the double negative sign) or confusing $\\Delta H_f^\\circ$ (Prod $-$ React) with bond energies (Broken $-$ Formed)!
`,

  'chm101-t15': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Comparing Concentration Units & Colligative Properties (Deep Conceptual Explanation)
- **Molarity ($M$)**: moles solute / **L solution** (changes with temperature because volume expands).
- **Molality ($m$)**: moles solute / **kg solvent** (temperature-independent — used in $\\Delta T_b, \\Delta T_f$!).
- **Dilution**: adding solvent never changes moles of solute: **$C_1 V_1 = C_2 V_2$**.
- **Van 't Hoff factor ($i$)**: counts particles *per formula unit* after dissociation (non-electrolyte glucose $i=1$; $\\text{NaCl} \\to 2$ ions so $i \\approx 2$; $\\text{CaCl}_2 \\to 3$ ions so $i \\approx 3$).

### 2. First-Principles Derivation: Molar Mass from Osmotic Pressure ($\\Pi = iMRT$)
Substituting $M = \\frac{n}{V} = \\frac{m}{M_w V}$ into van 't Hoff's osmotic pressure law $\\Pi = iMRT$:
$$\\Pi = \\frac{imRT}{M_w V} \\implies \\mathbf{M_w = \\frac{imRT}{\\Pi V}}$$
Because osmotic pressure produces easily measurable pressures even at millimolar concentrations, it is the preferred method for determining molar masses of **proteins and polymers**!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Dissolving $2.00\\text{ g}$ of a non-electrolyte ($i = 1$) polymer in $200.0\\text{ mL}$ of solution produces an osmotic pressure of $0.0123\\text{ atm}$ at $27^\\circ\\text{C}$. Find its molar mass ($R = 0.08206\\text{ L atm mol}^{-1}\\text{ K}^{-1}$).

**Step 1 — Convert volume to litres and temperature to Kelvin**:
- $V = 200.0\\text{ mL} = 0.2000\\text{ L}$
- $T = 27 + 273.15 = 300.15\\text{ K}$

**Step 2 — Substitute into $M_w = \\frac{imRT}{\\Pi V}$**:
$$M_w = \\frac{(1)(2.00)(0.08206)(300.15)}{(0.0123)(0.2000)} = \\frac{49.26}{0.002460} = 20{,}024\\text{ g mol}^{-1} \\approx 2.00 \\times 10^4\\text{ g mol}^{-1}$$

**Common Mistake**: Leaving $V = 200\\text{ mL}$ instead of converting to $0.200\\text{ L}$, giving a molar mass $1000\\times$ too small!
`,

  'chm101-t16': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Galvanic vs. Electrolytic Cells (Deep Conceptual Explanation)
Mnemonic **AN OX, RED CAT**: **An**ode = **Ox**idation; **Cat**hode = **Red**uction in *every* cell type!
- **Galvanic (voltaic) cell**: spontaneous ($E^\\circ_{\\text{cell}} > 0, \\Delta G^\\circ < 0$); Anode is **negative**, Cathode is **positive**.
- **Electrolytic cell**: driven by external battery ($E^\\circ < 0, \\Delta G^\\circ > 0$); Anode is **positive**, Cathode is **negative**.
- **Crucial rule**: When calculating $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$, **NEVER multiply $E^\\circ$ values by stoichiometric coefficients!** Voltage is an intensive property (energy per coulomb).

### 2. First-Principles Derivation: The Nernst Equation & Faraday's Law
1. **Nernst Equation**: Combine $\\Delta G = \\Delta G^\\circ + RT\\ln Q$ with $\\Delta G = -nFE_{\\text{cell}}$ and $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}$:
   $$-nFE_{\\text{cell}} = -nFE^\\circ_{\\text{cell}} + RT\\ln Q$$
   Divide through by $-nF$:
   $$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF}\\ln Q$$
   At $298\\text{ K}$ (converting $\\ln Q = 2.303\\log_{10} Q$ with $F = 96{,}485\\text{ C mol}^{-1}$):
   $$\\mathbf{E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0592}{n}\\log_{10} Q}$$
2. **Faraday's Law of Electrolysis**: Charge passed is $q = It$; moles of electrons $n_e = \\frac{It}{F}$; if $z$ electrons deposit 1 ion, mass deposited is:
   $$m = \\frac{M\\,I\\,t}{zF}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A current of $2.50\\text{ A}$ passes through aqueous $\\text{CuSO}_4$ for $32\\text{ min } 10\\text{ s}$ ($F = 96{,}500\\text{ C mol}^{-1}$, $M_{\\text{Cu}} = 63.5\\text{ g mol}^{-1}$). What mass of copper plates onto the cathode?

**Step 1 — Convert time strictly to seconds and compute charge $q = It$**:
$$t = (32 \\times 60) + 10 = 1920 + 10 = 1930\\text{ s}$$
$$q = 2.50 \\times 1930 = 4825\\text{ C}$$

**Step 2 — Convert charge to moles of electrons**:
$$n_e = \\frac{4825}{96{,}500} = 0.0500\\text{ mol } e^-$$

**Step 3 — Use the cathode half-reaction $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}(s)$ ($z = 2$)**:
$$n_{\\text{Cu}} = \\frac{n_e}{2} = \\frac{0.0500}{2} = 0.0250\\text{ mol Cu}$$

**Step 4 — Convert moles to grams**:
$$m_{\\text{Cu}} = 0.0250 \\times 63.5 = 1.59\\text{ g}$$

**Common Mistake**: Forgetting to divide moles of electrons by $z = 2$ for divalent $\\text{Cu}^{2+}$ (getting double the actual mass, $3.18\\text{ g}$)!
`,

  'chm101-t17': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Balancing Nuclear Equations & Binding Energy (Deep Conceptual Explanation)
In nuclear reactions, **both** total mass number $A$ (top) and total atomic number $Z$ (bottom) must balance across the arrow:
- **Alpha ($\\alpha$ = $^4_2\\text{He}$)**: $A \\to A - 4$, $Z \\to Z - 2$.
- **Beta-minus ($\\beta^-$ = $^0_{-1}e$)**: $A$ unchanged, $Z \\to Z + 1$ (a neutron turns into a proton!).
- **Positron ($\\beta^+$ = $^0_{+1}e$)**: $A$ unchanged, $Z \\to Z - 1$.
- **Gamma ($\\gamma$ = $^0_0\\gamma$)**: both unchanged.

### 2. First-Principles Derivation: Radioactive Half-Life $t_{1/2} = \\frac{\\ln 2}{\\lambda}$
Decay rate is strictly proportional to undecayed nuclei $N$: $\\frac{dN}{dt} = -\\lambda N$.
Separate and integrate from $N_0$ at $t=0$ to $N$ at $t$:
$$\\int_{N_0}^{N}\\frac{dN}{N} = -\\lambda\\int_0^t dt \\implies \\ln\\!\\left(\\frac{N}{N_0}\\right) = -\\lambda t \\implies N(t) = N_0 e^{-\\lambda t}$$
Set $N(t_{1/2}) = \\frac{1}{2}N_0$:
$$\\frac{1}{2} = e^{-\\lambda t_{1/2}} \\implies \\lambda t_{1/2} = \\ln 2 \\implies t_{1/2} = \\frac{0.6931}{\\lambda}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Carbon-14 has $t_{1/2} = 5730\\text{ yr}$. An ancient wooden artefact shows $20\\%$ of the $^{14}\\text{C}$ activity of living wood. Estimate its age.

**Step 1 — Find decay constant $\\lambda$**:
$$\\lambda = \\frac{\\ln 2}{5730} = \\frac{0.69315}{5730} = 1.210 \\times 10^{-4}\\text{ yr}^{-1}$$

**Step 2 — Substitute $\\frac{A}{A_0} = 0.20$ into $A = A_0 e^{-\\lambda t}$**:
$$0.20 = e^{-\\lambda t} \\implies \\ln(0.20) = -\\lambda t \\implies -1.6094 = -(1.210 \\times 10^{-4})t$$

**Step 3 — Solve for $t$**:
$$t = \\frac{1.6094}{1.210 \\times 10^{-4}} = 13{,}301\\text{ yr} \\approx 1.33 \\times 10^4\\text{ yr}$$
**Sanity check**: After 2 half-lives ($11{,}460\\text{ yr}$), $25\\%$ remains; after 3 half-lives ($17{,}190\\text{ yr}$), $12.5\\%$ remains. $20\\%$ falls right between them ($13{,}300\\text{ yr}$) ✓

**Common Mistake**: Calculating $\\text{age} = 0.80 \\times 5730$ linearly instead of using exponential decay!
`,

  'chm101-t18': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. IUPAC Naming, Hybridisation & Structural Isomerism (Deep Conceptual Explanation)
Carbon forms 4 covalent bonds:
- **4 single bonds** $\\implies sp^3$ (tetrahedral, $109.5^\\circ$, free rotation).
- **1 double + 2 single** $\\implies sp^2$ (trigonal planar, $120^\\circ$, restricted rotation $\\implies$ *cis/trans* or $E/Z$ isomerism!).
- **1 triple + 1 single** $\\implies sp$ (linear, $180^\\circ$).

**Systematic IUPAC priority sequence**:
1. Identify the **principal functional group** (gives the suffix: \`-oic acid > -oate > -amide > -al > -one > -ol > -amine > -ene/-yne\`).
2. Pick the **longest continuous carbon chain** containing that functional group.
3. Number from the end giving the functional group the **lowest possible locant** (even if substituents get higher numbers!).
4. Alphabetise substituent prefixes (ignoring \`di-\`, \`tri-\`, \`tetra-\`, \`sec-\`, \`tert-\`, keeping \`iso-\`).

### 2. Why $sp^2$ Double Bonds Lock *Cis/Trans* Isomers
A C=C double bond consists of one $\\sigma$ bond (head-on overlap) plus one $\\pi$ bond (side-by-side parallel $p$-orbital overlap). Rotating around the bond axis breaks the $\\pi$ bond (costing $\\sim 260\\text{ kJ mol}^{-1}$!), so *cis* and *trans* alkenes cannot interconvert at room temperature — they are distinct compounds with different boiling points!

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Give the systematic IUPAC name for $\\text{CH}_3\\text{CH}(\\text{OH})\\text{CH}_2\\text{CH}(\\text{CH}_3)\\text{CH}_2\\text{CH}_3$ and identify its **degree of unsaturation (IHD)** if it instead had formula $\\text{C}_6\\text{H}_{10}\\text{O}$.

**Step 1 — Name the molecule**:
- Principal functional group: \`-OH\` (alcohol $\\implies$ suffix **\`-ol\`**).
- Longest chain containing the C–OH carbon: **6 carbons** (\`hexan-\`).
- Number from the end closest to \`-OH\`: left $\\to$ right puts \`-OH\` at **C-2** and methyl at **C-4**. (Right $\\to$ left puts \`-OH\` at C-5 — rejected!)
- Systematic name: **4-methylhexan-2-ol**.

**Step 2 — Index of Hydrogen Deficiency (IHD / Degree of Unsaturation)**:
Formula: $\\text{IHD} = \\frac{2C + 2 + N - H - X}{2}$ (ignore O!).
For $\\text{C}_6\\text{H}_{10}\\text{O}$:
$$\\text{IHD} = \\frac{2(6) + 2 - 10}{2} = \\frac{14 - 10}{2} = 2$$
(Meaning 2 rings, 2 double bonds, 1 ring + 1 double bond, or 1 triple bond!)

**Common Mistake**: Numbering to give the methyl substituent C-2 instead of prioritising the \`-OH\` principal functional group!
`,

  'chm101-t19': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Gibbs Free Energy Unifies Enthalpy, Entropy & Equilibrium (Deep Conceptual Explanation)
At constant $T$ and $P$, **spontaneity** is governed by **$\\Delta G = \\Delta H - T\\Delta S$**:
- $\\Delta G < 0$: spontaneous forward (exergonic).
- $\\Delta G = 0$: at equilibrium.
- $\\Delta G > 0$: non-spontaneous forward (reverse is spontaneous).

| $\\Delta H$ | $\\Delta S$ | When is $\\Delta G = \\Delta H - T\\Delta S < 0$? |
| :---: | :---: | :--- |
| $-$ | $+$ | **Always** spontaneous (all $T$) |
| $+$ | $-$ | **Never** spontaneous (any $T$) |
| $-$ | $-$ | Spontaneous at **low $T$** ($T < \\Delta H/\\Delta S$) |
| $+$ | $+$ | Spontaneous at **high $T$** ($T > \\Delta H/\\Delta S$) |

### 2. First-Principles Derivation: Linking $\\Delta G^\\circ$ to $K$ and van 't Hoff Equation
At equilibrium, $\\Delta G = 0$ and $Q = K$. Substitute into $\\Delta G = \\Delta G^\\circ + RT\\ln Q$:
$$0 = \\Delta G^\\circ + RT\\ln K \\implies \\mathbf{\\Delta G^\\circ = -RT\\ln K}$$
Equate this with $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$:
$$\\ln K = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T}\\right) + \\frac{\\Delta S^\\circ}{R}$$
Subtract at two temperatures $T_1$ and $T_2$ (entropy cancels!) to derive the **van 't Hoff equation**:
$$\\ln\\!\\left(\\frac{K_2}{K_1}\\right) = \\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: For $\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$, $\\Delta H^\\circ = +178.3\\text{ kJ mol}^{-1}$ and $\\Delta S^\\circ = +160.5\\text{ J mol}^{-1}\\text{ K}^{-1}$.
(a) Calculate $\\Delta G^\\circ$ and $K_p$ at $298\\text{ K}$.
(b) Find the minimum temperature at which decomposition becomes spontaneous.

**Step 1 — Match units ($\\text{kJ}$ vs. $\\text{J}$ — the #1 trap!)**:
Convert $\\Delta S^\\circ = +0.1605\\text{ kJ mol}^{-1}\\text{ K}^{-1}$.
$$\\Delta G^\\circ = 178.3 - 298(0.1605) = 178.3 - 47.83 = +130.5\\text{ kJ mol}^{-1}$$
(Non-spontaneous at room temperature!)

**Step 2 — Equilibrium constant $K_p$ at $298\\text{ K}$**:
$$\\ln K_p = -\\frac{\\Delta G^\\circ}{RT} = -\\frac{130{,}500}{(8.314)(298)} = -52.67 \\implies K_p = e^{-52.67} = 1.3 \\times 10^{-23}$$

**Step 3 — Crossover temperature (set $\\Delta G^\\circ = 0$)**:
$$T = \\frac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\frac{178.3\\text{ kJ}}{0.1605\\text{ kJ K}^{-1}} = 1111\\text{ K} \\approx 838^\\circ\\text{C}$$

**Common Mistake**: Subtracting $\\Delta S^\\circ$ in **Joules** ($160.5$) from $\\Delta H^\\circ$ in **kilojoules** ($178.3$), producing absurd temperatures like $1.1\\text{ K}$!
`,

  'chm101-t20': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Lab Safety, Titration Precision & Volumetric Error (Deep Conceptual Explanation)
Core OAU CHM lab rules:
- **Acid-to-water ("Do as you oughta, add acid to water")**: pouring water onto concentrated $\\text{H}_2\\text{SO}_4$ releases huge hydration heat locally, violently boiling and splashing acid!
- **Burette** measures variable volume to $\\pm 0.05\\text{ cm}^3$ (read at the **bottom of the meniscus** at eye level for colourless solutions).
- **Volumetric pipette** delivers one exact fixed volume (never blow out the last drop — calibrated *to deliver*).
- **Primary standard** (e.g. anhydrous $\\text{Na}_2\\text{CO}_3$, KHP): high purity ($>99.9\\%$), stable in air (non-hygroscopic), high molar mass (minimises weighing error), completely soluble.

### 2. First-Principles Derivation: Titration Formula $\\frac{C_A V_A}{C_B V_B} = \\frac{n_A}{n_B}$
At the **equivalence point**, exact stoichiometric moles react:
$$\\frac{\\text{moles acid reacted}}{n_A} = \\frac{\\text{moles base reacted}}{n_B} \\implies \\frac{C_A V_A}{n_A} = \\frac{C_B V_B}{n_B}$$
Rearranging: $\\frac{C_A V_A}{C_B V_B} = \\frac{n_A}{n_B}$. (Notice volume units cancel as long as $V_A$ and $V_B$ use the **same** unit — both $\\text{cm}^3$ or both $\\text{dm}^3$!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: $25.00\\text{ cm}^3$ of aqueous $\\text{Na}_2\\text{CO}_3$ required the following concordant $\\text{HCl}$ ($0.1050\\text{ M}$) titres: Rough $22.40$, Run 1 $21.85$, Run 2 $21.80$, Run 3 $21.85\\text{ cm}^3$. Calculate the exact concentration of $\\text{Na}_2\\text{CO}_3$ in $\\text{mol dm}^{-3}$ and $\\text{g dm}^{-3}$ ($M = 106.0$).

**Step 1 — Discard rough titre & average concordant runs (within $\\pm 0.10\\text{ cm}^3$)**:
$$V_A = \\frac{21.85 + 21.80 + 21.85}{3} = 21.83\\text{ cm}^3$$

**Step 2 — Write balanced equation for stoichiometric ratio**:
$$\\text{Na}_2\\text{CO}_3 + 2\\text{HCl} \\longrightarrow 2\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2 \\qquad (n_A = 2,\\; n_B = 1)$$

**Step 3 — Solve titration equation**:
$$\\frac{C_A V_A}{C_B V_B} = \\frac{2}{1} \\implies C_B = \\frac{C_A V_A}{2V_B} = \\frac{(0.1050)(21.83)}{2(25.00)} = 0.04584\\text{ mol dm}^{-3}$$

**Step 4 — Convert to mass concentration ($\\text{g dm}^{-3}$)**:
$$\\rho = C_B \\times M = 0.04584 \\times 106.0 = 4.86\\text{ g dm}^{-3}$$

**Common Mistake**: Including the rough titre ($22.40$) in the mean, or forgetting the stoichiometric factor $2$ for diprotic $\\text{CO}_3^{2-}$!
`,
};
