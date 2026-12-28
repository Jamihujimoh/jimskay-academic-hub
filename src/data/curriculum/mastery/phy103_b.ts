import type { TopicMasterySupplement } from './types';

export const PHY103_MASTERY_B: Record<string, TopicMasterySupplement> = {
  'phy103-t11': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Second Law of Thermodynamics (Carnot Engine, Efficiency & COP)

### Exact Efficiency & Refrigerator Matrix
- **Any heat engine:** $\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H}$.
- **Carnot (maximum theoretical) engine:** $\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}$ (**$T_C, T_H$ MUST be in KELVIN!** Never Celsius!).
- **Refrigerator COP:** $\\text{COP}_{\\text{ref}} = \\frac{Q_C}{W} = \\frac{T_C}{T_H - T_C}$ (reversible!).
- **Heat Pump COP:** $\\text{COP}_{\\text{HP}} = \\frac{Q_H}{W} = \\text{COP}_{\\text{ref}} + 1 = \\frac{T_H}{T_H - T_C}$.
- **Worked Example:** A Carnot engine runs between $627^\\circ\\text{C}$ and $27^\\circ\\text{C}$ and absorbs $1800\\,\\text{J}$ per cycle. Find efficiency, work output, and heat rejected.
  - Convert to K: $T_H = 900\\,\\text{K}$, $T_C = 300\\,\\text{K}$.
  - $\\eta = 1 - \\frac{300}{900} = \\mathbf{66.7\\%}$. $W = 0.667(1800) = \\mathbf{1200\\,\\text{J}}$. $Q_C = 1800 - 1200 = \\mathbf{600\\,\\text{J}}$.`,
  },

  'phy103-t12': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Entropy (All 4 Entropy-Change Formulas & Irreversibility)

### Complete Entropy Calculation Table
| Process | Exact Formula $\\Delta S$ | Sign |
| :--- | :--- | :---: |
| Isothermal phase change (melting/boiling) | $\\Delta S = \\dfrac{\\pm mL}{T}$ ($T$ in K) | $+$ melt/boil; $-$ freeze/condense |
| Warming/cooling solid or liquid ($T_1 \\to T_2$) | $\\Delta S = mc\\ln\\left(\\dfrac{T_2}{T_1}\\right)$ | $+$ heat; $-$ cool |
| Ideal gas (general change) | $\\Delta S = nC_V\\ln\\dfrac{T_2}{T_1} + nR\\ln\\dfrac{V_2}{V_1}$ | Depends on path endpoints |
| **Free expansion into vacuum** ($T_2 = T_1$) | $\\Delta S = nR\\ln\\dfrac{V_2}{V_1}$ | Always **$> 0$** (irreversible!) |
| **Adiabatic reversible** | $\\Delta S = \\mathbf{0}$ (isentropic!) | $0$ |

- **Exam Clue:** Even if one object's entropy decreases (e.g. water freezing), the **universe entropy** $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}}$ is **ALWAYS $\\ge 0$** (strictly $> 0$ for every real spontaneous process!).`,
  },

  'phy103-t13': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Simple Harmonic Motion in PHY 103 (Damping, Resonance & Phase)

### Complete SHM Phase & Damping Reference
- **Phase difference clue:** Displacement $x = A\\sin(\\omega t)$, velocity $v = \\omega A\\cos(\\omega t)$ (**leads $x$ by $\\pi/2$**), acceleration $a = -\\omega^2 A\\sin(\\omega t)$ (**$180^\\circ / \\pi$ out of phase with $x$**!).
- **Three Damping Regimes:**
  1. **Underdamped:** oscillates with exponentially decaying amplitude ($e^{-bt/2m}$).
  2. **Critically damped:** returns to equilibrium in **shortest time with NO overshoot** (car shock absorbers, laboratory galvanometers!).
  3. **Overdamped:** creeps slowly back with zero oscillation (heavy door closers).
