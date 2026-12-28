export const CHM101_DERIVATIONS_A: Record<string, string> = {
  'chm101-t01': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Significant Figures & Fundamental Laws Govern Chemical Calculations (Deep Conceptual Explanation)
Chemistry connects **macroscopic** lab measurements (grams, litres, temperature) to **submicroscopic** atoms and molecules. Every reported digit must reflect real measurement certainty:
- Leading zeros (\`0.0045\`) are **never** significant (2 sig. figs.).
- Captive zeros (\`4005\`) are **always** significant (4 sig. figs.).
- Trailing zeros are significant **only if a decimal point is written** (\`4.500\` has 4; \`4500\` is ambiguous).
- **Add/Subtract**: round to the fewest **decimal places**. **Multiply/Divide**: round to the fewest **significant figures**.

### 2. First-Principles Proof: Law of Multiple Proportions
If elements $A$ and $B$ form two distinct compounds with mass ratios $(m_B/m_A)_1$ and $(m_B/m_A)_2$, atoms combine in small integer ratios $x_1:y_1$ and $x_2:y_2$ with fixed atomic masses $M_A, M_B$:
$$\\frac{(m_B/m_A)_1}{(m_B/m_A)_2} = \\frac{(y_1 M_B)/(x_1 M_A)}{(y_2 M_B)/(x_2 M_A)} = \\frac{y_1 x_2}{x_1 y_2} \\quad (\\text{a simple whole-number ratio!})$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Two oxides of nitrogen contain $30.45\\%$ and $25.94\\%$ nitrogen by mass, respectively. Show step by step that these data obey the **Law of Multiple Proportions**.

**Step 1 — Compute mass of oxygen per $100\\text{ g}$ of each oxide**:
- Oxide 1: $m_N = 30.45\\text{ g}$, $m_O = 100.00 - 30.45 = 69.55\\text{ g}$.
- Oxide 2: $m_N = 25.94\\text{ g}$, $m_O = 100.00 - 25.94 = 74.06\\text{ g}$.

**Step 2 — Fix nitrogen at $1.000\\text{ g}$ in both oxides (divide $m_O$ by $m_N$)**:
- Oxide 1: $\\frac{m_O}{m_N} = \\frac{69.55}{30.45} = 2.284\\text{ g O per }1\\text{ g N}$.
- Oxide 2: $\\frac{m_O}{m_N} = \\frac{74.06}{25.94} = 2.855\\text{ g O per }1\\text{ g N}$.

**Step 3 — Divide the larger ratio by the smaller ratio**:
$$\\frac{2.855}{2.284} = 1.250 = \\frac{5}{4} \\implies \\text{ratio } 4 : 5$$
A simple small-integer ratio! (Oxide 1 is $\\text{NO}_2$ or $\\text{N}_2\\text{O}_4$, Oxide 2 is $\\text{N}_2\\text{O}_5$.)

**Common Mistake**: Comparing $74.06 / 69.55 = 1.065$ directly without first normalising to a **fixed mass** of nitrogen!
`,

  'chm101-t02': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why Atomic Mass Is a Weighted Average (Deep Conceptual Explanation)
Isotopes share the exact same proton count ($Z$, identical chemistry!) but differ in neutron count ($N = A - Z$, different mass!). The periodic table reports the **fractional-abundance-weighted average** of all naturally occurring isotopes:
$$A_r = \\sum_i f_i m_i \\qquad \\left(\\sum_i f_i = 1\\right)$$
Crucial distinction: **Mass number ($A$)** is always an exact integer ($Z + N$); **relative atomic mass ($A_r$)** is rarely an integer because it averages isotopes and accounts for nuclear binding energy.

### 2. First-Principles Derivation: Bohr Energy Levels of Hydrogen
Combine Coulomb attraction with centripetal force ($\\frac{mv^2}{r} = \\frac{ke^2}{r^2}$) and Bohr's angular momentum quantisation ($mvr = n\\hbar$):
1. From $mvr = n\\hbar$, $v = \\frac{n\\hbar}{mr}$. Substitute into force balance:
   $$\\frac{m(n^2\\hbar^2/m^2 r^2)}{r} = \\frac{ke^2}{r^2} \\implies r_n = \\frac{n^2\\hbar^2}{mke^2} = n^2 a_0 \\quad (a_0 = 0.529\\text{ \\AA})$$
2. Total energy $E_n = K + U = \\frac{1}{2}mv^2 - \\frac{ke^2}{r} = \\frac{1}{2}\\frac{ke^2}{r} - \\frac{ke^2}{r} = -\\frac{ke^2}{2r_n}$:
   $$E_n = -\\frac{mk^2 e^4}{2\\hbar^2}\\cdot\\frac{1}{n^2} = -\\frac{13.6\\text{ eV}}{n^2}$$
3. Photon emitted dropping $n_i \\to n_f$: $\\Delta E = h\\nu = \\frac{hc}{\\lambda} = 13.6\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right)\\text{ eV}$ (**Rydberg formula**!).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Naturally occurring boron ($A_r = 10.811$) consists of $^{10}\\text{B}$ (mass $10.013\\text{ u}$) and $^{11}\\text{B}$ (mass $11.009\\text{ u}$). Derive the **percentage abundance** of each isotope showing **every algebraic step**.

**Step 1 — Define fractional abundances**:
Let fraction of $^{10}\\text{B}$ be $x$. Because there are only two isotopes, their fractions sum to $1$, so fraction of $^{11}\\text{B}$ is $(1 - x)$.

**Step 2 — Write the weighted-average equation**:
$$10.013x + 11.009(1 - x) = 10.811$$

**Step 3 — Distribute $11.009$ into $(1 - x)$**:
$$10.013x + 11.009 - 11.009x = 10.811$$

**Step 4 — Combine like $x$-terms on the LHS**:
$$(10.013 - 11.009)x + 11.009 = 10.811$$
$$-0.996x + 11.009 = 10.811$$

**Step 5 — Subtract $11.009$ from both sides**:
$$-0.996x = 10.811 - 11.009 = -0.198$$

**Step 6 — Divide both sides by $-0.996$**:
$$x = \\frac{-0.198}{-0.996} = 0.1988 \\approx 19.9\\%$$
Therefore:
- Abundance of $^{10}\\text{B}$ = **$19.9\\%$**
- Abundance of $^{11}\\text{B}$ = $100\\% - 19.9\\% =$ **$80.1\\%$**

**Sanity check**: $10.811$ lies much closer to $11.009$ than to $10.013$, so $^{11}\\text{B}$ must dominate ($80.1\\% > 19.9\\%$). Exact check: $0.1988(10.013) + 0.8012(11.009) = 1.9906 + 8.8204 = 10.8110$ ✓

**Common Mistake**: Using whole mass numbers ($10$ and $11$) when exact isotopic masses are given, or dropping a minus sign and getting a negative abundance!
`,

  'chm101-t03': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. The Four Quantum Numbers & Orbital Filling Rules (Deep Conceptual Explanation)
Every electron in an atom has a unique 4-number "address" $(n, l, m_l, m_s)$:
- **$n = 1, 2, 3, \\ldots$** (shell/energy level).
- **$l = 0, 1, \\ldots, n - 1$** (subshell shape: $s=0, p=1, d=2, f=3$).
- **$m_l = -l, \\ldots, 0, \\ldots, +l$** ($2l + 1$ orbitals per subshell).
- **$m_s = +\\frac{1}{2}$ or $-\\frac{1}{2}$** (electron spin).

Three governing laws: **Aufbau** (lowest $n + l$ fills first; tie $\\to$ lower $n$ first), **Pauli Exclusion** (max 2 electrons per orbital with opposite spins), **Hund's Rule** (fill degenerate orbitals singly with parallel spins before pairing).

### 2. First-Principles Derivation: Why Each Shell Holds $2n^2$ Electrons
Count all orbitals inside shell $n$:
$$\\text{Total orbitals} = \\sum_{l=0}^{n-1}(2l + 1) = 1 + 3 + 5 + \\cdots + (2n - 1) = n^2$$
(Sum of the first $n$ odd integers equals $n^2$!) By Pauli Exclusion, each orbital holds 2 electrons ($m_s = \\pm\\frac{1}{2}$), so max electrons in shell $n$ = **$2n^2$** ($2, 8, 18, 32, \\ldots$).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Write the full ground-state electron configuration of (a) $\\text{Cr}$ ($Z = 24$), (b) $\\text{Cu}$ ($Z = 29$), and (c) $\\text{Fe}^{2+}$ ($Z = 26$), and state the number of **unpaired electrons** in each.

#### Part (a) — Chromium ($Z = 24$, famous half-filled $3d^5$ stability exception!)
- Naive Aufbau: $[\\text{Ar}]\\,4s^2 3d^4$.
- Actual (exchange energy stabilisation of half-filled $3d^5$): **$[\\text{Ar}]\\,4s^1 3d^5$**.
- Unpaired electrons: $1$ (in $4s$) + $5$ (in $3d$, singly filled per Hund) = **$6$ unpaired electrons**!

#### Part (b) — Copper ($Z = 29$, full $3d^{10}$ exception!)
- Actual: **$[\\text{Ar}]\\,4s^1 3d^{10}$**.
- Unpaired electrons: **$1$** (in $4s$).

#### Part (c) — $\\text{Fe}^{2+}$ (cation rule: **remove from highest $n$ FIRST = $4s$!**)
- Neutral Fe ($Z = 26$): $[\\text{Ar}]\\,4s^2 3d^6$.
- Remove 2 electrons from **$4s$** (NOT $3d$!): **$[\\text{Ar}]\\,3d^6$**.
- Fill 5 $d$-orbitals by Hund: $\\uparrow\\downarrow\\;\\uparrow\\;\\uparrow\\;\\uparrow\\;\\uparrow \\implies$ **$4$ unpaired electrons**.

**Common Mistake**: Writing $\\text{Fe}^{2+}$ as $[\\text{Ar}]\\,4s^2 3d^4$ — transition metals **ALWAYS** lose $4s$ electrons before $3d$ electrons!
`,

  'chm101-t04': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Why ALL Periodic Trends Stem from $Z_{\\text{eff}}$ and Shielding (Deep Conceptual Explanation)
Effective nuclear charge $Z_{\\text{eff}} = Z - S$ (actual proton pull minus inner-shell shielding $S$) explains every trend without rote memorisation:
- **Across a period** (left $\\to$ right): same shell ($S \\approx$ const), $Z$ rises $\\implies Z_{\\text{eff}}$ rises strongly $\\implies$ radius **decreases**, ionisation energy (IE) **increases**, electronegativity **increases**.
- **Down a group**: new principal shell added ($n$ increases) $\\implies$ electrons much farther out and better shielded $\\implies$ radius **increases**, IE **decreases**, electronegativity **decreases**.

### 2. Explaining Famous Ionisation Energy (IE) Anomalies
1. **Be ($1s^2 2s^2$) vs. B ($1s^2 2s^2 2p^1$)**: IE *drops* at B because removing a higher-energy, slightly shielded $2p$ electron is easier than breaking into the lower, penetrating $2s^2$ subshell.
2. **N ($2p^3$) vs. O ($2p^4$)**: IE *drops* at O because the 4th $2p$ electron must **pair up** inside an already occupied orbital, suffering inter-electronic repulsion (lower energy needed to eject it!).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: The successive ionisation energies ($\\text{kJ mol}^{-1}$) of a Period 3 element $X$ are:
$$\\text{IE}_1 = 578, \\quad \\text{IE}_2 = 1817, \\quad \\text{IE}_3 = 2745, \\quad \\text{IE}_4 = 11{,}577, \\quad \\text{IE}_5 = 14{,}842$$
Identify the group, identity of $X$, and its stable oxide formula.

**Step 1 — Compute the jump ratios between consecutive IEs**:
- $\\text{IE}_2 / \\text{IE}_1 = 1817 / 578 = 3.1\\times$
- $\\text{IE}_3 / \\text{IE}_2 = 2745 / 1817 = 1.5\\times$
- **$\\text{IE}_4 / \\text{IE}_3 = 11{,}577 / 2745 = 4.2\\times$** (massive jump of **$+8{,}832\\text{ kJ mol}^{-1}$**!)
- $\\text{IE}_5 / \\text{IE}_4 = 14{,}842 / 11{,}577 = 1.3\\times$

**Step 2 — Interpret the jump**:
The first **3 electrons** are removed relatively easily from the outer valence shell; removing the **4th electron** breaks into the tightly held noble-gas inner core! Therefore $X$ has **3 valence electrons** $\\implies$ **Group 13 (IIIA)**, Period 3 $\\implies$ **Aluminium (Al)**!

**Step 3 — Oxide formula**:
Al forms $\\text{Al}^{3+}$, O forms $\\text{O}^{2-}$. Balance charges (LCM = 6): $2(+3) + 3(-2) = 0 \\implies$ **$\\text{Al}_2\\text{O}_3$** (amphoteric!).

**Common Mistake**: Thinking the jump after $\\text{IE}_3$ means Group 14 — the number of valence electrons equals the number of electrons removed **BEFORE** the huge jump!
`,

  'chm101-t05': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Formal Charge & VSEPR Geometry Intuition (Deep Conceptual Explanation)
Lewis structures tell you *connectivity*; **formal charge** picks the *best* resonance structure (closest to zero, negative charge on most electronegative atom):
$$\\text{FC} = V - N_{\\text{nonbonding}} - \\frac{1}{2}N_{\\text{bonding}}$$
**VSEPR Theory**: Electron domains (bonding *regions* + lone pairs — note a double or triple bond counts as **1 domain**!) repel to stay as far apart as possible. **Lone-pair repulsion order**: $\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP}$, which compresses bond angles! (e.g. $\\text{CH}_4 = 109.5^\\circ$, $\\text{NH}_3 = 107^\\circ$, $\\text{H}_2\\text{O} = 104.5^\\circ$.)

### 2. First-Principles Step-by-Step Rule: Determining Molecular Polarity
A molecule is **polar** ($\mu_{\\text{net}} \\neq 0$) iff:
1. It contains at least one polar bond ($\\Delta\\chi \\gtrsim 0.4$), **AND**
2. Its 3D bond dipoles do **not** cancel by symmetry!
(e.g. $\\text{CO}_2$ and $\\text{CCl}_4$ have polar bonds yet are **non-polar** molecules because linear and tetrahedral symmetry cancels all dipole vectors to zero!)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Predict the Lewis structure, formal charges, hybridisation, electron geometry, molecular shape, bond angle, and polarity of $\\text{SF}_4$ and $\\text{XeF}_2$.

#### $\\text{SF}_4$
- **Step 1 — Total valence electrons**: $S(6) + 4\\times F(7) = 34\\text{ e}^-$.
- **Step 2 — Bonds & octets**: 4 single S–F bonds ($8\\text{ e}^-$) + 3 lone pairs on each F ($24\\text{ e}^-$) = $32\\text{ e}^-$. Place leftover **$2\\text{ e}^-$ (1 lone pair)** on central S.
- **Step 3 — Formal charges**: S: $6 - 2 - \\frac{1}{2}(8) = 0$; each F: $7 - 6 - \\frac{1}{2}(2) = 0$ ✓
- **Step 4 — VSEPR**: $4$ bonding + $1$ lone pair = **$5$ domains** $\\implies$ **trigonal bipyramidal** electron geometry ($sp^3 d$). Put lone pair in an **equatorial** position (only two $90^\\circ$ repulsions instead of three!).
- **Result**: Shape = **see-saw**, angles $< 90^\\circ$ and $< 120^\\circ$, **polar** (asymmetric!).

#### $\\text{XeF}_2$
- Total valence e$^-$: $8 + 2(7) = 22\\text{ e}^- \\implies 2$ bonds + $3$ lone pairs on Xe ($5$ domains, $sp^3 d$).
- All 3 lone pairs sit equatorially at $120^\\circ$ around the waist; both F atoms sit axially at $180^\\circ$.
- **Result**: Shape = **linear**, angle = **$180^\\circ$**, **non-polar** (dipoles cancel completely!).

**Common Mistake**: Putting the lone pair in an **axial** site of a trigonal bipyramid (gives severe $90^\\circ$ repulsions!) or counting $\\text{SF}_4$ as tetrahedral!
`,

  'chm101-t06': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. The Mole Bridge & Limiting Reagent Rule (Deep Conceptual Explanation)
The **mole** ($n$) is the universal currency connecting mass ($n = m/M$), particles ($n = N/N_A$), solution volume ($n = CV$), and ideal gas volume ($n = PV/RT$).
**Limiting reagent rule**: The reactant with the **smallest mass** is *NOT* necessarily limiting! Always convert every reactant to **moles**, then divide by its **stoichiometric coefficient** ($n / \\nu$). The **smallest ratio** is the limiting reagent!

### 2. First-Principles Relationship: Empirical Formula $\\to$ Molecular Formula
Empirical formula gives the simplest integer mole ratio of atoms; molecular formula is an integer multiple $k$ of it:
$$\\text{Molecular Formula} = (\\text{Empirical Formula})_k, \\qquad k = \\frac{M_{\\text{molar}}}{M_{\\text{empirical}}}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Combustion analysis of $4.60\\text{ g}$ of an organic compound containing only C, H, and O produces $8.80\\text{ g}$ $\\text{CO}_2$ and $5.40\\text{ g}$ $\\text{H}_2\\text{O}$. Its molar mass is $46.0\\text{ g mol}^{-1}$. Determine its empirical and molecular formulas step by step. ($C = 12, H = 1, O = 16$.)

**Step 1 — Find mass and moles of Carbon from $\\text{CO}_2$ ($M = 44\\text{ g mol}^{-1}$)**:
$$n_{\\text{CO}_2} = \\frac{8.80}{44.0} = 0.200\\text{ mol} \\implies n_C = 0.200\\text{ mol} \\implies m_C = 0.200 \\times 12.0 = 2.40\\text{ g}$$

**Step 2 — Find mass and moles of Hydrogen from $\\text{H}_2\\text{O}$ ($M = 18\\text{ g mol}^{-1}$; 2 H per water!)**:
$$n_{\\text{H}_2\\text{O}} = \\frac{5.40}{18.0} = 0.300\\text{ mol} \\implies n_H = 2(0.300) = 0.600\\text{ mol} \\implies m_H = 0.600 \\times 1.0 = 0.60\\text{ g}$$

**Step 3 — Find mass and moles of Oxygen by difference**:
$$m_O = m_{\\text{sample}} - (m_C + m_H) = 4.60 - (2.40 + 0.60) = 1.60\\text{ g}$$
$$n_O = \\frac{1.60}{16.0} = 0.100\\text{ mol}$$

**Step 4 — Divide all moles by the smallest ($0.100$)**:
- C: $0.200 / 0.100 = 2$
- H: $0.600 / 0.100 = 6$
- O: $0.100 / 0.100 = 1$
**Empirical Formula**: $\\text{C}_2\\text{H}_6\\text{O}$ ($M_{\\text{emp}} = 24 + 6 + 16 = 46.0\\text{ g mol}^{-1}$).

**Step 5 — Molecular Formula**:
$$k = \\frac{46.0}{46.0} = 1 \\implies \\textbf{Molecular Formula: } \\text{C}_2\\text{H}_6\\text{O}$$

**Common Mistake**: Writing $n_H = n_{\\text{H}_2\\text{O}}$ instead of **$2 \\times n_{\\text{H}_2\\text{O}}$** — every mole of water contains *two* moles of hydrogen atoms!
`,

  'chm101-t07': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Molecular vs. Complete Ionic vs. Net Ionic Equations (Deep Conceptual Explanation)
In aqueous reactions, strong electrolytes dissociate completely into ions. **Spectator ions** appear unchanged on both sides and do not participate in the chemistry — cancelling them yields the **net ionic equation** (which must balance **both atoms AND total charge**!).
For example, *every* strong acid + strong base neutralisation shares the exact same net ionic equation:
$$\\text{H}^+(aq) + \\text{OH}^-(aq) \\longrightarrow \\text{H}_2\\text{O}(l)$$

### 2. Step-by-Step Limiting Reagent & Percentage Yield Method
1. Write and balance the chemical equation.
2. Convert **all** given amounts to moles.
3. Compute $n / \\nu$ for each reactant; smallest value identifies the **limiting reagent (LR)**.
4. Compute **theoretical yield** strictly from the LR's moles.
5. Percentage yield $= \\frac{\\text{Actual Yield}}{\\text{Theoretical Yield}} \\times 100\\%$ (always $\\le 100\\%$; $>100\\%$ indicates wet/impure product!).

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: $10.8\\text{ g}$ of $\\text{Al}$ ($M = 27.0$) reacts with $36.5\\text{ g}$ of $\\text{HCl}$ ($M = 36.5$):
$$2\\text{Al}(s) + 6\\text{HCl}(aq) \\longrightarrow 2\\text{AlCl}_3(aq) + 3\\text{H}_2(g)$$
If $0.45\\text{ mol}$ of $\\text{H}_2$ is actually collected, find the limiting reagent, excess left over, theoretical $\\text{H}_2$ yield, and percentage yield.

**Step 1 — Convert reactants to moles**:
- $n_{\\text{Al}} = \\frac{10.8}{27.0} = 0.400\\text{ mol}$
- $n_{\\text{HCl}} = \\frac{36.5}{36.5} = 1.000\\text{ mol}$

**Step 2 — Compare $n / \\nu$ ratios to find LR**:
- Al: $0.400 / 2 = 0.200$
- HCl: $1.000 / 6 = 0.1667$ (**smaller $\\implies$ $\\text{HCl}$ is limiting!**)

**Step 3 — Excess Al remaining**:
Al consumed $= 1.000 \\times \\frac{2}{6} = 0.3333\\text{ mol}$.
Al remaining $= 0.400 - 0.3333 = 0.0667\\text{ mol} = 0.0667 \\times 27.0 = 1.80\\text{ g}$.

**Step 4 — Theoretical $\\text{H}_2$ yield & % yield**:
$$n_{\\text{H}_2,\\text{theo}} = 1.000\\text{ mol HCl} \\times \\frac{3\\text{ mol H}_2}{6\\text{ mol HCl}} = 0.500\\text{ mol H}_2$$
$$\\%\\text{ yield} = \\frac{0.45}{0.500} \\times 100\\% = 90.0\\%$$

**Common Mistake**: Naming Al as limiting just because $0.400 < 1.000$ without dividing by the coefficients $2$ and $6$!
`,

  'chm101-t08': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Intermolecular Forces & Phase Diagrams (Deep Conceptual Explanation)
Order of intermolecular forces (for similar molar masses): **H-bonding** (H bonded directly to N, O, or F) $>$ **Dipole–Dipole** $>$ **London Dispersion** (increases with molar mass / surface area).
Stronger IMFs $\\implies$ higher boiling point, higher $\\Delta H_{\\text{vap}}$, higher viscosity, **lower** vapour pressure!

### 2. First-Principles Derivation: Clausius–Clapeyron Equation
At liquid–vapour equilibrium, the chemical potential (molar Gibbs energy) of both phases is equal ($dG_l = dG_g$), giving the Clapeyron slope:
$$\\frac{dP}{dT} = \\frac{\\Delta H_{\\text{vap}}}{T(V_g - V_l)}$$
For vapour far below the critical point, $V_g \\gg V_l$ and $V_g \\approx \\frac{RT}{P}$ (ideal gas):
$$\\frac{dP}{dT} \\approx \\frac{P\\,\\Delta H_{\\text{vap}}}{RT^2} \\implies \\frac{dP}{P} = \\frac{\\Delta H_{\\text{vap}}}{R}\\frac{dT}{T^2}$$
Integrate from $(T_1, P_1)$ to $(T_2, P_2)$ (assuming constant $\\Delta H_{\\text{vap}}$):
$$\\int_{P_1}^{P_2} \\frac{dP}{P} = \\frac{\\Delta H_{\\text{vap}}}{R}\\int_{T_1}^{T_2} T^{-2}\\,dT$$
$$\\ln\\!\\left(\\frac{P_2}{P_1}\\right) = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right) = \\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: Water has $\\Delta H_{\\text{vap}} = 40.7\\text{ kJ mol}^{-1}$ and boils at $T_1 = 100^\\circ\\text{C}$ ($P_1 = 1.00\\text{ atm}$). Estimate its vapour pressure at $T_2 = 80^\\circ\\text{C}$ ($R = 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$).

