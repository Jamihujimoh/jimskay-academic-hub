import type { TopicMasterySupplement } from './types';

export const CHM101_MASTERY: Record<string, TopicMasterySupplement> = {
  'chm101-t01': {
    addedMinutes: 15,
    masteryMarkdown: `

## Exam Clues & Rapid Mastery Check: Introduction to Chemistry
- **Intensive vs Extensive Clue:** If cutting a sample in half leaves the property unchanged (density, boiling point, colour, $c$, molarity), it is **INTENSIVE**; if it halves (mass, volume, moles, heat capacity, enthalpy $\\Delta H$), it is **EXTENSIVE**.
- **Significant Figures Trap:** Leading zeros (\`0.0045\`) are **never** significant ($2$ s.f.); trailing zeros *after a decimal* (\`4.500\`) **are** significant ($4$ s.f.); exact definitions (\`12 eggs\`, \`1000 m = 1 km\`) have **infinite** s.f.!`,
  },

  'chm101-t02': {
    addedMinutes: 15,
    masteryMarkdown: `

## Exam Clues & Rapid Mastery Check: Atomic Structure
- **Isotope Weighted Average Trap:** Never average mass numbers directly! Multiply each exact isotopic mass by its fractional abundance: $A_r = \\sum f_i m_i$.
- **Quantum Numbers Validity Check:** Always verify **$n \\ge 1$**, **$0 \\le l \\le n-1$**, **$-l \\le m_l \\le +l$**, **$m_s = \\pm\\frac{1}{2}$**. (Instant CBT trap: \`n=2, l=2\` is **IMPOSSIBLE**!)
- **Rydberg Line Clue:** Transitions ending at $n_1 = 1$ = **Lyman (UV)**; $n_1 = 2$ = **Balmer (visible)**; $n_1 = 3$ = **Paschen (IR)**!`,
  },

  'chm101-t03': {
    addedMinutes: 15,
    masteryMarkdown: `

## Exam Clues & Rapid Mastery Check: Electronic Configuration
- **Transition Metal Cation Trap (MOST MISSED!):** When ionizing d-block elements, remove electrons from the **HIGHEST $n$ ($4s$) FIRST**, NOT $3d$!
  - Example: $\\ce{Fe} = [\\ce{Ar}]3d^6 4s^2 \\implies \\ce{Fe^{2+}} = [\\ce{Ar}]3d^6$ (NOT $3d^4 4s^2$!).
- **Half-Filled / Fully-Filled Exceptions:** $\\ce{Cr}$ ($Z=24$) $= [\\ce{Ar}]3d^5 4s^1$; $\\ce{Cu}$ ($Z=29$) $= [\\ce{Ar}]3d^{10} 4s^1$.
- **Isoelectronic Species:** Same electron count ($\\ce{N^{3-}, O^{2-}, F^-, Na^+, Mg^{2+}, Al^{3+}}$ all have $10e^-$): **higher nuclear charge $Z \\implies$ smaller radius**!`,
  },

  'chm101-t04': {
    addedMinutes: 15,
    masteryMarkdown: `

## Exam Clues & Rapid Mastery Check: Periodic Table & Periodicity
- **First Ionization Energy Exceptions (Period 2 & 3!):**
  - Group 2 ($\\ce{Be, Mg}$, full $s^2$) **>** Group 13 ($\\ce{B, Al}$, single $p^1$)!
  - Group 15 ($\\ce{N, P}$, half-filled $p^3$) **>** Group 16 ($\\ce{O, S}$, paired electron repulsion in $p^4$)!
- **Successive IE Jump Clue:** A **massive jump** between $\\text{IE}_n$ and $\\text{IE}_{n+1}$ tells you the element has **$n$ valence electrons** (Group $n$)!`,
  },

  'chm101-t05': {
    addedMinutes: 15,
    masteryMarkdown: `

## Exam Clues & Rapid Mastery Check: Chemical Bonding
- **VSEPR Lone-Pair Repulsion Order:** $\\text{LP–LP} > \\text{LP–BP} > \\text{BP–BP}$ — each lone pair squeezes bond angles by ~$2.5^\\circ$ ($\\ce{CH4}\\;109.5^\\circ \\to \\ce{NH3}\\;107^\\circ \\to \\ce{H2O}\\;104.5^\\circ$)!
- **Polarity Check:** A molecule with polar bonds is **NON-POLAR** if completely symmetric ($\\ce{CO2, BF3, CCl4, SF6}$); **POLAR** if lone pairs break symmetry ($\\ce{H2O, NH3, SO2, SF4}$)!
- **Bond Order Shortcut:** $\\text{BO} = \\frac{1}{2}(N_b - N_a)$; higher BO $\\implies$ **shorter & stronger** bond!`,
  },

  'chm101-t06': {
    addedMinutes: 15,
    masteryMarkdown: `

## Exam Clues & Rapid Mastery Check: Mole Concept & Stoichiometry
- **Limiting Reagent Fast Test:** Divide **moles of each reactant by its balanced coefficient**! The **smallest quotient** is ALWAYS the limiting reagent (and determines theoretical yield!).
- **Hydrated Salt Trap:** For $\\ce{CuSO4.5H2O}$, molar mass MUST include **$5 \\times 18.02 = 90.10\\,\\text{g/mol}$** of water!`,
  },

  'chm101-t07': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Chemical Equations & Reactions (Net Ionic & Reaction Prediction)

### Complete Reaction Classification Matrix
| Reaction Type | Pattern | Instant Driving Force Clue |
| :--- | :--- | :--- |
| Synthesis / Combination | $A + B \\to AB$ | Single product formed |
| Decomposition | $AB \\to A + B$ | Heat ($\\Delta$), light, or electricity |
| Single Displacement | $A + BC \\to AC + B$ | Check **Activity Series** ($A$ more reactive than $B$!) |
| Double Displacement / Precipitation | $AB + CD \\to AD + CB$ | Check **Solubility Rules** for solid (s), gas (g), or $\\ce{H2O}(l)$! |
| Combustion | Fuel $+ \\ce{O2} \\to \\ce{CO2} + \\ce{H2O}$ | Always exothermic; incomplete gives $\\ce{CO}$ or $\\ce{C}$ |

### Solubility Rules Quick-Memory (**NAG SAG** = Always Soluble!)
- **N**itrates ($\\ce{NO3^-}$), **A**cetates ($\\ce{CH3COO^-}$), **G**roup 1 ($\\ce{Li^+, Na^+, K^+}$) & $\\ce{NH4^+}$
- **S**ulfates ($\\ce{SO4^{2-}}$) *(except **PMS/Ca**: $\\ce{Pb^{2+}, Ba^{2+}, Sr^{2+}, Ca^{2+}, Ag^+}$)*
- **H**alides ($\\ce{Cl^-, Br^-, I^-}$) *(except **Ag, Pb, Hg$_2^{2+}$**!)*
- **Net Ionic Rule:** Split **strong soluble aqueous electrolytes** into ions; leave **(s), (l), (g), and weak acids** intact; cancel **spectator ions**!`,
  },

  'chm101-t08': {
    addedMinutes: 15,
    masteryMarkdown: `

## Exam Clues & Rapid Mastery Check: States of Matter
- **Phase Diagram Trap:** For **water** ($\\ce{H2O}$), the solid–liquid line slopes **BACKWARD (negative slope)** because **ice is less dense than liquid water** — increasing pressure *melts* ice! (For almost every other substance like $\\ce{CO2}$, the slope is **positive**!)
- **IMF Boiling Point Ranking:** Network covalent $>$ Ionic $>$ Metallic $>$ **H-bonding** ($\\ce{H–F, H–O, H–N}$) $>$ Dipole–dipole $>$ London dispersion!`,
  },

  'chm101-t09': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Gas Laws (Graham's Effusion, Dalton & Real-Gas Traps)

### Exam Recognition Clues & Method Selector
- **Graham's Law of Diffusion / Effusion:**
  $$\\frac{r_1}{r_2} = \\frac{t_2}{t_1} = \\sqrt{\\frac{M_2}{M_1}} = \\sqrt{\\frac{\\rho_2}{\\rho_1}}$$
  *(TRAP: **Time is INVERSE** to rate — lighter gas diffuses **FASTER**, taking **LESS time**!)*
- **Mole Fraction & Partial Pressure:** $P_i = X_i P_{\\text{total}}$, where $X_i = \\frac{n_i}{n_{\\text{total}}}$.
- **Additional Worked Example (Classic Tube-Meeting Problem!):** $\\ce{NH3}$ ($M=17$) and $\\ce{HCl}$ ($M=36.5$) diffuse from opposite ends of a $100\\,\\text{cm}$ glass tube. Where do white $\\ce{NH4Cl}$ fumes appear?
  - $\\frac{d_{\\ce{NH3}}}{d_{\\ce{HCl}}} = \\sqrt{\\frac{36.5}{17}} = \\sqrt{2.147} = 1.465$.
  - With $d_{\\ce{NH3}} + d_{\\ce{HCl}} = 100$: $d_{\\ce{NH3}} = \\frac{1.465}{2.465}\\times 100 = \\mathbf{59.4\\,\\text{cm}}$ from the $\\ce{NH3}$ end (closer to the heavier $\\ce{HCl}$ end!).`,
  },

  'chm101-t10': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Chemical Kinetics (Integrated Rate Laws, Half-Life & Arrhenius)