- **Resonance:** Amplitude peaks sharply when driving frequency $f_{\\text{drive}}$ equals natural frequency $f_0$. *(Tacoma Narrows bridge, MRI, microwave heating of water!)*`,
  },

  'phy103-t14': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Wave Motion (Progressive Wave Equation & Reading Parameters)

### Decoding $y(x, t) = A\\sin(kx \\mp \\omega t + \\phi)$ in 10 Seconds!
- **Direction Clue (Exam Classic!):** Opposite signs between $kx$ and $\\omega t$ ($kx - \\omega t$) $\\implies$ travels in **$+x$ direction**; same signs ($kx + \\omega t$) $\\implies$ travels in **$-x$ direction**!
- **Wave Parameters:**
  - Amplitude $= A$ | Wave number $k = \\frac{2\\pi}{\\lambda}$ | Angular frequency $\\omega = 2\\pi f = \\frac{2\\pi}{T}$.
  - **Wave speed:** $v = \\frac{\\omega}{k} = f\\lambda$.
  - **Max particle speed:** $v_{p,\\max} = \\omega A$ (**NOT** the same as wave speed $v$!).
- **Phase Difference:** $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{T}\\Delta t$.
- **Speed on a stretched string:** $v = \\sqrt{\\frac{T}{\\mu}}$, where $\\mu = m/L$ (mass per unit length in $\\text{kg/m}$!).`,
  },

  'phy103-t15': {
    addedMinutes: 20,
    masteryMarkdown: `

## Deep Mastery Guide: Properties of Waves (Intensity, Inverse-Square & Polarisation)

### Key Distinctions & Quantitative Laws
- **Transverse vs Longitudinal:** **ONLY transverse waves** (EM waves, strings) can be **polarised**! Sound in air is **longitudinal** $\\implies$ **CANNOT be polarised** (classic CBT MCQ!).
- **Intensity vs Amplitude:** $I \\propto A^2$ and for a point source in 3D, $I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}$ (so amplitude $A \\propto \\frac{1}{r}$!).
- **Malus's Law (Polariser):** Transmitted intensity through analyser at angle $\\theta$ to polarised beam: $I = I_0\\cos^2\\theta$. *(Note: unpolarised light through the **first** polariser drops immediately to **$I_0/2$**!)*`,
  },

  'phy103-t16': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Sound Waves (Decibel Scale, Speed Factors & Beats)

### High-Yield Sound Equations
- **Speed of sound in ideal gas:** $v = \\sqrt{\\frac{\\gamma RT}{M}} \\propto \\sqrt{T}$ (**$T$ in Kelvin!**). Independent of pressure at constant $T$!
- **Decibel Sound Level:** $\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)$, where $I_0 = 10^{-12}\\,\\text{W/m}^2$.
  - *Quick Shortcut:* Every **+$10\\,\\text{dB}$** multiplies intensity $I$ by **$10\\times$**; doubling intensity ($2I$) adds **+$3\\,\\text{dB}$**!
- **Beat Frequency:** $f_{\\text{beat}} = |f_1 - f_2|$ (heard when two slightly different frequencies interfere!).
  - *Tuning fork clue:* Loading a fork with wax **lowers** its frequency; filing a fork **raises** its frequency!`,
  },

  'phy103-t17': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Reflection & Refraction of Waves (Snell's Law, TIR & Phase Reversal)

### Essential Exam Rules
- **Phase Change on Reflection:** Reflecting off a **fixed/denser** boundary causes a **$\\pi$ ($180^\\circ$) phase flip** (crest $\\to$ trough). Reflecting off a **free/less-dense** boundary causes **$0$ phase change**!
- **Crossing Into a New Medium:** **Frequency $f$ NEVER changes!** Wavelength $\\lambda$ and speed $v$ both change proportionally:
  $$\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1}$$
- **Total Internal Reflection (TIR):** Requires **(1) denser $\\to$ less dense medium** ($n_1 > n_2$) AND **(2) $i > \\theta_c$**, where $\\sin\\theta_c = \\frac{n_2}{n_1}$.`,
  },

  'phy103-t18': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Superposition of Waves (Path Difference & Coherent Interference)