**Step 1 — Convert $\\Delta H_{\\text{vap}}$ to $\\text{J mol}^{-1}$ and temperatures to Kelvin**:
- $\\Delta H_{\\text{vap}} = 40{,}700\\text{ J mol}^{-1}$
- $T_1 = 373.15\\text{ K}$, $T_2 = 353.15\\text{ K}$

**Step 2 — Evaluate $\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$**:
$$\\frac{1}{373.15} - \\frac{1}{353.15} = 0.0026799 - 0.0028317 = -1.518 \\times 10^{-4}\\text{ K}^{-1}$$

**Step 3 — Compute $\\ln(P_2/P_1)$ and exponentiate**:
$$\\ln\\!\\left(\\frac{P_2}{1.00}\\right) = \\frac{40{,}700}{8.314}(-1.518 \\times 10^{-4}) = (4895.4)(-1.518 \\times 10^{-4}) = -0.7431$$
$$P_2 = e^{-0.7431} = 0.476\\text{ atm} \\quad (\\approx 362\\text{ mmHg})$$
Sanity check: Lower temperature ($80^\\circ\\text{C} < 100^\\circ\\text{C}$) gives lower vapour pressure ($0.476\\text{ atm} < 1.00\\text{ atm}$) ✓

**Common Mistake**: Leaving $\\Delta H_{\\text{vap}}$ in $\\text{kJ mol}^{-1}$ ($40.7$) while $R$ is in $\\text{J mol}^{-1}\\text{ K}^{-1}$ ($8.314$) — a $1000\\times$ unit mismatch!
`,

  'chm101-t09': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Dalton's Partial Pressures & Graham's Law (Deep Conceptual Explanation)
In a mixture of non-reacting ideal gases, each gas exerts pressure independently as if alone:
$$P_i = X_i P_{\\text{total}}, \\qquad X_i = \\frac{n_i}{n_{\\text{total}}}, \\qquad \\sum P_i = P_{\\text{total}}$$
When collecting gas **over water**, always subtract water vapour pressure: $P_{\\text{dry gas}} = P_{\\text{atm}} - P_{\\text{H}_2\\text{O}}$!

### 2. First-Principles Derivation: Graham's Law of Effusion
At equal temperature $T$, all ideal gases share the **same average molecular kinetic energy**:
$$\\frac{1}{2}m_1 v_1^2 = \\frac{1}{2}m_2 v_2^2 \\implies \\frac{v_1^2}{v_2^2} = \\frac{m_2}{m_1} = \\frac{M_2}{M_1}$$
Since effusion rate $r \\propto v$:
$$\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}} = \\sqrt{\\frac{\\rho_2}{\\rho_1}}$$
(Lighter gases escape faster! And in terms of **time $t$** for equal moles: $\\frac{t_1}{t_2} = \\sqrt{\\frac{M_1}{M_2}}$.)

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: $100\\text{ cm}^3$ of $\\text{O}_2$ ($M = 32$) takes $40\\text{ s}$ to effuse through a pinhole. An equal volume of unknown gas $X$ takes $50\\text{ s}$ under identical conditions. Find molar mass $M_X$.

**Step 1 — Write rate ratio in terms of times**:
Rate $r = V / t$, so $\\frac{r_{\\text{O}_2}}{r_X} = \\frac{t_X}{t_{\\text{O}_2}} = \\frac{50}{40} = 1.25$.

**Step 2 — Apply Graham's Law**:
$$\\frac{t_X}{t_{\\text{O}_2}} = \\sqrt{\\frac{M_X}{M_{\\text{O}_2}}} \\implies 1.25 = \\sqrt{\\frac{M_X}{32}}$$

**Step 3 — Square both sides and solve for $M_X$**:
$$(1.25)^2 = \\frac{M_X}{32} \\implies 1.5625 = \\frac{M_X}{32} \\implies M_X = 32 \\times 1.5625 = 50.0\\text{ g mol}^{-1}$$

**Sanity check**: Gas $X$ takes *longer* ($50\\text{ s} > 40\\text{ s}$), so it must be *heavier* ($50 > 32$) ✓

**Common Mistake**: Inverting the time ratio and getting $M_X = 32(0.8)^2 = 20.5$ (lighter gas somehow travelling slower!).
`,

  'chm101-t10': `
---

## Expanded Conceptual Guide, First-Principles Derivations & Step-by-Step Worked Examples

### 1. Rate Laws Come From Experiment — Never Stoichiometry (Deep Conceptual Explanation)
For $aA + bB \\to \\text{products}$, the rate law is $\\text{rate} = k[A]^m[B]^n$. The orders $m, n$ are determined **only by experiment** (or an elementary single-step mechanism). Only a **catalyst** lowers activation energy $E_a$ (without changing $\\Delta H$!) and speeds up **both** forward and reverse reactions equally.

### 2. First-Principles Derivation: Integrated Rate Laws & Half-Lives
1. **Zero order** ($-\\frac{d[A]}{dt} = k$): Integrate $\\int_{[A]_0}^{[A]} d[A] = -\\int_0^t k\\,dt$:
   $$[A]_t = [A]_0 - kt, \\qquad t_{1/2} = \\frac{[A]_0}{2k}$$
2. **First order** ($-\\frac{d[A]}{dt} = k[A]$): Separate variables $\\frac{d[A]}{[A]} = -k\\,dt$ and integrate:
   $$\\ln[A]_t - \\ln[A]_0 = -kt \\implies \\ln\\!\\left(\\frac{[A]_0}{[A]_t}\\right) = kt$$
   Set $[A]_t = \\frac{1}{2}[A]_0$:
   $$t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.693}{k} \\quad (\\text{independent of } [A]_0!)$$
3. **Second order** ($-\\frac{d[A]}{dt} = k[A]^2$): Integrate $[A]^{-2}\\,d[A] = -k\\,dt$:
   $$\\frac{1}{[A]_t} - \\frac{1}{[A]_0} = kt, \\qquad t_{1/2} = \\frac{1}{k[A]_0}$$

### 3. Fully Annotated Step-by-Step Worked Example
**Problem**: A first-order reaction has $t_{1/2} = 20.0\\text{ min}$. (a) Find rate constant $k$. (b) How long until **$87.5\\%$** of reactant has decomposed? (c) For $E_a = 50\\text{ kJ mol}^{-1}$, by what factor does $k$ increase from $300\\text{ K}$ to $310\\text{ K}$?

#### Part (a)
$$k = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.6931}{20.0} = 0.03466\\text{ min}^{-1}$$

#### Part (b) — Remaining fraction after $87.5\\%$ decomposes
Remaining $= 100\\% - 87.5\\% = 12.5\\% = 0.125 = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3$.
- Fast half-life check: 3 half-lives $= 3 \\times 20.0 = 60.0\\text{ min}$!
- Exact integrated law check: $t = \\frac{\\ln(1/0.125)}{k} = \\frac{\\ln 8}{0.03466} = \\frac{2.0794}{0.03466} = 60.0\\text{ min}$ ✓

#### Part (c) — Arrhenius two-point equation
$$\\ln\\!\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) = \\frac{50{,}000}{8.314}\\left(\\frac{1}{300} - \\frac{1}{310}\\right) = 6014(1.075 \\times 10^{-4}) = 0.6467$$
$$\\frac{k_2}{k_1} = e^{0.6467} = 1.91 \\approx 2\\times \\text{ faster for a } 10\\text{ K rise!}$$

**Common Mistake**: Plugging **percentage reacted** ($87.5\\%$) as $[A]_t$ instead of **percentage remaining** ($12.5\\%$)!
`,
};
