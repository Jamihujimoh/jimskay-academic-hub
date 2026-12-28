import type { DeepTopicNote } from './mth101_part1';

export const PHY103_DEEP_PART3: Record<string, DeepTopicNote> = {
  'phy103-t15': {
    estimatedMinutes: 45,
    objectives: [
      'Classify transverse, longitudinal, mechanical, and electromagnetic waves and explain polarisation.',
      'Apply inverse-square intensity attenuation ($I \\propto 1/r^2$) and wave-speed formulas across solids, liquids, gases, and strings.',
      'Distinguish reflection, refraction, diffraction, interference, and polarisation as diagnostic wave phenomena.',
    ],
    fullNoteMarkdown: `## 1. Wave Classification & Diagnostic Properties
| Property | Description | Distinguishes |
| :--- | :--- | :--- |
| **Reflection & Refraction** | Bouncing & bending across media ($v$ changes, **$f$ constant!**) | Waves & particles |
| **Diffraction** | Bending around edges/apertures (strongest when $a \\sim \\lambda$) | **Unique to waves** |
| **Interference** | Constructive/destructive superposition | **Unique to waves** |
| **Polarisation** | Restricting oscillation to a single plane | **Unique to transverse waves** (sound cannot polarise!) |

- **Inverse-Square Law** (isotropic point source): $I = \\dfrac{P}{4\\pi r^2} \\propto A^2 \\implies \\dfrac{A_2}{A_1} = \\dfrac{r_1}{r_2}$.
- **Malus’s Law** (polarised light through analyser at angle $\\theta$): $I = I_0\\cos^2\\theta$.

## 2. Worked Examples

### Worked Example 1 — Inverse-Square Intensity & Malus’s Law Cascade
**Problem:** (a) A spherical wave has intensity $0.80\\,\\text{W m}^{-2}$ at $r_1 = 3.0\\,\\text{m}$. Find the source power $P$, intensity at $r_2 = 12.0\\,\\text{m}$, and amplitude ratio $A_2/A_1$. (b) Unpolarised light ($I_0 = 100\\,\\text{W m}^{-2}$) passes through three ideal polarisers at $0^\\circ, 30^\\circ$, and $90^\\circ$. Find the transmitted intensity!

**Solution:**
- **(a)** $P = 4\\pi r_1^2 I_1 = 4\\pi(9)(0.80) = \\mathbf{90.5\\,\\text{W}}$.
  At $r_2 = 4r_1$: $I_2 = 0.80 / 16 = \\mathbf{0.050\\,\\text{W m}^{-2}}$; $A_2/A_1 = r_1/r_2 = \\mathbf{1/4}$.
- **(b)**
  1. After $0^\\circ$ polariser (unpolarised input halves!): $I_1 = \\frac{1}{2}(100) = 50.0\\,\\text{W m}^{-2}$.
  2. After $30^\\circ$ polariser ($\\Delta\\theta = 30^\\circ$): $I_2 = 50.0\\cos^2 30^\\circ = 50.0(0.75) = 37.5\\,\\text{W m}^{-2}$.
  3. After $90^\\circ$ polariser ($\\Delta\\theta = 60^\\circ$): $I_3 = 37.5\\cos^2 60^\\circ = 37.5(0.25) = \\mathbf{9.38\\,\\text{W m}^{-2}}$ *(nonzero even though 1st & 3rd are crossed at $90^\\circ$!)*.

## 3. Common Mistakes & Exam Traps
1. **Claiming wavelength or frequency changes identically in refraction:** Frequency **$f$ NEVER changes** across media boundaries — only $v$ and $\\lambda$ change!
2. **Applying $\\cos^2\\theta$ to *unpolarised* light:** Unpolarised light through a single ideal polariser ALWAYS outputs **$\\frac{1}{2}I_0$**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A wave passes from deep water ($v_1 = 1.5\\,\\text{m s}^{-1}, \\lambda_1 = 0.30\\,\\text{m}$) to shallow water ($v_2 = 0.90\\,\\text{m s}^{-1}$). Find $f$ and $\\lambda_2$.
   - *Solution:* $f = 1.5/0.30 = \\mathbf{5.0\\,\\text{Hz}}$; $\\lambda_2 = 0.90/5.0 = \\mathbf{0.18\\,\\text{m}}$.`,
    keyEquations: [
      { label: 'Inverse-Square Intensity', expression: 'I = \\frac{P}{4\\pi r^2} \\propto A^2' },
      { label: 'Malus’s Law', expression: 'I = I_0\\cos^2\\theta' },
    ],
    examTips: [
      'Polarisation is the definitive experimental proof that a wave is **transverse**.',
      'Inserting a $45^\\circ$ polariser between two crossed ($0^\\circ, 90^\\circ$) polarisers lets $\\frac{1}{8}I_0$ pass through!',
    ],
  },

  'phy103-t16': {
    estimatedMinutes: 50,
    objectives: [
      'Calculate speed of sound in gases ($v = \\sqrt{\\gamma RT/M}$), liquids ($\\sqrt{B/\\rho}$), and solid rods ($\\sqrt{E/\\rho}$).',
      'Relate displacement amplitude and pressure amplitude ($\\Delta P_m = \\rho v\\omega s_m$).',
      'Solve decibel sound-level ($\\beta = 10\\log_{10}(I/I_0)$) addition, attenuation, and distance problems.',
    ],
    fullNoteMarkdown: `## 1. Speed of Sound & Decibel Scale
- **Gases (Laplace adiabatic correction!):** $v = \\sqrt{\\dfrac{\\gamma P}{\\rho}} = \\sqrt{\\dfrac{\\gamma RT}{M}}$ (air at $t(^\\circ\\text{C})$: $v \\approx 331.4 + 0.606t\\,\\text{m s}^{-1}$).
- **Liquids / Solids:** $v_{\\text{liq}} = \\sqrt{\\dfrac{B}{\\rho}}$; $v_{\\text{rod}} = \\sqrt{\\dfrac{E}{\\rho}}$.
- **Sound Intensity Level (dB):**
  $$\\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right) \\quad (I_0 = 1.0\\times 10^{-12}\\,\\text{W m}^{-2})$$
  - Doubling intensity ($2I$) adds **$+3.01\\,\\text{dB}$**; increasing $10\\times$ adds **$+10\\,\\text{dB}$**!
  - Distance shift: $\\beta_2 - \\beta_1 = 20\\log_{10}(r_1/r_2)$.

## 2. Worked Examples

### Worked Example 1 — Speed of Sound in Helium vs. Air & Combining Decibels
**Problem:** (a) Calculate the speed of sound in helium ($\\gamma = 1.67, M = 4.003\\times 10^{-3}\\,\\text{kg mol}^{-1}$) at $25.0\\,^\\circ\\text{C}$ and compare to air ($346\\,\\text{m s}^{-1}$). (b) A single generator produces $82.0\\,\\text{dB}$ at a listener. Find the sound level of **4 identical generators** running together, and how far away the listener must move for the level to drop to $70.0\\,\\text{dB}$.

**Solution:**
- **(a)** $v_{\\text{He}} = \\sqrt{\\dfrac{1.67(8.314)(298.15)}{0.004003}} = \\sqrt{1.034\\times 10^6} = \\mathbf{1017\\,\\text{m s}^{-1}}$ ($\\approx 2.94\\times$ faster than air — why breathing He raises voice pitch!).
- **(b)**
  - $4$ identical incoherent sources $\\implies I_{\\text{tot}} = 4I_1$:
    $$\\beta_4 = 82.0 + 10\\log_{10}(4) = 82.0 + 6.02 = \\mathbf{88.0\\,\\text{dB}}$$
  - To drop by $18.0\\,\\text{dB}$ (from $88.0$ to $70.0$):
    $$20\\log_{10}\\!\\left(\\frac{r_2}{r_1}\\right) = 18.0 \\implies \\frac{r_2}{r_1} = 10^{0.90} = \\mathbf{7.94\\times\\text{ farther}}$$

## 3. Common Mistakes & Exam Traps
1. **Adding decibels linearly ($82 + 82 = 164\\,\\text{dB}$!):** NEVER add dB directly — convert back to **intensity $I$** (or add $10\\log N$ for $N$ identical sources)!
2. **Using Newton’s isothermal sound formula $\\sqrt{P/\\rho}$:** Sound compressions are rapid and **adiabatic** — always include **$\\gamma$**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Convert $\\beta = 65\\,\\text{dB}$ to intensity $I$ in $\\text{W m}^{-2}$.
   - *Solution:* $I = 10^{-12} \\times 10^{6.5} = \\mathbf{3.16 \\times 10^{-6}\\,\\text{W m}^{-2}}$.`,
    keyEquations: [
      { label: 'Speed of Sound in Gas', expression: 'v = \\sqrt{\\frac{\\gamma RT}{M}}' },
      { label: 'Decibel Level', expression: '\\beta = 10\\log_{10}\\frac{I}{I_0}' },
      { label: 'Distance Attenuation', expression: '\\Delta\\beta = 20\\log_{10}\\frac{r_1}{r_2}' },
    ],
    examTips: [
      'Memorise quick benchmarks: $2\\times I \\implies +3\\,\\text{dB}$, $4\\times I \\implies +6\\,\\text{dB}$, $10\\times I \\implies +10\\,\\text{dB}$, $2\\times r \\implies -6\\,\\text{dB}$.',
    ],
  },

  'phy103-t17': {
    estimatedMinutes: 45,
    objectives: [
      'Apply Laws of Reflection and Snell’s Law ($n_1\\sin\\theta_1 = n_2\\sin\\theta_2$) across planar and multi-layer slabs.',
      'Calculate critical angle ($\\sin\\theta_c = n_2/n_1$), lateral shift, apparent depth, and minimum prism deviation.',
    ],
    fullNoteMarkdown: `## 1. Reflection, Snell’s Law & Total Internal Reflection
- **Refractive index:** $n = \\dfrac{c}{v} = \\dfrac{\\lambda_0}{\\lambda_{\\text{medium}}}$.
- **Snell’s Law:** $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ (all angles measured from the **NORMAL**!).
- **Total Internal Reflection (TIR):** requires $n_1 > n_2$ (dense $\\to$ rarer) and $\\theta_1 > \\theta_c$, where $\\sin\\theta_c = \\dfrac{n_2}{n_1}$.
- **Apparent depth** (normal viewing): $d_{\\text{app}} = d_{\\text{real}}\\dfrac{n_2}{n_1}$.
- **Minimum deviation in a prism** (apex angle $A$):
  $$n = \\frac{\\sin\\!\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\!\\left(\\frac{A}{2}\\right)}$$

## 2. Worked Examples

### Worked Example 1 — Optical Fibre Acceptance Cone & Multi-Layer Slab
**Problem:** A step-index optical fibre has core $n_1 = 1.50$ and cladding $n_2 = 1.46$. Find (a) critical angle at the core–cladding boundary, (b) numerical aperture $\\text{NA} = \\sqrt{n_1^2 - n_2^2}$, and (c) maximum acceptance angle $\\theta_a$ in air ($n_0 = 1.00$).

**Solution:**
- **(a)** $\\sin\\theta_c = \\dfrac{1.46}{1.50} = 0.9733 \\implies \\mathbf{\\theta_c = 76.7^\\circ}$.
- **(b)** $\\text{NA} = \\sqrt{1.50^2 - 1.46^2} = \\sqrt{2.25 - 2.1316} = \\sqrt{0.1184} = \\mathbf{0.344}$.
- **(c)** $\\sin\\theta_a = \\text{NA} / n_0 = 0.344 \\implies \\mathbf{\\theta_a = 20.1^\\circ}$ *(full acceptance cone $= 40.2^\\circ$)*.

### Worked Example 2 — Glass Prism Minimum Deviation
**Problem:** An equilateral glass prism ($A = 60^\\circ$, $n = 1.52$) produces symmetric minimum deviation. Find $\\delta_m$ and the angle of incidence $i$.

**Solution:**
$$\\sin\\!\\left(\\frac{60^\\circ + \\delta_m}{2}\\right) = 1.52\\sin 30^\\circ = 0.760 \\implies \\frac{60^\\circ + \\delta_m}{2} = 49.46^\\circ$$
$$\\mathbf{\\delta_m = 38.9^\\circ}, \\qquad i = \\frac{A + \\delta_m}{2} = \\mathbf{49.5^\\circ}$$

## 3. Common Mistakes & Exam Traps
1. **Measuring $\\theta$ from the surface instead of the normal.**
2. **Claiming TIR occurs going from air into glass:** TIR is ONLY possible from **higher $n$ to lower $n$**!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A swimming pool is $2.40\\,\\text{m}$ deep ($n_w = 1.33$). Find its apparent depth viewed straight down.
   - *Solution:* $d_{\\text{app}} = 2.40/1.33 = \\mathbf{1.80\\,\\text{m}}$.`,
    keyEquations: [
      { label: 'Snell’s Law & TIR', expression: 'n_1\\sin\\theta_1 = n_2\\sin\\theta_2, \\quad \\sin\\theta_c = \\frac{n_2}{n_1}' },
      { label: 'Fibre Numerical Aperture', expression: '\\text{NA} = \\sin\\theta_a = \\sqrt{n_1^2 - n_2^2}' },
      { label: 'Prism Minimum Deviation', expression: 'n = \\frac{\\sin[(A+\\delta_m)/2]}{\\sin(A/2)}' },
    ],
    examTips: [
      'When ray passes through parallel glass layers, $n_1\\sin\\theta_1 = n_2\\sin\\theta_2 = n_3\\sin\\theta_3$ — intermediate layers cancel out when finding the exit angle!',
    ],
  },

  'phy103-t18': {
    estimatedMinutes: 50,
    objectives: [
      'Apply the Principle of Superposition to coherent harmonic waves using phasor addition ($A_R = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\delta}$).',
      'Solve two-source path-difference interference (Young’s double slit) and beat frequency ($f_b = |f_1 - f_2|$) problems.',
    ],
    fullNoteMarkdown: `## 1. Coherent Interference, Phasors & Beats
- **Resultant of two waves of equal frequency:**
  $$A_R = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\delta}, \\qquad I_R = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta$$
  (If $I_1 = I_2 = I_0$: **$I_R = 4I_0\\cos^2(\\delta/2)$**!)
- **Constructive / Destructive (in-phase sources):**
  - Constructive (bright/loud): $\\Delta r = m\\lambda$ ($m = 0, \\pm 1, \\pm 2, \\dots$).
  - Destructive (dark/quiet): $\\Delta r = (m + \\tfrac{1}{2})\\lambda$.
- **Young’s Double Slit** ($D \\gg d$): fringe spacing $\\Delta y = \\dfrac{\\lambda D}{d}$.
- **Beats** (two slightly different frequencies $f_1, f_2$):
  $$f_{\\text{beat}} = |f_1 - f_2|, \\qquad f_{\\text{tone}} = \\frac{f_1 + f_2}{2}$$

## 2. Worked Examples

### Worked Example 1 — Two-Speaker Phase Difference & Interference Minimum
**Problem:** Two coherent loudspeakers separated by $4.0\\,\\text{m}$ emit $f = 510\\,\\text{Hz}$ in phase ($v = 340\\,\\text{m s}^{-1}$). A listener walks from speaker A directly toward speaker B. Find the **first two distances from A** where destructive interference occurs.

**Solution:**
Wavelength: $\\lambda = 340/510 = \\mathbf{0.6667\\,\\text{m}}$. Let $x$ be distance from A; distance from B is $(4.0 - x)$.
Path difference: $|\\Delta r| = |(4.0 - x) - x| = |4.0 - 2x| = (m + \\frac{1}{2})\\lambda$.
- Midpoint ($x = 2.0\\,\\text{m}$) has $\\Delta r = 0$ (constructive).
- Moving toward B ($2x - 4.0 = (m + \\frac{1}{2})\\lambda$) or toward A ($4.0 - 2x = (m + \\frac{1}{2})\\lambda$):
  - Check smallest $x$ from A ($m = 5$): $4.0 - 2x = 5.5(0.6667) = 3.667 \\implies 2x = 0.333 \\implies \\mathbf{x = 0.167\\,\\text{m}}$.
  - Next ($m = 4$): $4.0 - 2x = 4.5(0.6667) = 3.000 \\implies 2x = 1.000 \\implies \\mathbf{x = 0.500\\,\\text{m}}$.
  *(Every consecutive node is separated by **$\\lambda/2 = 0.333\\,\\text{m}$**!)*

### Worked Example 2 — Beats with Unknown Guitar String Tension
**Problem:** A tuning fork of $440\\,\\text{Hz}$ sounds together with a slightly flat guitar string, producing $5\\,\\text{beats s}^{-1}$. When the string is tightened slightly, the beat rate drops to $2\\,\\text{beats s}^{-1}$. Find the initial and new frequencies of the string.

**Solution:**
Initially $f_{\\text{str}} = 440 \\pm 5 = 435$ or $445\\,\\text{Hz}$. Tightening increases $f \\propto \\sqrt{F_T}$, which *reduced* the beat rate from $5$ to $2$ — so the string must have started **below** $440\\,\\text{Hz}$:
- Initial: **$\\mathbf{435\\,\\text{Hz}}$**; New: **$\\mathbf{438\\,\\text{Hz}}$**.

## 3. Common Mistakes & Exam Traps
1. **Using $I_{\\max} = 2I_0$ for coherent equal waves:** Coherent constructive interference gives **$4I_0$** (amplitude doubles $\\to$ intensity quadruples!).
2. **Writing $f_{\\text{beat}} = |f_1 - f_2|/2$:** The beat frequency is simply **$|f_1 - f_2|$** (the $/2$ is only for the carrier frequency).

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** In Young’s double slit, $d = 0.50\\,\\text{mm}, D = 2.0\\,\\text{m}, \\lambda = 550\\,\\text{nm}$. Find fringe spacing $\\Delta y$.
   - *Solution:* $\\Delta y = (550\\times 10^{-9})(2.0)/(5.0\\times 10^{-4}) = \\mathbf{2.20\\,\\text{mm}}$.`,
    keyEquations: [
      { label: 'Two-Wave Resultant', expression: 'I_R = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\delta' },
      { label: 'Young’s Fringe Spacing', expression: '\\Delta y = \\frac{\\lambda D}{d}' },
      { label: 'Beat Frequency', expression: 'f_{\\text{beat}} = |f_1 - f_2|' },
    ],
    examTips: [
      'Always resolve the $\\pm f_b$ ambiguity in beat problems by testing whether tightening (raises $f$) or loading with wax (lowers $f$) moves the frequency closer to or farther from the reference fork.',
    ],
  },

  'phy103-t19': {
    estimatedMinutes: 50,
    objectives: [
      'Derive standing wave equations $y(x,t) = 2A\\sin(kx)\\cos(\\omega t)$ and locate nodes ($\\lambda/2$ apart) and antinodes.',
      'Calculate harmonic frequencies for stretched strings, open pipes, and closed pipes, including end correction ($e \\approx 0.6r$).',
      'Solve Melde’s string and resonance-tube speed-of-sound experiments.',
    ],
    fullNoteMarkdown: `## 1. Standing Wave Harmonics Comparison
Superposing $y_1 = A\\sin(kx - \\omega t)$ and $y_2 = A\\sin(kx + \\omega t)$ gives:
$$y(x,t) = [2A\\sin(kx)]\\cos(\\omega t)$$
- Adjacent **node-to-node** or **antinode-to-antinode** $= \\lambda/2$; **node-to-antinode** $= \\lambda/4$.

| Resonator | Boundary Conditions | Allowed Harmonics ($n$) | General Frequency $f_n$ |
| :--- | :--- | :---: | :---: |
| **Stretched String** ($L$) | Node – Node | All ($1, 2, 3, 4, \\dots$) | $\\dfrac{nv}{2L} = \\dfrac{n}{2L}\\sqrt{\\dfrac{F_T}{\\mu}}$ |
| **Open Organ Pipe** ($L$) | Antinode – Antinode | All ($1, 2, 3, 4, \\dots$) | $\\dfrac{nv}{2(L + 2e)}$ |
| **Closed Organ Pipe** ($L$) | Node – Antinode | **Odd ONLY ($1, 3, 5, \\dots$)** | $\\dfrac{nv}{4(L + e)}$ |

## 2. Worked Examples

### Worked Example 1 — Resonance Tube Experiment with End Correction
**Problem:** A $512\\,\\text{Hz}$ tuning fork resonates with a closed-end air column at shortest length $L_1 = 15.8\\,\\text{cm}$ and second resonance $L_2 = 49.0\\,\\text{cm}$. Find (a) the speed of sound in air, and (b) the end correction $e$ (and approximate tube radius $r$).

**Solution:**
- **(a)** Notice $L_2 - L_1 = \\lambda/2$ **cancels the unknown end correction $e$ completely!**
  $$\\frac{\\lambda}{2} = 49.0 - 15.8 = 33.2\\,\\text{cm} \\implies \\lambda = 0.664\\,\\text{m}$$
  $$v = f\\lambda = 512(0.664) = \\mathbf{340.0\\,\\text{m s}^{-1}}$$
- **(b)** From $L_1 + e = \\lambda/4 = 16.6\\,\\text{cm}$:
  $$e = 16.6 - 15.8 = \\mathbf{0.80\\,\\text{cm}} \\implies r \\approx \\frac{e}{0.6} = \\mathbf{1.3\\,\\text{cm}}$$

### Worked Example 2 — String Harmonics & Fret Ratio
**Problem:** A $0.650\\,\\text{m}$ guitar string ($\\mu = 1.2\\times 10^{-3}\\,\\text{kg m}^{-1}$) has fundamental $f_1 = 196\\,\\text{Hz}$. Find its tension $F_T$, the 3rd harmonic $f_3$, and where to place a finger to sound $294\\,\\text{Hz}$.

**Solution:**
- $v = 2Lf_1 = 2(0.650)(196) = 254.8\\,\\text{m s}^{-1} \\implies F_T = \\mu v^2 = (1.2\\times 10^{-3})(254.8)^2 = \\mathbf{77.9\\,\\text{N}}$.
- 3rd harmonic: $f_3 = 3(196) = \\mathbf{588\\,\\text{Hz}}$.
- Since $f_1 \\propto 1/L$: $L' = 0.650(196/294) = \\mathbf{0.433\\,\\text{m}}$ from bridge (finger **$0.217\\,\\text{m}$** from nut!).

## 3. Common Mistakes & Exam Traps
1. **Including even harmonics ($2f_1, 4f_1$) for a closed pipe:** Closed pipes support **ODD harmonics ONLY** ($f_1, 3f_1, 5f_1$)!
2. **Writing $v = 4L_1 f$ when end correction exists:** Use $L_2 - L_1 = \\lambda/2$ to eliminate $e$!

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** Two consecutive harmonics of a pipe are $300\\,\\text{Hz}$ and $500\\,\\text{Hz}$. Is it open or closed, and what is $f_1$?
   - *Solution:* Spacing $= 200\\,\\text{Hz}$; since $300$ is not a multiple of $200$, $f_1 = 200/2 = \\mathbf{100\\,\\text{Hz}}$ (ratio $3:5$ $\\implies$ **closed pipe**!).`,
    keyEquations: [
      { label: 'String / Open Pipe', expression: 'f_n = \\frac{nv}{2L} \\quad (n = 1, 2, 3, \\dots)' },
      { label: 'Closed Pipe', expression: 'f_n = \\frac{nv}{4L} \\quad (n = 1, 3, 5, \\dots)' },
      { label: 'End-Correction Elimination', expression: '\\lambda = 2(L_2 - L_1)' },
    ],
    examTips: [
      'Always test successive harmonic ratios: $f_{n+1} - f_n = f_1$ means open/string; $f_{n+1} - f_n = 2f_1$ means closed pipe!',
    ],
  },

  'phy103-t20': {
    estimatedMinutes: 50,
    objectives: [
      'Apply the acoustic Doppler equation $f\' = f\\dfrac{v \\pm v_O}{v \\mp v_S}$ with unmistakable sign logic.',
      'Solve moving-source + moving-observer, wall-echo reflection, and Mach cone shockwave ($\\sin\\theta = v/v_S$) problems.',
      'Introduce the relativistic Doppler shift for light/EM waves.',
    ],
    fullNoteMarkdown: `## 1. General Acoustic Doppler Formula
$$f' = f\\,\\frac{v \\pm v_O}{v \\mp v_S}$$
**Golden Sign Rule (never memorise blindly — check direction physically!):**
- Approaching **always raises** $f'$; receding **always lowers** $f'$.
- **Observer ($v_O$, numerator):** *toward* source $\\to +$; *away* $\\to -$.
- **Source ($v_S$, denominator):** *toward* observer $\\to -$; *away* $\\to +$.

- **Supersonic Mach cone:** $\\sin\\theta = \\dfrac{v}{v_S} = \\dfrac{1}{\\text{Ma}}$ ($\\text{Ma} = v_S/v > 1$).
- **Relativistic light Doppler:** $f' = f\\sqrt{\\dfrac{1 + \\beta}{1 - \\beta}}$ (approaching, $\\beta = v/c$).

## 2. Worked Examples

### Worked Example 1 — Two Moving Trains & Reflected Wall Echo
**Problem:** (a) An ambulance siren ($f = 800\\,\\text{Hz}$) speeds East at $30.0\\,\\text{m s}^{-1}$ toward a cyclist riding West at $10.0\\,\\text{m s}^{-1}$ ($v = 340\\,\\text{m s}^{-1}$). Find the heard frequency while approaching and after passing. (b) A bat flies at $8.0\\,\\text{m s}^{-1}$ straight toward a flat cave wall emitting $40.0\\,\\text{kHz}$ pulses. Find the echo frequency heard by the bat!

**Solution:**
- **(a)**
  - Approaching (both raise pitch $\\to +v_O, -v_S$):
    $$f_{\\text{app}} = 800\\,\\frac{340 + 10}{340 - 30} = 800\\,\\frac{350}{310} = \\mathbf{903.2\\,\\text{Hz}}$$
  - Receding (both lower pitch $\\to -v_O, +v_S$):
    $$f_{\\text{rec}} = 800\\,\\frac{340 - 10}{340 + 30} = 800\\,\\frac{330}{370} = \\mathbf{713.5\\,\\text{Hz}}$$
- **(b) Double Doppler shift** (wall acts first as stationary observer, then as stationary re-emitter!):
  $$f_{\\text{wall}} = f\\,\\frac{v}{v - v_b}, \\qquad f_{\\text{echo}} = f_{\\text{wall}}\\,\\frac{v + v_b}{v} = f\\,\\frac{v + v_b}{v - v_b}$$
  $$f_{\\text{echo}} = 40.0\\,\\frac{340 + 8.0}{340 - 8.0} = 40.0\\,\\frac{348}{332} = \\mathbf{41.93\\,\\text{kHz}}$$

### Worked Example 2 — Supersonic Jet Mach Cone
**Problem:** A jet flies at Mach $1.80$ at altitude $h = 4000\\,\\text{m}$ ($v = 340\\,\\text{m s}^{-1}$). Compute the Mach cone half-angle $\\theta$ and how far past an observer the jet flies before the sonic boom arrives.

**Solution:**
- $\\sin\\theta = 1/1.80 = 0.5556 \\implies \\mathbf{\\theta = 33.7^\\circ}$.
- Horizontal distance: $x = \\dfrac{h}{\\tan 33.7^\\circ} = \\dfrac{4000}{0.6682} = \\mathbf{5.99\\,\\text{km}}$ past overhead!

## 3. Common Mistakes & Exam Traps
1. **Using only the *relative* speed $v_{\\text{rel}} = v_S + v_O$ for sound:** Sound travels in a fixed medium (air), so moving source and moving observer are **NOT symmetric** — keep $v_O$ in the numerator and $v_S$ in the denominator!
2. **Forgetting the double shift on moving-object echoes (bats, radar, ultrasound blood flow).**

## 4. Self-Check Practice Exercises (with Full Solutions)
1. **Exercise 1:** A galaxy shows an H-$\\alpha$ line shifted from $656\\,\\text{nm}$ to $689\\,\\text{nm}$. Estimate its recession speed (non-relativistic $\\Delta\\lambda/\\lambda \\approx v/c$).
   - *Solution:* $v \\approx c(33/656) = 0.0503c = \\mathbf{1.51 \\times 10^7\\,\\text{m s}^{-1}}$.`,
    keyEquations: [
      { label: 'Acoustic Doppler Shift', expression: "f' = f\\,\\frac{v \\pm v_O}{v \\mp v_S}" },
      { label: 'Echo (Moving Bat/Wall)', expression: "f_{\\text{echo}} = f\\,\\frac{v + v_b}{v - v_b}" },
      { label: 'Mach Cone Angle', expression: '\\sin\\theta = \\frac{v}{v_S} = \\frac{1}{\\text{Ma}}' },
    ],
    examTips: [
      'Always sanity-check your Doppler answer before moving on: approaching MUST give $f\' > f$, receding MUST give $f\' < f$!',
      'In radar/ultrasound/bat problems, the moving target produces a **double Doppler shift**.',
    ],
  },
};
