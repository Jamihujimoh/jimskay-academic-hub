import type { DeepTopicNote } from './mth101_part1';

export const CHM101_DEEP_PART3: Record<string, DeepTopicNote> = {
  'chm101-t15': {
    estimatedMinutes: 55,
    objectives: [
      'Interconvert molarity ($M$), molality ($m$), mole fraction ($x$), ppm, and mass percentage using solution density.',
      'Apply dilution ($M_1 V_1 = M_2 V_2$) and mixing equations accurately.',
      'Solve colligative property calculations (Raoult’s law, $\\Delta T_b$, $\\Delta T_f$, osmotic pressure $\\Pi$) including the van ’t Hoff factor $i$.',
      'Explain solubility principles ("like dissolves like", Henry’s law for gases, temperature effects).',
    ],
    fullNoteMarkdown: `## 1. Concentration Units & Conversion Relations
| Unit | Formula | Temperature Dependent? | Best Use |
| :--- | :--- | :---: | :--- |
| **Molarity ($M$)** | $\\dfrac{n_{\\text{solute}}}{V_{\\text{solution (L)}}}$ | **Yes** ($V$ changes with $T$) | Titrations & lab prep |
| **Molality ($m$)** | $\\dfrac{n_{\\text{solute}}}{m_{\\text{solvent (kg)}}}$ | No | Colligative properties ($\\Delta T_b, \\Delta T_f$) |
| **Mole Fraction ($x_i$)** | $\\dfrac{n_i}{\\sum n_j}$ | No | Raoult’s & Dalton’s laws |
| **Mass %** | $\\dfrac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 100\\%$ | No | Commercial reagents |
| **ppm** | $\\dfrac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 10^6$ ($\\approx \\text{mg L}^{-1}$ aq) | Negligible | Trace analysis |

## 2. Solubility & Colligative Properties
- **Henry’s Law (gas in liquid):** $C_g = k_H P_g$ (solubility increases with $P$, decreases with rising $T$!).
- **Colligative Properties** depend ONLY on the **number** of solute particles, scaled by the **van ’t Hoff factor $i$** (ideal $i = 1$ for non-electrolytes; $i = 2$ for $\\ce{NaCl}$; $i = 3$ for $\\ce{CaCl2, Na2SO4}$):
  - **Vapour-pressure lowering (Raoult’s Law):** $P_{\\text{soln}} = x_{\\text{solvent}} P_{\\text{solvent}}^\\circ$
  - **Boiling-point elevation:** $\\Delta T_b = i\\,K_b\\,m$ *(water: $K_b = 0.512\\,^\\circ\\text{C kg mol}^{-1}$)*
  - **Freezing-point depression:** $\\Delta T_f = i\\,K_f\\,m$ *(water: $K_f = 1.86\\,^\\circ\\text{C kg mol}^{-1}$)*
  - **Osmotic pressure:** $\\Pi = iMRT$ *(ideal for determining high molar masses of proteins/polymers!)*

## 3. Worked Examples

### Worked Example 1 — Converting Commercial Mass% to Molarity & Molality
**Problem:** Concentrated sulfuric acid is $98.0\\%$ $\\ce{H2SO4}$ by mass ($M = 98.08$) with density $\\rho = 1.84\\,\\text{g mL}^{-1}$. Calculate (a) its molarity, (b) its molality, and (c) the volume needed to prepare $500.0\\,\\text{mL}$ of $2.00\\,\\text{M H2SO4}$.

**Solution:**
Take a $1.000\\,\\text{L}$ ($1000\\,\\text{mL}$) basis: $m_{\\text{soln}} = 1840\\,\\text{g}$.
- $m(\\ce{H2SO4}) = 0.980 \\times 1840 = 1803.2\\,\\text{g} \\implies n = 1803.2/98.08 = 18.385\\,\\text{mol}$.
- $m(\\ce{H2O}) = 1840 - 1803.2 = 36.8\\,\\text{g} = 0.0368\\,\\text{kg}$.
- **(a) Molarity:** $M = 18.385 / 1.000 = \\mathbf{18.4\\,\\text{M}}$.
- **(b) Molality:** $m = 18.385 / 0.0368 = \\mathbf{500\\,\\text{mol kg}^{-1}}$ *(note how huge $m$ is when solvent is tiny!)*.
- **(c) Dilution:** $V_1 = \\dfrac{M_2 V_2}{M_1} = \\dfrac{2.00 \\times 500.0}{18.385} = \\mathbf{54.4\\,\\text{mL}}$ *(ALWAYS add acid slowly to water, never water to acid!)*.

### Worked Example 2 — Osmotic Pressure & Protein Molar Mass
**Problem:** Dissolving $1.25\\,\\text{g}$ of a non-electrolyte protein in $250.0\\,\\text{mL}$ of water at $25\\,^\\circ\\text{C}$ yields an osmotic pressure of $3.80\\,\\text{mmHg}$. Compute the molar mass of the protein. (Also compare $\\Delta T_f$!)

**Solution:**
1. Convert $\\Pi$ to atm: $\\Pi = 3.80 / 760 = 5.00 \\times 10^{-3}\\,\\text{atm}$.
2. Molarity:
   $$M = \\frac{\\Pi}{RT} = \\frac{5.00\\times 10^{-3}}{(0.08206)(298.15)} = 2.044 \\times 10^{-4}\\,\\text{mol L}^{-1}$$
3. Moles in $0.2500\\,\\text{L}$: $n = (2.044\\times 10^{-4})(0.2500) = 5.109 \\times 10^{-5}\\,\\text{mol}$.
4. Molar mass: $M = \\dfrac{1.25}{5.109\\times 10^{-5}} = \\mathbf{2.45 \\times 10^4\\,\\text{g mol}^{-1}}$.
*(By contrast, $\\Delta T_f \\approx 3.8\\times 10^{-4}\\,^\\circ\\text{C}$ — almost impossible to measure accurately!)*

### Worked Example 3 — Freezing Point Depression with Electrolytes
**Problem:** Find the freezing point of a solution containing $22.2\\,\\text{g}$ of $\\ce{CaCl2}$ ($M=110.98$, assume $i = 2.60$ accounting for ion pairing) in $400.0\\,\\text{g}$ of water.

**Solution:**
- $n = 22.2/110.98 = 0.2000\\,\\text{mol}$; $m = 0.2000 / 0.4000 = 0.500\\,\\text{mol kg}^{-1}$.
- $\\Delta T_f = i K_f m = (2.60)(1.86)(0.500) = 2.42\\,^\\circ\\text{C}$.
- Freezing point: $T_f = 0.00 - 2.42 = \\mathbf{-2.42\\,^\\circ\\text{C}}$.

## 4. Common Mistakes & Exam Traps
1. **Using kg of *solution* in molality:** Denominator of $m$ is kg of **pure solvent only**.
2. **Forgetting to subtract $\\Delta T_f$ or add $\\Delta T_b$:** A solution freezes **lower** and boils **higher** than the pure solvent.
3. **Ignoring $i$ for ionic solutes:** $\\ce{NaCl}$ ($i \\approx 2$) lowers $T_f$ nearly twice as much as glucose ($i = 1$) at equal molality.

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A solution of $2.00\\,\\text{g}$ unknown non-electrolyte in $50.0\\,\\text{g}$ benzene ($K_f = 5.12$, $T_f^\\circ = 5.50\\,^\\circ\\text{C}$) freezes at $4.18\\,^\\circ\\text{C}$. Find $M$.
   - *Solution:* $\\Delta T_f = 1.32\\,^\\circ\\text{C} \\implies m = 1.32/5.12 = 0.2578\\,\\text{mol kg}^{-1}$. $n = 0.2578 \\times 0.0500 = 0.01289\\,\\text{mol} \\implies M = 2.00/0.01289 = \\mathbf{155\\,\\text{g mol}^{-1}}$.
2. **Exercise 2:** Two liquids A ($P_A^\\circ = 80\\,\\text{mmHg}$) and B ($P_B^\\circ = 120\\,\\text{mmHg}$) form an ideal solution with $x_A = 0.40$. Find $P_{\\text{total}}$ and vapour mole fraction $y_A$.
   - *Solution:* $P_A = 32, P_B = 72 \\implies P_{\\text{total}} = \\mathbf{104\\,\\text{mmHg}}$; $y_A = 32/104 = \\mathbf{0.308}$.`,
    keyEquations: [
      { label: 'Dilution Equation', expression: 'M_1 V_1 = M_2 V_2' },
      { label: 'Boiling / Freezing Shifts', expression: '\\Delta T_b = iK_b m, \\quad \\Delta T_f = iK_f m' },
      { label: 'Osmotic Pressure', expression: '\\Pi = iMRT' },
      { label: 'Raoult’s Law', expression: 'P_i = x_i P_i^\\circ' },
    ],
    examTips: [
      'Always state your basis ($1.00\\,\\text{L}$ for $M\\to m$, $100\\,\\text{g}$ for $\\%\\to M$) at the top of concentration-conversion solutions.',
      'Real ionic van ’t Hoff factors are slightly less than ideal integer counts because of Debye–Hückel ion pairing.',
      'Osmotic pressure is the gold standard method for polymer and protein molar masses because small $M$ still gives large measurable $\\Pi$.',
    ],
  },

  'chm101-t16': {
    estimatedMinutes: 65,
    objectives: [
      'Construct and interpret galvanic (voltaic) cell diagrams, predicting anode, cathode, electron flow, and salt-bridge ion migration.',
      'Calculate $E_{\\text{cell}}^\\circ$, $\\Delta G^\\circ$, and $K$ from standard reduction potential tables.',
      'Apply the Nernst equation for non-standard conditions and concentration cells.',
      'Solve quantitative Faraday’s Laws of Electrolysis problems (mass deposited, gas volume, time, current).',
    ],
    fullNoteMarkdown: `## 1. Galvanic Cells vs. Electrolytic Cells
- **AN OX / RED CAT:** **Oxidation always occurs at the Anode**; **Reduction always occurs at the Cathode** (in BOTH cell types!).
- **Galvanic (Voltaic):** spontaneous ($\\Delta G < 0, E_{\\text{cell}} > 0$); Anode is $(-)$, Cathode is $(+)$.
- **Electrolytic:** non-spontaneous driven by DC power; Anode is $(+)$, Cathode is $(-)$.
- **Cell Notation:** $\\text{Anode } | \\text{ Anode solution } || \\text{ Cathode solution } | \\text{ Cathode}$ ($||$ = salt bridge; cations migrate $\\to$ cathode, anions $\\to$ anode).

## 2. Core Electrochemical Equations
- **Standard Cell Potential** *(NEVER multiply $E^\\circ$ by stoichiometric coefficients — it is intensive!)*:
$$E_{\\text{cell}}^\\circ = E_{\\text{cathode}}^\\circ - E_{\\text{anode}}^\\circ$$
- **Thermodynamic Links** ($F = 96{,}485\\,\\text{C mol}^{-1}\\,e^-$):
$$\\Delta G^\\circ = -nFE_{\\text{cell}}^\\circ = -RT\\ln K$$
- **Nernst Equation** (at $298.15\\,\\text{K}$):
$$E_{\\text{cell}} = E_{\\text{cell}}^\\circ - \\frac{RT}{nF}\\ln Q = E_{\\text{cell}}^\\circ - \\frac{0.0592\\,\\text{V}}{n}\\log_{10} Q$$
- **Faraday’s Laws of Electrolysis:**
$$Q = It, \\qquad n_{e^-} = \\frac{It}{F}, \\qquad m = \\frac{M \\cdot I \\cdot t}{n \\cdot F}$$

## 3. Worked Examples

### Worked Example 1 — Complete Galvanic Cell Analysis & $K_{\\text{eq}}$
**Problem:** Given $E^\\circ(\\ce{Ag^+/Ag}) = +0.80\\,\\text{V}$ and $E^\\circ(\\ce{Cu^{2+}/Cu}) = +0.34\\,\\text{V}$:
(a) Write the balanced cell reaction and standard notation; (b) compute $E_{\\text{cell}}^\\circ$, $\\Delta G^\\circ$, and $K$ at $298\\,\\text{K}$.

**Solution:**
- **(a)** Higher $E^\\circ$ is reduced (**Ag cathode**); lower $E^\\circ$ is oxidised (**Cu anode**).
  $$\\ce{Cu(s) + 2Ag^+(aq) -> Cu^{2+}(aq) + 2Ag(s)} \\quad (n = 2\\,\\text{mol}\\,e^-)$$
  Notation: **$\\ce{Cu(s) | Cu^{2+}(1\\,M) || Ag^+(1\\,M) | Ag(s)}$**.
- **(b)** $E_{\\text{cell}}^\\circ = +0.80 - (+0.34) = \\mathbf{+0.46\\,\\text{V}}$ *(do NOT double $+0.80$!)*.
  $$\\Delta G^\\circ = -(2)(96{,}485)(0.46) = -88{,}766\\,\\text{J} = \\mathbf{-88.8\\,\\text{kJ mol}^{-1}}$$
  $$\\log_{10} K = \\frac{nE_{\\text{cell}}^\\circ}{0.0592} = \\frac{2(0.46)}{0.0592} = 15.54 \\implies K = \\mathbf{3.5 \\times 10^{15}}$$

### Worked Example 2 — Nernst Equation Under Non-Standard Conditions
**Problem:** For the cell above at $298\\,\\text{K}$, calculate $E_{\\text{cell}}$ when $[\\ce{Cu^{2+}}] = 0.50\\,\\text{M}$ and $[\\ce{Ag^+}] = 0.010\\,\\text{M}$.

**Solution:**
Pure solids excluded: $Q = \\dfrac{[\\ce{Cu^{2+}}]}{[\\ce{Ag^+}]^2} = \\dfrac{0.50}{(0.010)^2} = 5.0 \\times 10^3$.
$$E_{\\text{cell}} = 0.46 - \\frac{0.0592}{2}\\log_{10}(5.0\\times 10^3) = 0.46 - (0.0296)(3.699) = 0.46 - 0.109 = \\mathbf{+0.35\\,\\text{V}}$$

### Worked Example 3 — Faraday’s Laws Electroplating & Series Cells
**Problem:** A constant current of $2.50\\,\\text{A}$ passes for $45.0\\,\\text{minutes}$ through aqueous $\\ce{CuSO4}$ ($M_{\\text{Cu}} = 63.546$) connected in series with a cell depositing $\\ce{Ag}$ ($M_{\\text{Ag}} = 107.87$) from $\\ce{AgNO3}$. Compute the masses of Cu and Ag deposited, plus the volume of $\\ce{O2}$ (STP) evolved at the inert Pt anode of the $\\ce{CuSO4}$ cell.

**Solution:**
1. $t = 45.0 \\times 60 = 2700\\,\\text{s} \\implies Q = 2.50 \\times 2700 = 6750\\,\\text{C}$.
2. Moles of electrons: $n_{e^-} = \\dfrac{6750}{96{,}485} = 0.06996\\,\\text{mol}\\,e^-$.
3. **Copper** ($\\ce{Cu^{2+} + 2e^- -> Cu}$, $n=2$):
   $$m_{\\text{Cu}} = \\frac{0.06996}{2} \\times 63.546 = \\mathbf{2.22\\,\\text{g}}$$
4. **Silver** ($\\ce{Ag^+ + e^- -> Ag}$, $n=1$):
   $$m_{\\text{Ag}} = 0.06996 \\times 107.87 = \\mathbf{7.55\\,\\text{g}}$$
5. **Oxygen** ($\\ce{2H2O -> O2 + 4H^+ + 4e^-}$, $n=4$):
   $$n_{\\text{O}_2} = \\frac{0.06996}{4} = 0.01749\\,\\text{mol} \\implies V_{\\text{STP}} = 0.01749 \\times 22.414 = \\mathbf{0.392\\,\\text{L}} = 392\\,\\text{mL}$$

## 4. Common Mistakes & Exam Traps
1. **Multiplying $E^\\circ$ by equation coefficients:** Standard potential is an **intensive** property — doubling $\\ce{Ag^+}$ keeps $E^\\circ = +0.80\\,\\text{V}$!
2. **Leaving electrolysis time in minutes/hours:** Always convert $t$ to **seconds** in $Q = It$.
3. **Reversing the sign in $E_{\\text{cell}}^\\circ$:** Always use $E_{\\text{cathode}}^\\circ - E_{\\text{anode}}^\\circ$ with *both* values taken as **reduction** potentials.

## 5. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Calculate the voltage of a $\\ce{Zn^{2+}/Zn}$ concentration cell with $[\\ce{Zn^{2+}}]_a = 1.0\\times 10^{-4}\\,\\text{M}$ and $[\\ce{Zn^{2+}}]_c = 1.0\\,\\text{M}$ at $298\\,\\text{K}$.
   - *Solution:* $E^\\circ = 0$; $E = -(0.0592/2)\\log(10^{-4}/1.0) = \\mathbf{+0.118\\,\\text{V}}$.
2. **Exercise 2:** How long (min) must $5.00\\,\\text{A}$ run to deposit $10.0\\,\\text{g}$ of $\\ce{Al}$ from molten $\\ce{Al2O3}$ ($M=26.98$, $n=3$)?
   - *Solution:* $t = \\dfrac{nFm}{MI} = \\dfrac{3(96485)(10.0)}{(26.98)(5.00)} = 21{,}457\\,\\text{s} = \\mathbf{358\\,\\text{min}}$ ($5.96\\,\\text{hr}$).`,
    keyEquations: [
      { label: 'Standard Cell Potential', expression: 'E_{\\text{cell}}^\\circ = E_{\\text{cathode}}^\\circ - E_{\\text{anode}}^\\circ' },
      { label: 'Gibbs & Equilibrium', expression: '\\Delta G^\\circ = -nFE_{\\text{cell}}^\\circ = -RT\\ln K' },
      { label: 'Nernst Equation (298 K)', expression: 'E = E^\\circ - \\frac{0.0592}{n}\\log_{10} Q' },
      { label: 'Faraday’s Law', expression: 'm = \\frac{MIt}{nF}' },
    ],
    examTips: [
      'Never multiply $E^\\circ$ values by stoichiometric coefficients when balancing half-reactions!',
      'In the Nernst equation, remember $n$ is the moles of electrons transferred per balanced cell equation.',
      'Series electrolytic cells pass the exact same total charge $Q = It$ through every cell.',
    ],
  },

  'chm101-t17': {
    estimatedMinutes: 50,
    objectives: [
      'Balance nuclear equations by conserving both mass number ($A$) and atomic number ($Z$) across $\\alpha, \\beta^-, \\beta^+, \\gamma$, and electron capture decays.',
      'Predict nuclear stability using the $N/Z$ ratio and magic numbers.',
      'Solve first-order radioactive decay and radiometric dating problems ($^{14}\\text{C}$, $^{238}\\text{U}$).',
      'Calculate mass defect, nuclear binding energy per nucleon ($\\text{MeV/nucleon}$), and compare nuclear fission vs. fusion.',
    ],
    fullNoteMarkdown: `## 1. Modes of Radioactive Decay
| Decay Type | Symbol | Change in $A$ | Change in $Z$ | Penetrating Power / Shielding |
| :--- | :---: | :---: | :---: | :--- |
| **Alpha ($\\alpha$)** | $^4_2\\text{He}$ | $-4$ | $-2$ | Low (paper / skin) |
| **Beta-minus ($\\beta^-$)** | $^0_{-1}e$ | $0$ | $+1$ | Medium (Al foil) |
| **Positron ($\\beta^+$)** | $^0_{+1}e$ | $0$ | $-1$ | Annihilates with $e^-$ ($2\\gamma$) |
| **Electron Capture (EC)** | $^0_{-1}e$ (LHS) | $0$ | $-1$ | Emits X-ray |
| **Gamma ($\\gamma$)** | $^0_0\\gamma$ | $0$ | $0$ | Very high (thick lead / concrete) |

- **Stability Belt:** Light nuclei stable at $N/Z \\approx 1.0$; heavy stable nuclei (up to $^{209}\\text{Bi}$) reach $N/Z \\approx 1.5$. Above $Z=83$ all isotopes are radioactive.
- **Nuclear Kinetics (always 1st order!):** $N_t = N_0 e^{-\\lambda t}$, $t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$, Activity $A = \\lambda N$.
- **Binding Energy:** $\\Delta m = (Z m_p + N m_n) - m_{\\text{nucleus}}$, $E_b = \\Delta m\\,c^2$ ($1\\,\\text{u} \\equiv 931.5\\,\\text{MeV}$). Peak binding energy per nucleon occurs near **$^{56}\\text{Fe}$** ($8.79\\,\\text{MeV/nucleon}$), explaining why **fission** of heavy nuclei ($>\\text{Fe}$) and **fusion** of light nuclei ($<\\text{Fe}$) are both strongly exothermic!

## 2. Worked Examples

### Worked Example 1 — Balancing Nuclear Transmutation & Decay Series
**Problem:** Complete each nuclear equation and identify the missing particle:
(a) $^{238}_{92}\\text{U} \\to \\;^{234}_{90}\\text{Th} + \\;?$ &emsp; (b) $^{14}_{6}\\text{C} \\to \\;^{14}_{7}\\text{N} + \\;?$ &emsp; (c) $^{235}_{92}\\text{U} + \\;^1_0n \\to \\;^{141}_{56}\\text{Ba} + \\;^{92}_{36}\\text{Kr} + \\;?$

**Solution:**
- **(a)** $\\Delta A = 4, \\Delta Z = 2 \\implies$ **$^4_2\\text{He}$** ($\\alpha$-particle).
- **(b)** $\\Delta A = 0, \\Delta Z = -1 \\implies$ **$^0_{-1}e$** ($\\beta^-$-particle + $\\bar{\\nu}_e$).
- **(c)** LHS: $A=236, Z=92$. RHS shown: $A=233, Z=92$. Missing: **$3\\,^1_0n$** (sustaining the chain reaction!).

### Worked Example 2 — Radiocarbon Dating
**Problem:** A wooden artifact exhibits a $^{14}\\text{C}$ activity of $9.2\\,\\text{disintegrations min}^{-1}\\,\\text{g}^{-1}$, while living wood shows $15.3\\,\\text{dpm g}^{-1}$. Given $t_{1/2}(^{14}\\text{C}) = 5730\\,\\text{yr}$, determine the age of the artifact.

**Solution:**
$$\\lambda = \\frac{\\ln 2}{5730} = 1.2097 \\times 10^{-4}\\,\\text{yr}^{-1}$$
$$t = \\frac{\\ln(A_0/A_t)}{\\lambda} = \\frac{\\ln(15.3/9.2)}{1.2097\\times 10^{-4}} = \\frac{0.5086}{1.2097\\times 10^{-4}} = \\mathbf{4204\\,\\text{years}}$$

### Worked Example 3 — Mass Defect & Binding Energy per Nucleon
**Problem:** Calculate the binding energy per nucleon (in MeV) of $^4_2\\text{He}$ (atomic mass $4.00260\\,\\text{u}$), given $m(^1_1\\text{H}) = 1.007825\\,\\text{u}$ and $m_n = 1.008665\\,\\text{u}$.

**Solution:**
*(Using $^1_1\\text{H}$ atomic mass automatically accounts for the $2$ electron masses on both sides!)*
- Mass of constituents: $2(1.007825) + 2(1.008665) = 4.032980\\,\\text{u}$.
- Mass defect: $\\Delta m = 4.032980 - 4.00260 = 0.03038\\,\\text{u}$.
- Total binding energy: $E_b = 0.03038 \\times 931.5 = 28.30\\,\\text{MeV}$.
- Per nucleon ($A=4$): $E_b / 4 = \\mathbf{7.07\\,\\text{MeV/nucleon}}$ (exceptionally high for a light nucleus — explains why $\\alpha$-particles are emitted intact!).

## 3. Common Mistakes & Exam Traps
1. **Double-counting electrons in mass defect:** If given neutral *atomic* mass, pair it with $^1_1\\text{H}$ atomic mass; if given bare *nuclear* mass, pair it with bare $m_p$.
2. **Writing $\\alpha$-decay increases $Z$:** $\\alpha$-loss decreases $Z$ by $2$ and $A$ by $4$; $\\beta^-$-decay *increases* $Z$ by $1$!
3. **Mixing time units:** $t$ and $t_{1/2}$ must share identical units (both years, both days, or both seconds).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** How many $\\alpha$ and $\\beta^-$ decays occur overall in $^{238}_{92}\\text{U} \\to \\;^{206}_{82}\\text{Pb}$?
   - *Solution:* $\\Delta A = 32 \\implies n_\\alpha = 32/4 = \\mathbf{8\\,\\alpha}$. Then $Z$ drops by $16$ to $76$, must rise $+6$ to $82 \\implies n_\\beta = \\mathbf{6\\,\\beta^-}$.
2. **Exercise 2:** What fraction of a radioisotope remains after $4$ half-lives?
   - *Solution:* $(1/2)^4 = 1/16 = \\mathbf{6.25\\%}$.`,
    keyEquations: [
      { label: 'First-Order Decay Law', expression: 'N_t = N_0 e^{-\\lambda t}, \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda}' },
      { label: 'Mass–Energy Equivalence', expression: 'E_b = \\Delta m\\,c^2 \\quad (1\\,\\text{u} = 931.5\\,\\text{MeV})' },
      { label: 'Activity', expression: 'A = \\lambda N \\quad (1\\,\\text{Bq} = 1\\,\\text{decay s}^{-1})' },
    ],
    examTips: [
      'Always verify both top numbers ($\\sum A$) and bottom numbers ($\\sum Z$) balance in nuclear equations.',
      'To count $\\alpha$ and $\\beta^-$ in a decay series: solve $\\alpha = \\Delta A/4$ FIRST, then solve $\\beta^- = 2\\alpha - \\Delta Z$.',
      'Binding energy per nucleon peaks at $^{56}\\text{Fe}$ — the thermodynamic reason fission and fusion both release energy.',
    ],
  },

  'chm101-t18': {
    estimatedMinutes: 65,
    objectives: [
      'Explain carbon’s catenation, tetravalency, and $sp^3/sp^2/sp$ hybridisation geometry and bond lengths.',
      'Identify major organic functional groups and name alkanes, alkenes, alkynes, alcohols, aldehydes, ketones, and carboxylic acids using IUPAC rules.',
      'Classify structural (chain, position, functional) and stereoisomerism ($E/Z$ geometric and $R/S$ optical chirality).',
      'Distinguish fundamental reaction mechanisms: free-radical substitution, electrophilic addition (Markovnikov), nucleophilic substitution ($S_N1/S_N2$), and elimination.',
    ],
    fullNoteMarkdown: `## 1. Hybridisation & Functional Groups
| Carbon Hybridisation | Geometry & Angle | Bond Type | Typical C–C Length | Example |
| :---: | :--- | :---: | :---: | :--- |
| **$sp^3$** | Tetrahedral ($109.5^\\circ$) | $4\\sigma$ | $154\\,\\text{pm}$ | Ethane ($\\ce{C2H6}$) |
| **$sp^2$** | Trigonal planar ($120^\\circ$) | $3\\sigma + 1\\pi$ | $134\\,\\text{pm}$ | Ethene ($\\ce{C2H4}$) |
| **$sp$** | Linear ($180^\\circ$) | $2\\sigma + 2\\pi$ | $120\\,\\text{pm}$ | Ethyne ($\\ce{C2H2}$) |

### Priority Functional Groups (Highest $\\to$ Lowest Suffix Priority)
Carboxylic acid (**-oic acid**) $>$ Ester (**-oate**) $>$ Aldehyde (**-al**) $>$ Ketone (**-one**) $>$ Alcohol (**-ol**) $>$ Amine (**-amine**) $>$ Alkene (**-ene**) / Alkyne (**-yne**) $>$ Alkane (**-ane**) *(halogens & nitro are always prefixes)*.

## 2. Isomerism Overview
- **Constitutional (Structural):** same molecular formula, different connectivity:
  - *Chain* (butane vs. 2-methylpropane), *Position* (propan-1-ol vs. propan-2-ol), *Functional* (ethanol vs. dimethyl ether, $\\ce{C2H6O}$).
- **Stereoisomers:** same connectivity, different 3D arrangement:
  - *Geometric ($cis/trans$ or $E/Z$):* restricted rotation around $\\text{C=C}$ with two different groups on each carbon (CIP atomic-number priority: high on same side = **$Z$**, opposite = **$E$**).
  - *Optical (Enantiomers):* non-superimposable mirror images with a **chiral carbon** ($4$ distinct groups); max stereoisomers $= 2^n$ ($n$ = chiral centres).

## 3. Core Reaction Classes
- **Alkanes:** Free-radical substitution ($\\ce{CH4 + Cl2 ->[h\\nu] CH3Cl + HCl}$).
- **Alkenes:** Electrophilic addition — **Markovnikov’s rule:** in adding $\\ce{HX}$ to an unsymmetrical alkene, **H adds to the carbon with more H’s** (forming the more stable $3^\\circ > 2^\\circ > 1^\\circ$ carbocation!).
- **Haloalkanes:** $S_N2$ (concerted backside attack, inversion of configuration, favoured by $1^\\circ$ substrates & strong nucleophiles) vs. $S_N1$ (2-step via planar carbocation, racemisation, favoured by $3^\\circ$ substrates & polar protic solvents).

## 4. Worked Examples

### Worked Example 1 — Complex IUPAC Naming with Multiple Substituents
**Problem:** Name $\\ce{CH3-CH(Br)-CH=CH-CH(CH3)-COOH}$ systematically and state whether it exhibits geometric and/or optical isomerism.

**Solution:**
1. **Principal functional group:** $-\\text{COOH}$ gets C-1 and suffix **-oic acid**.
2. **Parent chain:** 6 carbons containing both $-\\text{COOH}$ and $\\text{C=C}$ (**hex-3-enoic acid**).
3. **Numbering from $-\\text{COOH}$:** C-1 ($\\text{COOH}$), C-2 ($\\text{CHCH}_3$), C-3 ($\\text{CH}=$), C-4 ($=\\text{CH}$), C-5 ($\\text{CHBr}$), C-6 ($\\text{CH}_3$).
4. **Alphabetical substituents:** *5-bromo* before *2-methyl*.
5. **Full IUPAC name:** **5-bromo-2-methylhex-3-enoic acid**.
6. **Stereoisomerism:** C-2 and C-5 are both **chiral centres** ($4$ different groups each!), and $\\text{C3=C4}$ permits **$E/Z$** isomerism $\\implies$ total possible stereoisomers $= 2^3 = \\mathbf{8}$!

### Worked Example 2 — Markovnikov Addition vs. Peroxide Anti-Markovnikov
**Problem:** Predict the major organic product of reacting **propene** ($\\ce{CH3-CH=CH2}$) with: (a) $\\ce{HBr}$ alone; (b) $\\ce{HBr}$ in the presence of organic peroxides ($\\ce{ROOR}$). Explain the mechanism difference.

**Solution:**
- **(a) $\\ce{HBr}$ alone (electrophilic ionic mechanism):** Proton adds to C-1 to form the more stable **$2^\\circ$ isopropyl carbocation** ($\\ce{CH3-CH^+-CH3}$), attacked by $\\ce{Br^-}$ $\\implies$ **2-bromopropane** (Markovnikov).
- **(b) $\\ce{HBr / ROOR}$ (free-radical chain mechanism):** $\\ce{Br\\cdot}$ radical adds to C-1 to form the more stable **$2^\\circ$ carbon radical** ($\\ce{CH3-CH\\cdot-CH2Br}$), which abstracts H from $\\ce{HBr}$ $\\implies$ **1-bromopropane** (anti-Markovnikov).

### Worked Example 3 — Counting All Structural Isomers of $\\ce{C4H8O}$
**Problem:** Identify representative isomers of $\\ce{C4H8O}$ belonging to four different functional classes (Degree of Unsaturation $\\text{DoU} = \\frac{2(4)+2-8}{2} = 1$).

**Solution:**
Since $\\text{DoU} = 1$ (one $\\pi$-bond OR one ring):
1. **Aldehyde:** butanal ($\\ce{CH3CH2CH2CHO}$) or 2-methylpropanal.
2. **Ketone:** butan-2-one ($\\ce{CH3COCH2CH3}$).
3. **Cyclic ether:** tetrahydrofuran (THF, 5-membered ring).
4. **Unsaturated alcohol:** but-3-en-1-ol ($\\ce{CH2=CHCH2CH2OH}$).

## 5. Common Mistakes & Exam Traps
1. **Numbering from the wrong end:** Highest-priority functional group ($-\\text{COOH} > -\\text{CHO} > -\\text{CO}- > -\\text{OH}$) dictates C-1, even if a halogen or double bond is closer to the other end.
2. **Forgetting $2$-methyl vs. alphabetising prefixes:** *di-, tri-, sec-, tert-* are **ignored** when alphabetising substituents (*iso-* and *cyclo-* ARE included!).
3. **Assuming every $\\text{C=C}$ has $cis/trans$:** Terminal alkenes like $\\ce{CH3CH=CH2}$ have two identical H’s on C-1, so **no** geometric isomers exist.

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Compute the Degree of Unsaturation (DoU) for caffeine, $\\ce{C8H10N4O2}$.
   - *Solution:* $\\text{DoU} = \\dfrac{2C + 2 + N - H - X}{2} = \\dfrac{16 + 2 + 4 - 10}{2} = \\mathbf{6}$ ($2$ rings + $4$ double bonds!).
2. **Exercise 2:** Assign $E$ or $Z$ to $\\ce{(Br)(CH3)C=C(Cl)(F)}$.
   - *Solution:* Left carbon: $\\text{Br}$ ($Z=35$) $>$ $\\text{C}$ ($Z=6$). Right carbon: $\\text{Cl}$ ($Z=17$) $>$ $\\text{F}$ ($Z=9$). High-priority groups ($\\text{Br}$ and $\\text{Cl}$) on same side = **$Z$**; opposite = **$E$**.`,
    keyEquations: [
      { label: 'Degree of Unsaturation', expression: '\\text{DoU} = \\frac{2C + 2 + N - H - X}{2}' },
      { label: 'Max Stereoisomers', expression: 'N_{\\max} = 2^n \\quad (n = \\text{stereocentres})' },
      { label: 'Alkanes / Alkenes / Alkynes', expression: '\\ce{C_nH_{2n+2}}, \\; \\ce{C_nH_{2n}}, \\; \\ce{C_nH_{2n-2}}' },
    ],
    examTips: [
      'Always compute DoU FIRST in organic structure/isomer problems — it instantly tells you how many rings + $\\pi$ bonds exist.',
      'Check CIP priority by **atomic number ($Z$)**, NEVER by molar mass of the whole branch!',
      'Memorise the substitution dichotomy: $1^\\circ \\to S_N2$ (inversion); $3^\\circ \\to S_N1$ (racemisation).',
    ],
  },

  'chm101-t19': {
    estimatedMinutes: 60,
    objectives: [
      'Apply the Second and Third Laws of Thermodynamics to predict the sign of entropy changes ($\\Delta S^\\circ$).',
      'Compute $\\Delta G_{\\text{rxn}}^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$ and classify spontaneity across all four $(\\Delta H, \\Delta S)$ quadrants.',
      'Calculate crossover temperature $T = \\Delta H/\\Delta S$, non-standard $\\Delta G = \\Delta G^\\circ + RT\\ln Q$, and equilibrium constants $K$.',
      'Use Born–Haber cycles to calculate lattice enthalpies of ionic solids.',
    ],
    fullNoteMarkdown: `## 1. Entropy, Gibbs Free Energy & Spontaneity Matrix
- **Entropy ($S$):** thermodynamic measure of dispersal of energy / microstates ($S = k_B \\ln W$). Increases when: solid $\\to$ liquid $\\to$ gas; $\\Delta n_g > 0$; $T$ rises; dissolving/mixing occurs.
- **Second Law:** $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$ for every spontaneous process ($\\Delta S_{\\text{surr}} = -\\Delta H_{\\text{sys}}/T$).
- **Gibbs Free Energy:** $\\Delta G = \\Delta H - T\\Delta S$. (Watch units: **$\\Delta H$ is in kJ**, **$\\Delta S$ is usually in $\\text{J K}^{-1}$** — divide $\\Delta S$ by $1000$!)

| $\\Delta H$ | $\\Delta S$ | $\\Delta G = \\Delta H - T\\Delta S$ | Spontaneity |
| :---: | :---: | :--- | :--- |
| $-$ | $+$ | Always negative | **Spontaneous at all $T$** |
| $+$ | $-$ | Always positive | **Non-spontaneous at all $T$** |
| $-$ | $-$ | Negative at **low $T$** | Spontaneous below $T_c = \\Delta H/\\Delta S$ |
| $+$ | $+$ | Negative at **high $T$** | Spontaneous above $T_c = \\Delta H/\\Delta S$ |

## 2. Worked Examples

### Worked Example 1 — Crossover Temperature & Non-Standard $\\Delta G$
**Problem:** Thermal decomposition $\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$ has $\\Delta H^\\circ = +178.3\\,\\text{kJ mol}^{-1}$ and $\\Delta S^\\circ = +160.5\\,\\text{J mol}^{-1}\\text{K}^{-1}$. Calculate (a) $\\Delta G^\\circ$ at $298\\,\\text{K}$, (b) the minimum temperature for spontaneity at $P_{\\text{CO}_2} = 1\\,\\text{atm}$, and (c) $\\Delta G$ at $1000\\,\\text{K}$ if $P_{\\text{CO}_2} = 0.050\\,\\text{atm}$.

**Solution:**
- **(a)** Convert $\\Delta S^\\circ = +0.1605\\,\\text{kJ mol}^{-1}\\text{K}^{-1}$:
  $$\\Delta G^\\circ(298) = 178.3 - (298)(0.1605) = 178.3 - 47.8 = \\mathbf{+130.5\\,\\text{kJ mol}^{-1}} \\; (\\text{non-spontaneous})$$
- **(b)** Crossover ($\\Delta G^\\circ = 0$):
  $$T_c = \\frac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\frac{178.3}{0.1605} = \\mathbf{1111\\,\\text{K}} \\; (838\\,^\\circ\\text{C})$$
- **(c)** At $1000\\,\\text{K}$: $\\Delta G^\\circ(1000) = 178.3 - 1000(0.1605) = +17.8\\,\\text{kJ mol}^{-1}$.
  Non-standard correction ($Q = P_{\\text{CO}_2} = 0.050$):
  $$\\Delta G = +17.8 + (8.314\\times 10^{-3})(1000)\\ln(0.050) = 17.8 - 24.9 = \\mathbf{-7.1\\,\\text{kJ mol}^{-1}} \\; (\\text{spontaneous!})$$
  *(Explains why lime kilns sweep away $\\ce{CO2}$ to decompose limestone well below $838\\,^\\circ\\text{C}$!)*

### Worked Example 2 — Born–Haber Cycle for $\\ce{NaCl(s)}$
**Problem:** Find the lattice enthalpy $\\Delta H_{\\text{lat}}$ of $\\ce{NaCl(s)}$ ($\\ce{Na^+(g) + Cl^-(g) -> NaCl(s)}$) from:
- $\\Delta H_f^\\circ(\\ce{NaCl}) = -411\\,\\text{kJ mol}^{-1}$
- $\\Delta H_{\\text{sub}}(\\ce{Na}) = +107\\,\\text{kJ mol}^{-1}$
- $IE_1(\\ce{Na}) = +496\\,\\text{kJ mol}^{-1}$
- $D(\\ce{Cl-Cl}) = +242\\,\\text{kJ mol}^{-1}$ *(use $\\frac{1}{2}D = +121$!)*
- $EA_1(\\ce{Cl}) = -349\\,\\text{kJ mol}^{-1}$

**Solution:**
By Hess’s Law around the Born–Haber loop:
$$\\Delta H_f^\\circ = \\Delta H_{\\text{sub}} + IE_1 + \\frac{1}{2}D + EA_1 + \\Delta H_{\\text{lat}}$$
$$-411 = 107 + 496 + 121 - 349 + \\Delta H_{\\text{lat}} = 375 + \\Delta H_{\\text{lat}}$$
$$\\Delta H_{\\text{lat}} = -411 - 375 = \\mathbf{-786\\,\\text{kJ mol}^{-1}}$$

### Worked Example 3 — Predicting $K$ from $\\Delta G^\\circ$
**Problem:** Compute $K_p$ at $298\\,\\text{K}$ for $\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$ given $\\Delta G^\\circ = -141.6\\,\\text{kJ mol}^{-1}$.

**Solution:**
$$\\ln K_p = -\\frac{\\Delta G^\\circ}{RT} = -\\frac{-141{,}600}{(8.314)(298.15)} = +57.12 \\implies K_p = e^{57.12} = \\mathbf{6.4 \\times 10^{24}}$$

## 3. Common Mistakes & Exam Traps
1. **Forgetting to divide $\\Delta S$ by $1000$:** Mixing kJ with $\\text{J K}^{-1}$ destroys every single Gibbs calculation!
2. **Using full $D(\\ce{Cl-Cl})$ instead of $\\frac{1}{2}D$** when forming $1\\,\\text{mol}$ of $\\ce{NaCl}$.
3. **Confusing "spontaneous" with "fast":** $\\Delta G < 0$ is purely thermodynamic; diamond turning to graphite is spontaneous yet kinetically frozen!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Predict the sign of $\\Delta S^\\circ$ for $\\ce{2H2(g) + O2(g) -> 2H2O(l)}$.
   - *Solution:* $3\\,\\text{mol}$ gas $\\to 0\\,\\text{mol}$ gas (liquid) $\\implies \\mathbf{\\Delta S^\\circ < 0}$.
2. **Exercise 2:** A reaction has $\\Delta H^\\circ = -25.0\\,\\text{kJ}$ and $\\Delta S^\\circ = -80.0\\,\\text{J K}^{-1}$. Find $T_c$ and state where it is spontaneous.
   - *Solution:* $T_c = -25.0/(-0.0800) = \\mathbf{312.5\\,\\text{K}}$ ($39.4\\,^\\circ\\text{C}$); spontaneous **below** $312.5\\,\\text{K}$.`,
    keyEquations: [
      { label: 'Gibbs Free Energy', expression: '\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ' },
      { label: 'Non-Standard Free Energy', expression: '\\Delta G = \\Delta G^\\circ + RT\\ln Q' },
      { label: 'Crossover Temperature', expression: 'T_c = \\frac{\\Delta H^\\circ}{\\Delta S^\\circ}' },
      { label: 'Born–Haber Loop', expression: '\\Delta H_f^\\circ = \\Delta H_{\\text{sub}} + \\sum IE + \\frac{1}{2}D + \\sum EA + \\Delta H_{\\text{lat}}' },
    ],
    examTips: [
      'Always circle $\\text{kJ}$ vs $\\text{J}$ units before substituting into $\\Delta G = \\Delta H - T\\Delta S$ or $\\Delta G^\\circ = -RT\\ln K$.',
      'Thermodynamics tells you **whether** a reaction can occur; kinetics tells you **how fast**.',
      'Check the sign convention of lattice enthalpy ($\\Delta H_{\\text{lat}} < 0$ for forming the solid; $> 0$ for breaking it apart).',
    ],
  },

  'chm101-t20': {
    estimatedMinutes: 45,
    objectives: [
      'Interpret GHS hazard pictograms, Safety Data Sheets (SDS), and mandatory laboratory PPE & emergency procedures.',
      'Read analytical glassware accurately (meniscus, parallax error, tolerance/class A vs B) and select the right apparatus for each task.',
      'Apply correct laboratory techniques for dilution ("acid into water"), titration, gravimetric filtration, and waste disposal.',
      'Propagate absolute and percentage uncertainties across burette, pipette, and analytical balance measurements.',
    ],
    fullNoteMarkdown: `## 1. Laboratory Safety, GHS Hazards & Emergency Protocols
| GHS Pictogram / Class | Hazard Meaning | Storage & Safe Handling Rule |
| :--- | :--- | :--- |
| **Flammable** | Ignites easily (ethanol, acetone, hexane) | Keep from open flames; use water bath or heating mantle |
| **Corrosive** | Destroys skin, eyes, metal (conc. $\\ce{H2SO4, NaOH}$) | Handle in **fume cupboard**; **add acid to water** slowly |
| **Oxidising** | Supplies $\\ce{O2}$ / intensifies fire ($\\ce{KMnO4, HNO3, H2O2}$) | Segregate from flammables and organic reducers |
| **Toxic / Health Hazard** | Acute toxicity or carcinogenicity ($\\ce{KCN, benzene}$) | Closed containment, gloves, fume hood; wash hands |
| **Environmental Hazard** | Toxic to aquatic life ($\\ce{Hg, Pb, Cr}$ salts) | Collect in labelled heavy-metal waste — **never sink!** |

- **Golden Dilution Rule:** **AA (Always Add Acid to water)** — conc. $\\ce{H2SO4}$ hydration is strongly exothermic and dense; pouring water onto acid causes violent surface boiling and splattering.
- **Emergency Response:** Acid/base in eyes $\\to$ **eyewash station for 15 minutes continuously**; fire on clothes $\\to$ **stop, drop, roll / fire blanket** (never run!); Class B (flammable liquid) fire $\\to$ $\\ce{CO2}$ or dry-powder extinguisher (never water!).

## 2. Volumetric Glassware & Reading Precision
| Apparatus | Purpose | Typical Precision (Class A) | Key Usage Rule |
| :--- | :--- | :---: | :--- |
| **Analytical Balance** | High-accuracy mass | $\\pm 0.0001\\,\\text{g}$ | Close draft shields; weigh at room $T$ |
| **Volumetric Pipette** | Fixed exact volume transfer | $\\pm 0.03\\,\\text{mL}$ ($25\\,\\text{mL}$) | Rinse with solution; touch tip to wall (never blow out last drop unless "TD+blowout") |
| **Burette ($50\\,\\text{mL}$)** | Variable titration delivery | $\\pm 0.05\\,\\text{mL}$ (each reading $\\pm 0.02–0.05$) | Read **bottom of meniscus** at eye level to **2 decimal places** (e.g., $24.30\\,\\text{mL}$) |
| **Volumetric Flask** | Preparing standard solutions | $\\pm 0.06\\,\\text{mL}$ ($250\\,\\text{mL}$) | Dissolve in beaker first; bring bottom of meniscus to etched mark |
| **Measuring Cylinder** | Approximate volumes only | $\\pm 0.5\\,\\text{mL}$ ($50\\,\\text{mL}$) | Never use for primary titration measurements |

## 3. Uncertainty Propagation Rules
- **Addition / Subtraction** ($Q = A \\pm B$, e.g., titre $= V_{\\text{final}} - V_{\\text{initial}}$): **add absolute uncertainties**:
  $$\\Delta Q = \\Delta A + \\Delta B$$
- **Multiplication / Division** ($Q = AB/C$): **add relative / percentage uncertainties**:
  $$\\%\\,\\Delta Q = \\%\\,\\Delta A + \\%\\,\\Delta B + \\%\\,\\Delta C$$

## 4. Worked Examples

### Worked Example 1 — Complete Titration Uncertainty Budget
**Problem:** In an acid–base titration, a student records:
- Mass of primary standard $\\ce{Na2CO3}$ ($M=105.99$): $1.3250 \\pm 0.0002\\,\\text{g}$ dissolved in a $250.00 \\pm 0.06\\,\\text{mL}$ volumetric flask.
- Pipette aliquot: $25.00 \\pm 0.03\\,\\text{mL}$.
- Burette readings: initial $0.10 \\pm 0.05\\,\\text{mL}$, final $24.60 \\pm 0.05\\,\\text{mL}$.
Calculate the concentration of $\\ce{HCl}$ ($\\ce{Na2CO3 + 2HCl -> 2NaCl + H2O + CO2}$) and its **total percentage and absolute uncertainty**.

**Solution:**
1. $n(\\ce{Na2CO3})$ in flask $= 1.3250/105.99 = 0.012501\\,\\text{mol}$.
2. In $25.00\\,\\text{mL}$ aliquot: $0.0012501\\,\\text{mol}$; so $n(\\ce{HCl}) = 2 \\times 0.0012501 = 0.0025002\\,\\text{mol}$.
3. Titre volume: $V = 24.60 - 0.10 = 24.50\\,\\text{mL}$ with $\\Delta V = 0.05 + 0.05 = \\mathbf{\\pm 0.10\\,\\text{mL}}$!
4. Concentration: $c(\\ce{HCl}) = \\dfrac{0.0025002}{0.02450} = \\mathbf{0.10205\\,\\text{M}}$.
5. Percentage uncertainty budget:
   - Balance: $(0.0002/1.3250)\\times 100 = 0.015\\%$
   - Flask: $(0.06/250.00)\\times 100 = 0.024\\%$
   - Pipette: $(0.03/25.00)\\times 100 = 0.120\\%$
   - Burette: $(0.10/24.50)\\times 100 = \\mathbf{0.408\\%}$ *(largest contributor!)*
   - **Total $\\%\\,\\Delta c = 0.015 + 0.024 + 0.120 + 0.408 = 0.567\\%$**.
6. Absolute uncertainty: $0.10205 \\times 0.00567 = \\pm 0.00058 \\approx \\pm 0.0006\\,\\text{M}$.
   Report: **$\\mathbf{c(\\ce{HCl}) = 0.1021 \\pm 0.0006\\,\\text{M}}$**!

### Worked Example 2 — Diagnosing Systematic vs. Random Lab Errors
**Problem:** Explain how each procedural mistake shifts the calculated molarity of unknown $\\ce{HCl}$ titrated with standard $\\ce{NaOH}$ in the burette:
(a) Air bubble trapped below the burette tap pops out during the titration.
(b) Conical flask is rinsed with distilled water before pipetting $\\ce{HCl}$ into it (leaving drops of water).
(c) Burette is rinsed with distilled water only (not $\\ce{NaOH}$) before filling.

**Solution:**
- **(a) Higher calculated $[\\ce{HCl}]$:** Recorded titre looks artificially *larger* because part of the drop filled the air bubble rather than reacting with acid.
- **(b) NO effect:** Distilled water adds zero moles of $\\ce{H^+}$, so exact moles of $\\ce{HCl}$ delivered by the pipette remain unchanged!
- **(c) Higher calculated $[\\ce{HCl}]$:** Water dilutes the $\\ce{NaOH}$ inside the burette, forcing a *larger* titre volume to neutralise the same acid.

## 5. Common Mistakes & Exam Traps
1. **Reporting a burette reading as $24.3\\,\\text{mL}$ instead of $24.30\\,\\text{mL}$:** Always record to **2 decimal places** (ending in .00 or .05 for $0.1\\,\\text{mL}$ gradations).
2. **Forgetting to double burette uncertainty:** A titre requires **two** readings ($V_f - V_i$), so $\\Delta V = 2 \\times 0.05 = 0.10\\,\\text{mL}$.
3. **Pouring water into conc. $\\ce{H2SO4}$:** Serious exothermic splattering hazard — always add acid to water with stirring.

## 6. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** List the correct rinsing liquid immediately before use for: (a) burette, (b) pipette, (c) conical flask, (d) volumetric flask.
   - *Solution:* (a) Titrant solution; (b) Solution to be transferred; (c) Distilled water only; (d) Distilled water only.
2. **Exercise 2:** A student obtains titres of $24.10, 23.55, 23.50, 23.60\\,\\text{mL}$. Compute the concordant mean titre.
   - *Solution:* Discard rough outlier $24.10$; mean of concordant titres (within $\\pm 0.10\\,\\text{mL}$): $(23.55 + 23.50 + 23.60)/3 = \\mathbf{23.55\\,\\text{mL}}$.`,
    keyEquations: [
      { label: 'Absolute Uncertainty (Sum/Diff)', expression: '\\Delta(A \\pm B) = \\Delta A + \\Delta B' },
      { label: 'Relative Uncertainty (Prod/Quot)', expression: '\\%\\Delta\\!\\left(\\frac{AB}{C}\\right) = \\%\\Delta A + \\%\\Delta B + \\%\\Delta C' },
      { label: 'Titration Equation', expression: '\\frac{C_a V_a}{n_a} = \\frac{C_b V_b}{n_b}' },
    ],
    examTips: [
      'Memorise the rinsing rule: **burette & pipette** = rinse with their own solution; **conical & volumetric flasks** = rinse with distilled water only!',
      'To reduce percentage uncertainty in a burette titration, increase the titre volume (e.g., use a slightly more dilute titrant) so $V \\ge 20\\,\\text{mL}$.',
      'Always exclude the rough trial when calculating the mean concordant titre.',
    ],
  },
};