### Complete 0th, 1st & 2nd Order Master Table (Guaranteed Exam Question!)
| Order | Differential Rate Law | Integrated Form (Linear Plot!) | Slope | Half-Life $t_{1/2}$ | Unit of $k$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **0th** | $r = k$ | $[A] = [A]_0 - kt$ ($[A]$ vs $t$) | $-k$ | $\\dfrac{[A]_0}{2k}$ | $\\text{M s}^{-1}$ |
| **1st** | $r = k[A]$ | $\\ln[A] = \\ln[A]_0 - kt$ ($\\ln[A]$ vs $t$) | $-k$ | $\\dfrac{0.693}{k}$ (**indep. of $[A]_0$!**) | $\\text{s}^{-1}$ |
| **2nd** | $r = k[A]^2$ | $\\dfrac{1}{[A]} = \\dfrac{1}{[A]_0} + kt$ ($\\frac{1}{[A]}$ vs $t$) | $+k$ | $\\dfrac{1}{k[A]_0}$ | $\\text{M}^{-1}\\text{s}^{-1}$ |

- **Exam Clue:** You can read reaction order **straight off the unit of $k$**: general formula is $\\text{M}^{1-n}\\text{s}^{-1}$!
- **Arrhenius Two-Point Equation:** $\\ln\\left(\\frac{k_2}{k_1}\\right) = -\\frac{E_a}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$ — **watch out for kJ vs J** ($E_a$ is usually in kJ/mol, $R = 8.314\\,\\mathbf{\\text{J}}$/mol K)!
- **Catalyst Trap:** Lowers **$E_a$** (both forward & reverse equally!) and speeds up reaching equilibrium — does **NOT** change $\\Delta H$ or $K_{\\text{eq}}$!`,
  },

  'chm101-t11': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Chemical Equilibrium (ICE Tables, $Q$ vs $K$ & Le Chatelier Traps)

### Critical Exam Clues & Traps
- **Pure Solids $(s)$ and Pure Liquids $(l)$** are **OMITTED** from $K_c$ and $K_p$ expressions!
- **$K_p$–$K_c$ Link:** $K_p = K_c(RT)^{\\Delta n_{\\text{gas}}}$, where $\\Delta n_{\\text{gas}} = n_{\\text{gas, prod}} - n_{\\text{gas, react}}$ ($R = 0.08206\\,\\text{L atm/(mol K)}$ when $P$ is in atm!).
- **Reaction Quotient $Q$ vs $K$:** $Q < K \\implies$ shifts **RIGHT** (forward); $Q = K \\implies$ **at equilibrium**; $Q > K \\implies$ shifts **LEFT** (reverse)!
- **Le Chatelier's Classic Trap:** Adding an **inert gas at CONSTANT VOLUME** does **NOT** shift equilibrium (partial pressures don't change!); ONLY **temperature** changes the numerical value of $K$!
- **5% Approximation Rule (ICE tables):** When $K$ is very small ($[A]_0 / K > 100$), approximate $[A]_0 - x \\approx [A]_0$ and verify $\\frac{x}{[A]_0} \\times 100\\% < 5\\%$!`,
  },

  'chm101-t12': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Acids, Bases & Salts (Buffers, Titrations & Salt Hydrolysis)

