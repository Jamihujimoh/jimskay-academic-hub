export const PHY103_EXAMPLES_B: Record<string, string> = {
  'phy103-t11': `

## Step-by-Step Worked Examples Bank: Second Law of Thermodynamics

### Example 1 — Refrigerator Minimum Electrical Power Input
**Problem:** A Carnot freezer maintains $-13^\\circ\\text{C}$ inside while rejecting heat to a kitchen at $27^\\circ\\text{C}$. If it removes $600\\,\\text{J/s}$ from food inside, find minimum power $W$ required.
- **Step 1 — Convert to Kelvin:** $T_C = 260\\,\\text{K}$, $T_H = 300\\,\\text{K}$.
- **Step 2 — Carnot COP:** $\\text{COP} = \\dfrac{T_C}{T_H - T_C} = \\dfrac{260}{300 - 260} = 6.5$.
- **Step 3 — Power:** $W = \\dfrac{Q_C}{\\text{COP}} = \\dfrac{600}{6.5} = \\mathbf{92.3\\,\\text{W}}$.`,

  'phy103-t12': `

## Step-by-Step Worked Examples Bank: Entropy

### Example 1 — Total Entropy Change When Melting Ice
**Problem:** Calculate $\\Delta S$ when $2.0\\,\\text{kg}$ of ice at $0^\\circ\\text{C}$ melts completely into water at $0^\\circ\\text{C}$ ($L_f = 3.36\\times 10^5\\,\\text{J/kg}$).
- **Step 1 — Convert $T$:** $T = 273\\,\\text{K}$.
- **Step 2 — Apply $\\Delta S = \\dfrac{+mL_f}{T}$:**
  $$\\Delta S = \\frac{2.0 \\times 3.36\\times 10^5}{273} = \\mathbf{+2462\\,\\text{J/K}}$$`,

  'phy103-t13': `

## Step-by-Step Worked Examples Bank: Simple Harmonic Motion (PHY 103)

### Example 1 — Finding Displacement From Phase Angle
**Problem:** An SHM particle moves as $x(t) = 0.08\\sin(10\\pi t + \\frac{\\pi}{6})\\,\\text{m}$. Find **(a)** frequency $f$, **(b)** position, and **(c)** velocity at $t = 0$.
- **Step 1 — Read $\\omega = 10\\pi \\implies f = \\frac{\\omega}{2\\pi} = \\mathbf{5.0\\,\\text{Hz}}$.**
- **Step 2 — Position at $t=0$:** $x(0) = 0.08\\sin(\\frac{\\pi}{6}) = 0.08(0.5) = \\mathbf{0.04\\,\\text{m}}$.
- **Step 3 — Velocity at $t=0$:** $v(t) = 0.8\\pi\\cos(10\\pi t + \\frac{\\pi}{6}) \\implies v(0) = 0.8\\pi\\left(\\frac{\\sqrt{3}}{2}\\right) = \\mathbf{2.18\\,\\text{m/s}}$.`,

  'phy103-t14': `

## Step-by-Step Worked Examples Bank: Wave Motion

### Example 1 — Reading All 6 Properties From a Wave Equation
**Problem:** A transverse wave is $y(x, t) = 0.05\\sin(4\\pi x + 120\\pi t)\\,\\text{m}$. Find **(a)** direction, **(b)** amplitude, **(c)** $\\lambda$, **(d)** $f$, **(e)** wave speed $v$, and **(f)** max particle speed $v_{p,\\max}$.
- **(a) Direction:** Same signs ($+$ and $+$) $\\implies$ **$-x$ direction**!
- **(b) Amplitude:** $A = \\mathbf{0.05\\,\\text{m}}$.
- **(c) Wavelength:** $k = 4\\pi = \\frac{2\\pi}{\\lambda} \\implies \\mathbf{\\lambda = 0.50\\,\\text{m}}$.
- **(d) Frequency:** $\\omega = 120\\pi = 2\\pi f \\implies \\mathbf{f = 60\\,\\text{Hz}}$.
- **(e) Wave speed:** $v = f\\lambda = 60(0.50) = \\mathbf{30\\,\\text{m/s}}$.
- **(f) Max particle speed:** $v_{p,\\max} = \\omega A = 120\\pi(0.05) = 6\\pi = \\mathbf{18.85\\,\\text{m/s}}$.`,

  'phy103-t15': `

## Step-by-Step Worked Examples Bank: Properties of Waves

### Example 1 — Double-Polariser Malus's Law Problem
**Problem:** Unpolarised light of intensity $I_0 = 80\\,\\text{W/m}^2$ passes through Polariser 1, then Polariser 2 oriented at $60^\\circ$ to Polariser 1. Find final transmitted intensity $I_2$.
- **Step 1 — After Polariser 1 (ALWAYS halves unpolarised light!):** $I_1 = \\frac{80}{2} = 40\\,\\text{W/m}^2$.
- **Step 2 — After Polariser 2 (Malus's Law $\\cos^2 60^\\circ = 0.25$):**
  $$I_2 = I_1\\cos^2 60^\\circ = 40(0.25) = \\mathbf{10\\,\\text{W/m}^2}$$`,

  'phy103-t16': `

## Step-by-Step Worked Examples Bank: Sound Waves

### Example 1 — Decibel Level Difference & Intensity Ratio
**Problem:** Sound level rises from $60\\,\\text{dB}$ to $83\\,\\text{dB}$. By what factor did sound intensity $I$ increase?
- **Step 1 — Find $\\Delta\\beta = 83 - 60 = 23\\,\\text{dB}$.**
- **Step 2 — Invert decibel formula:** $\\dfrac{I_2}{I_1} = 10^{\\Delta\\beta/10} = 10^{2.3} \\approx \\mathbf{200\\times}$! *(Mental check: $+20\\,\\text{dB} = 100\\times$, $+3\\,\\text{dB} = 2\\times \\implies 100\\times 2 = 200\\times$! $\\checkmark$)*`,

  'phy103-t17': `

## Step-by-Step Worked Examples Bank: Reflection & Refraction of Waves

### Example 1 — Wavelength Shift & Critical Angle in Glass–Water
**Problem:** Light ($\\lambda_{\\text{air}} = 600\\,\\text{nm}$) enters glass ($n_g = 1.50$) and meets water ($n_w = 1.33$). Find **(a)** wavelength inside glass and **(b)** critical angle for glass $\\to$ water.
- **(a)** $\\lambda_g = \\dfrac{\\lambda_{\\text{air}}}{n_g} = \\dfrac{600}{1.50} = \\mathbf{400\\,\\text{nm}}$ *(frequency unchanged!)*.
- **(b)** $\\sin\\theta_c = \\dfrac{n_w}{n_g} = \\dfrac{1.33}{1.50} = 0.8867 \\implies \\mathbf{\\theta_c = 62.5^\\circ}$.`,

  'phy103-t18': `

## Step-by-Step Worked Examples Bank: Superposition of Waves

### Example 1 — Determining Constructive vs Destructive Interference
**Problem:** Two in-phase speakers ($f = 680\\,\\text{Hz}$, $v = 340\\,\\text{m/s}$) sit $3.0\\,\\text{m}$ and $4.25\\,\\text{m}$ from a listener. Is the sound loud or silent?
- **Step 1 — Wavelength:** $\\lambda = \\frac{v}{f} = \\frac{340}{680} = 0.50\\,\\text{m}$.
- **Step 2 — Path difference:** $\\Delta x = 4.25 - 3.0 = 1.25\\,\\text{m}$.
- **Step 3 — Ratio $\\Delta x / \\lambda$:** $\\frac{1.25}{0.50} = 2.5 = \\left(2 + \\frac{1}{2}\\right)\\lambda \\implies$ **destructive interference (minimum / quiet)!**`,

  'phy103-t19': `

## Step-by-Step Worked Examples Bank: Stationary Waves

### Example 1 — Closed Resonance Tube Finding Speed of Sound (With End Correction!)
**Problem:** A $512\\,\\text{Hz}$ fork resonates with a closed pipe at shortest length $L_1 = 15.8\\,\\text{cm}$ and next resonance at $L_2 = 49.0\\,\\text{cm}$. Find speed of sound $v$ and end correction $e$.
- **Step 1 — Subtract to kill $e$:** $L_2 - L_1 = \\frac{\\lambda}{2} = 49.0 - 15.8 = 33.2\\,\\text{cm} \\implies \\lambda = 66.4\\,\\text{cm} = 0.664\\,\\text{m}$.
- **Step 2 — Speed of sound:** $v = f\\lambda = 512(0.664) = \\mathbf{340\\,\\text{m/s}}$.
- **Step 3 — End correction:** $L_1 + e = \\frac{\\lambda}{4} = 16.6\\,\\text{cm} \\implies e = 16.6 - 15.8 = \\mathbf{0.8\\,\\text{cm}}$.`,

  'phy103-t20': `

## Step-by-Step Worked Examples Bank: Doppler Effect

### Example 1 — Approaching vs Receding Siren
**Problem:** An ambulance siren emits $f = 700\\,\\text{Hz}$ while moving at $v_s = 30\\,\\text{m/s}$ ($v_{\\text{sound}} = 340\\,\\text{m/s}$). Find the frequency heard by a stationary pedestrian **(a)** before it passes and **(b)** after it passes.
- **(a) Approaching (higher pitch $\\implies$ minus on bottom!):**
  $$f_{\\text{in}} = 700\\left(\\frac{340}{340 - 30}\\right) = 700\\left(\\frac{340}{310}\\right) = \\mathbf{767.7\\,\\text{Hz}}$$
- **(b) Receding (lower pitch $\\implies$ plus on bottom!):**
  $$f_{\\text{out}} = 700\\left(\\frac{340}{340 + 30}\\right) = 700\\left(\\frac{340}{370}\\right) = \\mathbf{643.2\\,\\text{Hz}}$$`,
};