### Constructive vs Destructive Interference Table (In-Phase Coherent Sources)
| Type | Path Difference $\\Delta x$ | Phase Difference $\\Delta\\phi$ | Resultant Amplitude | Resultant Intensity |
| :--- | :---: | :---: | :---: | :---: |
| **Constructive (Max)** | $n\\lambda$ ($0,\\lambda,2\\lambda,\\dots$) | $2n\\pi$ | $A_1 + A_2$ | $(\\sqrt{I_1}+\\sqrt{I_2})^2$ |
| **Destructive (Min)** | $(n+\\frac{1}{2})\\lambda$ | $(2n+1)\\pi$ | $|A_1 - A_2|$ | $(\\sqrt{I_1}-\\sqrt{I_2})^2$ |

- **Exam Shortcut:** If $I_{\\max}/I_{\\min}$ is asked for waves of amplitude ratio $r = A_1/A_2$: $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{r+1}{r-1}\\right)^2$!
- **Coherence Requirement:** Sources must have the **same frequency** and a **constant phase difference**.`,
  },

  'phy103-t19': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Stationary Waves (Strings vs Open & Closed Pipes)

### Master Harmonics Comparison Table (Guaranteed Exam Question!)
| System | Boundary Conditions | Allowed Harmonics | $n$-th Frequency | Node-to-Node |
| :--- | :--- | :---: | :---: | :---: |
| **Stretched string** ($L$) | Node–Node | **ALL** ($1,2,3,4,\\dots$) | $f_n = \\dfrac{nv}{2L}$ | $\\lambda/2$ |
| **Open–Open pipe** ($L$) | Antinode–Antinode | **ALL** ($1,2,3,4,\\dots$) | $f_n = \\dfrac{nv}{2L}$ | $\\lambda/2$ |
| **Closed–Open pipe** ($L$) | Node–Antinode | **ODD ONLY** ($1,3,5,7,\\dots$) | $f_n = \\dfrac{nv}{4L}$ ($n$ odd!) | $\\lambda/2$ |

- **Overtones Trap:** For a **closed pipe**, the **1st overtone** is the **3rd harmonic** ($3f_1$), NOT $2f_1$!
- **End Correction ($e$):** Effective length of closed pipe is $L + e$; open pipe is $L + 2e$. Subtracting two resonance lengths ($L_2 - L_1 = \\lambda/2$) **eliminates end correction $e$ completely**!`,
  },

  'phy103-t20': {
    addedMinutes: 25,
    masteryMarkdown: `

## Deep Mastery Guide: Doppler Effect (Fail-Safe Sign Rule & Worked Example)

### The Single Universal Formula (Never Guess Signs!)
$$f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$$
- **Golden Rule:** Ask *"Does the motion make me hear a **HIGHER** or **LOWER** pitch?"*
  - Observer moving **toward** source $\\implies$ **higher** $\\implies$ **$+v_o$** on top!
  - Source moving **toward** observer $\\implies$ **higher** $\\implies$ **$-v_s$** on bottom!
  - Moving **away** $\\implies$ flip the sign!
- **Additional Worked Example (Echo off Moving/Fixed Wall — Double Doppler!):** A siren ($f=600\\,\\text{Hz}$) on a car moving at $34\\,\\text{m/s}$ straight toward a cliff ($v=340\\,\\text{m/s}$). Find echo frequency heard by driver!
  - Step 1 (cliff = stationary observer, car = approaching source): $f_{\\text{cliff}} = 600\\left(\\frac{340}{340 - 34}\\right) = 600\\left(\\frac{340}{306}\\right) = 666.7\\,\\text{Hz}$.
  - Step 2 (car = approaching observer, cliff = stationary source): $f' = 666.7\\left(\\frac{340 + 34}{340}\\right) = \\mathbf{733.3\\,\\text{Hz}}$! *(Shortcut: $f\\frac{v+u}{v-u} = 600\\frac{374}{306} = 733.3\\,\\text{Hz}$!)*`,
  },
};