### Complete pH & Salt-Hydrolysis Decision Table
| Salt Made From... | Aqueous pH | Example |
| :--- | :---: | :--- |
| Strong Acid + Strong Base | **Neutral ($= 7$)** | $\\ce{NaCl, KNO3}$ |
| Strong Acid + Weak Base | **Acidic ($< 7$)** | $\\ce{NH4Cl}$ |
| Weak Acid + Strong Base | **Basic ($> 7$)** | $\\ce{CH3COONa}$ |
| Weak Acid + Weak Base | Compare $K_a$ vs $K_b$ | $\\ce{NH4CH3COO}$ |

- **Strong vs Weak Titration Equivalence Point:** Weak acid + Strong base equivalence point is **$> 7$ (basic!)** — choose **phenolphthalein**, NOT methyl orange!
- **Half-Equivalence Point Clue:** When half of a weak acid is neutralized ($[\\text{HA}] = [\\text{A}^-]$), **$\\mathbf{\\text{pH} = \\text{p}K_a}$** (Henderson–Hasselbalch)!
- **Polyprotic / Strong Diprotic Trap:** $0.05\\,\\text{M}\\;\\ce{Ba(OH)2}$ gives **$[\\ce{OH^-}] = 0.10\\,\\text{M}$** (multiply by $2$!) $\\implies \\text{pOH} = 1 \\implies \\text{pH} = 13$!`,
  },

  'chm101-t13': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Redox Reactions (Half-Equation Balancing in Acid & Base)

### Fail-Safe Balancing Order (Memorize **E-O-H-e$^-$**!)
1. Split into **oxidation** and **reduction** half-reactions.
2. Balance all atoms **E**xcept O and H.
3. Balance **O** by adding **$\\ce{H2O}$**.
4. Balance **H** by adding **$\\ce{H^+}$**.
5. Balance **charge** by adding **electrons ($e^-$)** to the more positive side!
6. Multiply half-reactions to equalize $e^-$, add, and cancel species on both sides.
7. **ONLY IF BASIC SOLUTION:** Add equal $\\ce{OH^-}$ to BOTH sides to neutralize every $\\ce{H^+}$ into $\\ce{H2O}$, then cancel excess $\\ce{H2O}$!

- **Mnemonic:** **OIL RIG** (**O**xidation **I**s **L**oss of $e^-$, **R**eduction **I**s **G**ain of $e^-$). Oxidizing agent **gets reduced**; Reducing agent **gets oxidized**!
- **Oxidation State Traps:** $\\ce{H}$ in metal hydrides ($\\ce{NaH}$) is **$-1$**; $\\ce{O}$ in peroxides ($\\ce{H2O2}$) is **$-1$**; $\\ce{O}$ in $\\ce{OF2}$ is **$+2$**!`,
  },

  'chm101-t14': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Thermochemistry (Hess's Law, Bond Energies & Born–Haber Clues)

### The 3 Enthalpy Formulas (Watch the SIGN Direction!)
1. **Standard Enthalpies of Formation:** $\\Delta H^\\circ_{\\text{rxn}} = \\sum n\\Delta H^\\circ_f(\\mathbf{\\text{products}}) - \\sum m\\Delta H^\\circ_f(\\mathbf{\\text{reactants}})$ (*P minus R!*)
2. **Average Bond Enthalpies:** $\\Delta H_{\\text{rxn}} = \\sum E(\\mathbf{\\text{bonds broken / reactants}}) - \\sum E(\\mathbf{\\text{bonds formed / products}})$ (*R minus P!* **Backwards from $\\Delta H_f$!**)
3. **Standard Combustion Data:** $\\Delta H_{\\text{rxn}} = \\sum \\Delta H_c(\\text{reactants}) - \\sum \\Delta H_c(\\text{products})$ (*R minus P!*)
- **Hess's Law Rules:** Reversing a reaction **flips the sign** of $\\Delta H$; multiplying a reaction by $k$ **multiplies $\\Delta H$ by $k$**.
- **Element in Standard State Trap:** $\\Delta H^\\circ_f$ of $\\ce{O2(g), N2(g), C(graphite), Br2(l), Na(s)}$ is **$0$**!`,
  },

  'chm101-t15': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Solutions & Concentration (Colligative Properties & Dilution)

### Complete Colligative Properties Table (Don't Forget van 't Hoff Factor $i$!)
| Property | Formula | Exam Trap |
| :--- | :--- | :--- |
| Vapour Pressure Lowering | $\\Delta P = X_{\\text{solute}} P^\\circ_{\\text{solvent}}$ | Ideal electrolyte splits into $i$ ions! |
| Boiling Point Elevation | $\\Delta T_b = i K_b m$ | Uses **molality $m$** (mol/kg **solvent**), NOT molarity $M$! |
| Freezing Point Depression | $\\Delta T_f = i K_f m$ | **SUBTRACT** $\\Delta T_f$ from $T^\\circ_f$! |
| Osmotic Pressure | $\\Pi = iMRT$ | Best for determining **large protein molar masses**! |

- **van 't Hoff Factor $i$:** Non-electrolytes (glucose, urea, sucrose) $i = 1$; $\\ce{NaCl} \\to i \\approx 2$; $\\ce{CaCl2} \\to i \\approx 3$; $\\ce{Al2(SO4)3} \\to i \\approx 5$!
- **Dilution Trap:** In $M_1 V_1 = M_2 V_2$, **$V_2$ is the FINAL total volume**, so **water added $= V_2 - V_1$**!`,
  },

  'chm101-t16': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Electrochemistry (Cell Potential, Nernst & Faraday's Laws)

### Exam Recognition Clues & Instant Formulas
- **Galvanic Cell Mnemonics:** **AN OX** (**An**ode = **Ox**idation, **negative** in galvanic!), **RED CAT** (**Red**uction at **Cat**hode, **positive**!). Electrons ALWAYS flow **Anode $\\to$ Cathode**!
- **Standard Cell Potential:** $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$ (**NEVER multiply $E^\\circ$ by stoichiometric coefficients** when balancing!).
- **Thermodynamic Trio:** $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -RT\\ln K$.
- **Nernst Equation (at $298\\,\\text{K}$):** $E = E^\\circ - \\frac{0.0592}{n}\\log_{10} Q$.
- **Faraday's Laws of Electrolysis:** $m = \\frac{M I t}{z F}$ ($F = 96{,}485\\,\\text{C/mol }e^-$, $z =$ electrons transferred per ion, e.g. $\\ce{Cu^{2+}}: z=2$, $\\ce{Al^{3+}}: z=3$, $\\ce{Ag^+}: z=1$!).`,
  },

  'chm101-t17': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Nuclear Chemistry (Decay Modes, Half-Life & Binding Energy)

### Complete Radiation & Decay Equation Matrix
| Emission | Symbol | Change in Mass # ($A$) | Change in Atomic # ($Z$) | Penetrating Power |
| :--- | :---: | :---: | :---: | :--- |
| **Alpha ($\\alpha$)** | $^4_2\\text{He}$ | **$-4$** | **$-2$** | Low (stopped by paper) |
| **Beta-minus ($\\beta^-$)** | $^0_{-1}e$ | **$0$** | **$+1$** | Medium (aluminum sheet) |
| **Positron ($\\beta^+$)** | $^0_{+1}e$ | **$0$** | **$-1$** | Annihilates with $e^-$ |
| **Electron Capture** | $+^0_{-1}e$ | **$0$** | **$-1$** | Emits X-ray |
| **Gamma ($\\gamma$)** | $^0_0\\gamma$ | **$0$** | **$0$** | Very high (thick lead) |

- **Half-Life Shortcut:** Remaining fraction $= \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}$; First-order decay: $\\ln\\frac{N_0}{N} = kt$, $k = \\frac{0.693}{t_{1/2}}$.
- **Mass Defect $\\to$ Energy:** $1\\,\\text{u} = 931.5\\,\\text{MeV}$ ($E = \\Delta m\\,c^2$).`,
  },

  'chm101-t18': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Introduction to Organic Chemistry (IUPAC Priority & Isomerism)

### Functional Group IUPAC Suffix Priority Order (Highest $\\to$ Lowest!)
**Carboxylic acid (\`-oic acid\`) $>$ Ester (\`-oate\`) $>$ Amide (\`-amide\`) $>$ Nitrile (\`-nitrile\`) $>$ Aldehyde (\`-al\`) $>$ Ketone (\`-one\`) $>$ Alcohol (\`-ol\`) $>$ Amine (\`-amine\`) $>$ Alkene (\`-ene\`) / Alkyne (\`-yne\`) $>$ Halo/Alkyl (always prefix!).**
- **Degree of Unsaturation (IHD / DBE Formula):**
  $$\\text{IHD} = C - \\frac{H}{2} - \\frac{X}{2} + \\frac{N}{2} + 1$$
  *(Clue: $1$ double bond or ring $= 1$; $1$ triple bond $= 2$; **benzene ring $= 4$**!)*
- **Geometric (*cis/trans*, E/Z) Isomerism Test:** Exists across a $\\text{C=C}$ double bond ONLY when **BOTH carbons carry two DIFFERENT groups**!
- **Optical Isomerism (Chirality) Test:** Carbon bonded to **4 different groups** = chiral centre; max stereoisomers $= 2^n$!`,
  },

  'chm101-t19': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Chemical Energetics (Gibbs Free Energy Spontaneity Matrix!)

### The Famous 4-Quadrant Spontaneity Table ($\\Delta G = \\Delta H - T\\Delta S$)
| $\\Delta H$ | $\\Delta S$ | Sign of $\\Delta G = \\Delta H - T\\Delta S$ | When Is Reaction Spontaneous? |
| :---: | :---: | :---: | :--- |
| **$-$** (exo) | **$+$** (more disorder) | **Always $-$** | **At ALL temperatures** |
| **$+$** (endo) | **$-$** (less disorder) | **Always $+$** | **NEVER** (reverse is always spontaneous!) |
| **$-$** (exo) | **$-$** (less disorder) | $-$ at low $T$ | **At LOW temperatures** ($T < \\Delta H/\\Delta S$) |
| **$+$** (endo) | **$+$** (more disorder) | $-$ at high $T$ | **At HIGH temperatures** ($T > \\Delta H/\\Delta S$) |

- **#1 Unit Conversion Trap:** $\\Delta H$ is given in **$\\text{kJ/mol}$**, while $\\Delta S$ is given in **$\\text{J/(mol K)}$** — **DIVIDE $\\Delta S$ BY $1000$** before subtracting $T\\Delta S$!
- **Crossover Temperature:** Set $\\Delta G = 0 \\implies T = \\frac{\\Delta H}{\\Delta S}$ (in **Kelvin**!).`,
  },

  'chm101-t20': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Laboratory Safety & Basic Techniques (Separation & Precision)

### Separation Technique Selector (Match Mixture Type $\\to$ Method!)
| Mixture Type | Best Separation Technique |
| :--- | :--- |
| Insoluble solid + liquid | **Filtration** (or centrifugation) |
| Soluble solid + solvent (keep solid) | **Crystallisation / Evaporation** |
| Two miscible liquids (big $\\Delta T_b > 25^\\circ\\text{C}$) | **Simple distillation** |
| Two miscible liquids (close $\\Delta T_b < 25^\\circ\\text{C}$) | **Fractional distillation** |
| Two **immiscible** liquids (oil + water) | **Separating funnel** |
| Trace pigments / dyes / amino acids | **Chromatography** ($R_f = \\frac{\\text{distance spot}}{\\text{distance solvent front}} < 1$) |
| Sublimable solid ($\\ce{I2, NH4Cl}$, camphor) + sand | **Sublimation** |

- **Safety Golden Rule:** **ALWAYS add ACID to WATER** (*"Do as you oughta, add acid to water!"*) — never water to concentrated acid (exothermic splash hazard!).`,
  },
};
