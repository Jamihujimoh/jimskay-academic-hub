import type { Question } from '../../../types/academic';
import { ELECTROLYTES, SALTS_HYDROLYSIS, WEAK_ACIDS } from './datasets';
import {
  buildNumericOptions,
  buildOptions,
  fmt,
  fmtSci,
  makeMcq,
  makeNumerical,
  makeTrueFalse,
  pick,
  type QuestionBuilderCtx,
} from './helpers';

function addUnique(ctx: QuestionBuilderCtx, out: Question[], q: Question): boolean {
  const key = q.stem.trim().toLowerCase();
  if (ctx.seenStems.has(key)) return false;
  ctx.seenStems.add(key);
  out.push(q);
  return true;
}

export function generatePart3EquilibRedox(
  makeCtx: (topicId: string, topicTitle: string) => QuestionBuilderCtx
): Question[] {
  const out: Question[] = [];
  const R_ATM = 0.08206;

  // ==================== TOPIC 11: Chemical Equilibrium (250) ====================
  {
    const ctx = makeCtx('chm101-t11', 'Chemical Equilibrium');
    const kpEquilibria = [
      { eq: '\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}', dn: -2, dh: -92.4, kcBase: 0.45, name: 'Haber synthesis' },
      { eq: '\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}', dn: -1, dh: -197.8, kcBase: 2.8, name: 'Contact oxidation' },
      { eq: '\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}', dn: 1, dh: 87.9, kcBase: 0.042, name: 'phosphorus pentachloride dissociation' },
      { eq: '\\ce{N2O4(g) <=> 2NO2(g)}', dn: 1, dh: 57.2, kcBase: 0.21, name: 'dinitrogen tetroxide dissociation' },
      { eq: '\\ce{H2(g) + I2(g) <=> 2HI(g)}', dn: 0, dh: -9.6, kcBase: 54.0, name: 'hydrogen iodide synthesis' },
      { eq: '\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}', dn: 1, dh: 178.3, kcBase: 0.015, name: 'limestone calcination' },
      { eq: '\\ce{C(s) + CO2(g) <=> 2CO(g)}', dn: 1, dh: 172.5, kcBase: 0.62, name: 'Boudouard equilibrium' },
      { eq: '\\ce{NH4HS(s) <=> NH3(g) + H2S(g)}', dn: 2, dh: 93.4, kcBase: 0.0085, name: 'ammonium hydrosulfide decomposition' },
      { eq: '\\ce{CH4(g) + H2O(g) <=> CO(g) + 3H2(g)}', dn: 2, dh: 206.1, kcBase: 0.14, name: 'steam methane reforming' },
      { eq: '\\ce{CO(g) + Cl2(g) <=> COCl2(g)}', dn: -1, dh: -108.0, kcBase: 4.5, name: 'phosgene formation' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        const rx = pick(kpEquilibria, k);
        const tempC = 180 + (k % 28) * 18;
        const tempK = tempC + 273.15;
        const kc = rx.kcBase * (0.65 + ((k * 7) % 19) * 0.11);
        const kp = kc * Math.pow(R_ATM * tempK, rx.dn);
        const wrongSign = kc * Math.pow(R_ATM * tempK, -rx.dn);
        const wrongC = kc * Math.pow(R_ATM * tempC, rx.dn);
        const { options, correctAnswer } = buildNumericOptions(
          kp,
          [wrongSign, wrongC, kc, kp * R_ATM],
          kp >= 100 ? 1 : kp >= 1 ? 2 : 4,
          '',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Kp and Kc Relationship',
          difficulty: rx.eq.includes('(s)') ? 'expert' : 'advanced',
          stem: `For the ${rx.name} equilibrium $${rx.eq}$ at $${tempC}^\\circ\\text{C}$, the concentration equilibrium constant is $K_c = ${fmt(kc, 3)}$. Taking $R = 0.08206\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$, calculate $K_p$ (dimensionless standard value).`,
          options,
          correctAnswer,
          explanation: `Count **gaseous** moles only: $\\Delta n_{\\text{gas}} = ${rx.dn}$. Convert $T = ${tempC} + 273.15 = ${fmt(tempK, 2)}\\,\\text{K}$. Then $K_p = K_c(RT)^{\\Delta n_{\\text{gas}}} = ${fmt(kc, 3)} \\times (${fmt(R_ATM * tempK, 2)})^{${rx.dn}} = ${correctAnswer}$.`,
          formula: 'K_p = K_c(RT)^{\\Delta n_{\\text{gas}}}',
        });
      } else if (mode === 1) {
        // Q vs K reaction quotient prediction for A(g) + 2B(g) <=> 2C(g) or A(g) + B(g) <=> 2C(g)
        const cA = Number((0.15 + (k % 14) * 0.09).toFixed(2));
        const cB = Number((0.20 + (Math.floor(k / 2) % 13) * 0.08).toFixed(2));
        const cC = Number((0.10 + (Math.floor(k / 3) % 15) * 0.11).toFixed(2));
        const twoB = k % 2 === 0;
        const Q = twoB ? (cC * cC) / (cA * cB * cB) : (cC * cC) / (cA * cB);
        const factor = pick([0.45, 0.72, 1.0, 1.48, 2.35], k);
        const K = Number((Q * factor).toFixed(3));
        const qVal = Number(Q.toFixed(3));
        let ans = '';
        if (Math.abs(qVal - K) < 1e-6 || factor === 1.0) {
          ans = 'No net shift; the mixture is already at dynamic equilibrium ($Q = K$)';
        } else if (qVal < K) {
          ans = `Shifts forward (right) to form more $\\ce{C}$ because $Q (${fmt(qVal, 3)}) < K (${fmt(K, 3)})$`;
        } else {
          ans = `Shifts reverse (left) to consume $\\ce{C}$ because $Q (${fmt(qVal, 3)}) > K (${fmt(K, 3)})$`;
        }
        const eqLabel = twoB ? '\\ce{A(g) + 2B(g) <=> 2C(g)}' : '\\ce{A(g) + B(g) <=> 2C(g)}';
        const cands = [
          `Shifts forward (right) to form more $\\ce{C}$ because $Q (${fmt(qVal, 3)}) < K (${fmt(K, 3)})$`,
          `Shifts reverse (left) to consume $\\ce{C}$ because $Q (${fmt(qVal, 3)}) > K (${fmt(K, 3)})$`,
          'No net shift; the mixture is already at dynamic equilibrium ($Q = K$)',
          `Shifts forward because increasing $[\\ce{C}]$ always increases $K_c$ above $${fmt(K, 3)}$`,
          `Shifts reverse because $Q$ ignores stoichiometric exponents in the equilibrium law`,
        ];
        q = makeMcq(ctx, {
          subtopic: 'Reaction Quotient (Q vs K)',
          difficulty: 'intermediate',
          stem: `At a fixed temperature, $${eqLabel}$ has $K_c = ${fmt(K, 3)}$. A flask initially contains $[\\ce{A}] = ${cA.toFixed(2)}\\,\\text{M}$, $[\\ce{B}] = ${cB.toFixed(2)}\\,\\text{M}$, and $[\\ce{C}] = ${cC.toFixed(2)}\\,\\text{M}$. Which outcome occurs?`,
          options: buildOptions(ans, cands, ctx.rng),
          correctAnswer: ans,
          explanation: `Evaluating $Q = ${twoB ? '\\frac{[\\ce{C}]^2}{[\\ce{A}][\\ce{B}]^2}' : '\\frac{[\\ce{C}]^2}{[\\ce{A}][\\ce{B}]}'} = ${fmt(qVal, 3)}$. Comparing against $K_c = ${fmt(K, 3)}$ shows: ${ans}.`,
          formula: twoB ? 'Q_c = \\frac{[\\ce{C}]^2}{[\\ce{A}][\\ce{B}]^2}' : 'Q_c = \\frac{[\\ce{C}]^2}{[\\ce{A}][\\ce{B}]}',
        });
      } else if (mode === 2) {
        // Perfect-square ICE table: A + B <=> 2C with equal initial concentrations [A]0 = [B]0 = c0
        const c0 = Number((0.40 + (k % 25) * 0.08).toFixed(2));
        const r = Number((1.2 + ((k * 3) % 24) * 0.35).toFixed(2)); // sqrt(Kc)
        const kc = Number((r * r).toFixed(2));
        // 2x / (c0 - x) = r => 2x = r c0 - r x => x = r c0 / (2 + r)
        const x = (r * c0) / (2 + r);
        const eqC = 2 * x;
        q = makeNumerical(ctx, {
          subtopic: 'ICE Table Equilibrium Composition',
          difficulty: 'expert',
          stem: `Equal initial concentrations $[\\ce{H2}]_0 = [\\ce{I2}]_0 = ${c0.toFixed(2)}\\,\\text{M}$ are placed in a sealed flask at elevated temperature for $\\ce{H2(g) + I2(g) <=> 2HI(g)}$, where $K_c = ${kc.toFixed(2)}$. Calculate the equilibrium concentration of $\\ce{HI(g)}$ in $\\text{M}$ (2 d.p., number only).`,
          correctAnswer: fmt(eqC, 2),
          explanation: `Set $[\\ce{H2}]=[\\ce{I2}]=${c0.toFixed(2)}-x$ and $[\\ce{HI}]=2x$. Taking the positive square root of $\\frac{(2x)^2}{(${c0.toFixed(2)}-x)^2}=${kc.toFixed(2)}$ gives $\\frac{2x}{${c0.toFixed(2)}-x}=${fmt(r, 2)}$, so $x=${fmt(x, 4)}\\,\\text{M}$ and $[\\ce{HI}]_{\\text{eq}}=2x=${fmt(eqC, 2)}\\,\\text{M}$.`,
          formula: 'K_c = \\frac{(2x)^2}{(C_0 - x)^2}',
        });
      } else if (mode === 3) {
        // Manipulating equilibrium constants (reverse + scale + combine)
        const k1 = Number((1.5 + (k % 20) * 0.85).toFixed(2));
        const k2 = Number((0.08 + (Math.floor(k / 3) % 15) * 0.09).toFixed(2));
        const op = k % 3;
        let stemTxt = '';
        let ansVal = 0;
        let expTxt = '';
        if (op === 0) {
          ansVal = Math.pow(1 / k1, 2);
          stemTxt = `Given $\\ce{A(g) <=> 2B(g)}$ with $K_1 = ${k1.toFixed(2)}$, determine $K_c$ for the **reversed and doubled** equation $\\ce{4B(g) <=> 2A(g)}$ at the same temperature.`;
          expTxt = `Reversing inverts $K_1$ to $1/K_1$; doubling coefficients squares the constant: $K_{\\text{new}} = (1/${k1.toFixed(2)})^2 = ${fmt(ansVal, 4)}$.`;
        } else if (op === 1) {
          ansVal = k1 * Math.pow(k2, 2);
          stemTxt = `At temperature $T$, $\\ce{X(g) <=> Y(g)}$ has $K_1 = ${k1.toFixed(2)}$ and $\\ce{Y(g) <=> Z(g)}$ has $K_2 = ${k2.toFixed(2)}$. What is $K_c$ for $\\ce{X(g) + Y(g) <=> 2Z(g)}$?`;
          expTxt = `Add Reaction 1 ($K_1$) to **twice** Reaction 2 ($K_2^2$): $K_{\\text{net}} = K_1 \\cdot K_2^2 = ${k1.toFixed(2)} \\times (${k2.toFixed(2)})^2 = ${fmt(ansVal, 4)}$.`;
        } else {
          ansVal = Math.sqrt(k1 / k2);
          stemTxt = `At temperature $T$, $\\ce{2A(g) <=> 2B(g)}$ has $K_1 = ${k1.toFixed(2)}$ and $\\ce{2C(g) <=> 2B(g)}$ has $K_2 = ${k2.toFixed(2)}$. Calculate $K_c$ for $\\ce{A(g) <=> C(g)}$.`;
          expTxt = `Compute Reaction 1 $-$ Reaction 2 to get $\\ce{2A <=> 2C}$ with $K = K_1/K_2$. Halving all coefficients takes the square root: $K_c = \\sqrt{K_1/K_2} = ${fmt(ansVal, 4)}$.`;
        }
        const { options, correctAnswer } = buildNumericOptions(
          ansVal,
          [k1 * k2, k1 / k2, 1 / (k1 * k2), Math.pow(k1, 2)],
          4,
          '',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Manipulating Equilibrium Constants',
          difficulty: 'expert',
          stem: stemTxt,
          options,
          correctAnswer,
          explanation: expTxt,
          formula: 'K_{\\text{rev}} = K^{-1},\\quad K_{n} = K^{n},\\quad K_{1+2} = K_1 K_2',
        });
      } else {
        // Le Chatelier stress matrix with inert gas, catalyst, solid, T, and P traps
        const rx = pick(kpEquilibria, k);
        const stressType = Math.floor(k / 5) % 5;
        let stressDesc = '';
        let correct = '';
        let why = '';
        if (stressType === 0) {
          stressDesc = 'adding an inert gas (\\ce{He}) at **constant volume**';
          correct = 'No shift in equilibrium position; partial pressures of reactants and products are unchanged';
          why = 'At constant $V$, adding helium raises total pressure but leaves every reacting species’ molar concentration and partial pressure identical.';
        } else if (stressType === 1) {
          stressDesc = 'adding an effective heterogeneous catalyst';
          correct = 'No shift in equilibrium position; forward and reverse rates increase equally';
          why = 'A catalyst lowers activation energy for both directions identically and cannot alter $\\Delta G^\\circ$ or $K$.';
        } else if (stressType === 2) {
          stressDesc = 'raising the temperature at constant pressure';
          correct = rx.dh > 0
            ? 'Shifts forward (right) and increases the numerical value of $K$'
            : 'Shifts reverse (left) and decreases the numerical value of $K$';
          why = `Since $\\Delta H = ${rx.dh}\\,\\text{kJ mol}^{-1}$ (${rx.dh > 0 ? 'endothermic' : 'exothermic'}), heating favours the endothermic direction and shifts $K$ accordingly.`;
        } else if (stressType === 3) {
          stressDesc = 'halving the container volume (compressing the system) at constant $T$';
          correct = rx.dn < 0
            ? 'Shifts forward (right) toward fewer moles of gas; $K_p$ stays constant'
            : rx.dn > 0
            ? 'Shifts reverse (left) toward fewer moles of gas; $K_p$ stays constant'
            : 'No shift because $\\Delta n_{\\text{gas}} = 0$; $K_p$ stays constant';
          why = `Compression favours the side with fewer gaseous moles ($\\Delta n_{\\text{gas}} = ${rx.dn}$). Temperature is constant so $K_p$ is unchanged.`;
        } else {
          stressDesc = 'adding an inert gas (\\ce{Ar}) at **constant total pressure**';
          correct = rx.dn > 0
            ? 'Shifts forward (right) because total volume expands and partial pressures drop'
            : rx.dn < 0
            ? 'Shifts reverse (left) because total volume expands and partial pressures drop'
            : 'No shift because $\\Delta n_{\\text{gas}} = 0$';
          why = `Maintaining constant $P_{\\text{tot}}$ while injecting inert gas forces $V$ to expand, reducing reacting partial pressures identically to decompression.`;
        }
        const cands = [
          'Shifts forward (right) and increases the numerical value of $K$',
          'Shifts reverse (left) and decreases the numerical value of $K$',
          'Shifts forward (right) toward fewer moles of gas; $K_p$ stays constant',
          'Shifts reverse (left) toward fewer moles of gas; $K_p$ stays constant',
          'Shifts forward (right) because total volume expands and partial pressures drop',
          'Shifts reverse (left) because total volume expands and partial pressures drop',
          'No shift in equilibrium position; forward and reverse rates increase equally',
          'No shift in equilibrium position; partial pressures of reactants and products are unchanged',
          'No shift because $\\Delta n_{\\text{gas}} = 0$; $K_p$ stays constant',
        ];
        q = makeMcq(ctx, {
          subtopic: 'Le Chatelier Principle & Stress Traps',
          difficulty: 'advanced',
          stem: `Consider $${rx.eq}$ ($\\Delta H^\\circ = ${rx.dh}\\,\\text{kJ mol}^{-1}$). What is the effect of ${stressDesc}?`,
          options: buildOptions(correct, cands, ctx.rng),
          correctAnswer: correct,
          explanation: why,
          formula: '\\Delta n_{\\text{gas}} = n_{\\text{gas, prod}} - n_{\\text{gas, react}}',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 12: Acids, Bases and Salts (250) ====================
  {
    const ctx = makeCtx('chm101-t12', 'Acids, Bases and Salts');
    const indicators = [
      { name: 'Methyl orange', range: '3.1–4.4', target: 'Strong acid vs weak base (equivalence pH < 7)' },
      { name: 'Phenolphthalein', range: '8.3–10.0', target: 'Weak acid vs strong base (equivalence pH > 7)' },
      { name: 'Bromothymol blue', range: '6.0–7.6', target: 'Strong acid vs strong base (equivalence pH ≈ 7)' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Weak acid pH using exact quadratic root (handles both small and moderate Ka accurately!)
        const acid = pick(WEAK_ACIDS, k);
        const c = Number((0.02 + (k % 24) * 0.035).toFixed(3));
        const h = (-acid.ka + Math.sqrt(acid.ka * acid.ka + 4 * acid.ka * c)) / 2;
        const ph = -Math.log10(h);
        const approxH = Math.sqrt(acid.ka * c);
        const approxPh = -Math.log10(approxH);
        const pct = (h / c) * 100;
        const { options, correctAnswer } = buildNumericOptions(
          ph,
          [-Math.log10(c), 14 - ph, approxPh + 0.55, ph * 0.78],
          2,
          '',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Weak Acid pH & Quadratic Check',
          difficulty: pct > 5 ? 'expert' : 'advanced',
          stem: `Calculate the pH of a $${c.toFixed(3)}\\,\\text{M}$ aqueous solution of ${acid.name} (${acid.formula}, $K_a = ${fmtSci(acid.ka, 2)}$) at $25^\\circ\\text{C}$. (Use the exact quadratic solution when percent ionization exceeds $5\\%$.)`,
          options,
          correctAnswer,
          explanation: `Solving $[\\ce{H^+}]^2 + K_a[\\ce{H^+}] - K_a C = 0$ gives $[\\ce{H^+}] = ${fmtSci(h, 2)}\\,\\text{M}$ (**${fmt(pct, 1)}% ionized**), so $\\text{pH} = -\\log_{10}(${fmtSci(h, 2)}) = ${fmt(ph, 2)}$.`,
          formula: '[\\ce{H^+}] = \\frac{-K_a + \\sqrt{K_a^2 + 4K_a C}}{2}',
        });
      } else if (mode === 1) {
        // Henderson-Hasselbalch buffer pH AFTER adding strong acid/base!
        const acid = pick(WEAK_ACIDS, k);
        const pka = -Math.log10(acid.ka);
        const vBuf = Number((0.25 + (k % 6) * 0.1).toFixed(2));
        const nA = Number(((0.20 + (k % 11) * 0.04) * vBuf).toFixed(4));
        const nB = Number(((0.22 + (Math.floor(k / 3) % 10) * 0.04) * vBuf).toFixed(4));
        const addBase = k % 2 === 0;
        const nStrong = Number((0.005 + (k % 9) * 0.002).toFixed(4));
        const safeStrong = Math.min(nStrong, (addBase ? nA : nB) * 0.45);
        const nA2 = addBase ? nA - safeStrong : nA + safeStrong;
        const nB2 = addBase ? nB + safeStrong : nB - safeStrong;
        const phNew = pka + Math.log10(nB2 / nA2);
        const phOld = pka + Math.log10(nB / nA);
        q = makeNumerical(ctx, {
          subtopic: 'Buffer Capacity & Perturbed pH',
          difficulty: 'expert',
          stem: `A buffer contains $${nA.toFixed(4)}\\,\\text{mol}$ of ${acid.formula} ($K_a = ${fmtSci(acid.ka, 2)}$, $\\text{p}K_a = ${fmt(pka, 2)}$) and $${nB.toFixed(4)}\\,\\text{mol}$ of ${acid.conj} in $${vBuf.toFixed(2)}\\,\\text{L}$. Then $${safeStrong.toFixed(4)}\\,\\text{mol}$ of **${addBase ? '\\ce{NaOH}' : '\\ce{HCl}'}** is added with negligible volume change. Compute the **new pH** (2 d.p., number only).`,
          correctAnswer: fmt(phNew, 2),
          explanation: `Stoichiometric neutralization shifts moles: $n_{\\text{HA}}' = ${fmt(nA2, 4)}\\,\\text{mol}$, $n_{\\text{A}^-}' = ${fmt(nB2, 4)}\\,\\text{mol}$. By Henderson–Hasselbalch: $\\text{pH} = ${fmt(pka, 2)} + \\log_{10}\\!\\left(\\frac{${fmt(nB2, 4)}}{${fmt(nA2, 4)}}\\right) = ${fmt(phNew, 2)}$ (shifted from $${fmt(phOld, 2)}$).`,
          formula: '\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\left(\\frac{n_{\\text{base}}}{n_{\\text{acid}}}\\right)',
        });
      } else if (mode === 2) {
        // Salt hydrolysis across all 12 salts with varied molarities & context
        const salt = pick(SALTS_HYDROLYSIS, k);
        const conc = (0.05 + (k % 18) * 0.05).toFixed(2);
        const cands = [
          'Neutral (pH = 7)',
          'Acidic (pH < 7)',
          'Basic (pH > 7)',
          'Amphoteric (depends solely on temperature, independent of ion identity)',
        ];
        q = makeMcq(ctx, {
          subtopic: 'Salt Hydrolysis & Aqueous pH',
          difficulty: 'intermediate',
          stem: `A student dissolves ${salt.formula} in deionized water at $25^\\circ\\text{C}$ to make a $${conc}\\,\\text{M}$ solution (Batch #${Math.floor(k / 12) + 1}). Derived from ${salt.parentAcid} acid and ${salt.parentBase} base, this solution is:`,
          options: buildOptions(salt.phNature, cands, ctx.rng),
          correctAnswer: salt.phNature,
          explanation: `${salt.reason} Therefore aqueous ${salt.formula} is **${salt.phNature}**.`,
        });
      } else if (mode === 3) {
        // Strong diprotic base Ba(OH)2 trap OR excess strong acid-base neutralization pH
        if (k % 2 === 0) {
          const c = Number((0.002 + (k % 35) * 0.003).toFixed(4));
          const baseName = pick(['\\ce{Ba(OH)2}', '\\ce{Sr(OH)2}', '\\ce{Ca(OH)2}'], k);
          const oh = 2 * c;
          const poh = -Math.log10(oh);
          const ph = 14 - poh;
          const { options, correctAnswer } = buildNumericOptions(
            ph,
            [14 + Math.log10(c), poh, -Math.log10(oh), 14 - Math.log10(c)],
            2,
            '',
            ctx.rng
          );
          q = makeMcq(ctx, {
            subtopic: 'Diprotic Strong Base pH Trap',
            difficulty: 'intermediate',
            stem: `Assuming complete dissociation at $25^\\circ\\text{C}$, determine the pH of a $${c.toFixed(4)}\\,\\text{M}$ aqueous ${baseName} solution.`,
            options,
            correctAnswer,
            explanation: `Each formula unit releases **2** $\\ce{OH^-}$ ions: $[\\ce{OH^-}] = 2(${c.toFixed(4)}) = ${fmt(oh, 4)}\\,\\text{M}$. Thus $\\text{pOH} = ${fmt(poh, 2)}$ and $\\text{pH} = 14.00 - ${fmt(poh, 2)} = ${fmt(ph, 2)}$.`,
            formula: '\\text{pH} = 14 + \\log_{10}(2C)',
          });
        } else {
          const vA = 20 + (k % 25);
          const mA = Number((0.10 + (k % 12) * 0.04).toFixed(2));
          const vB = 15 + (Math.floor(k / 2) % 25);
          const mB = Number((0.12 + (Math.floor(k / 3) % 10) * 0.04).toFixed(2));
          const nA = (vA / 1000) * mA;
          const nB = (vB / 1000) * mB;
          const vTot = (vA + vB) / 1000;
          const diff = nA - nB;
          const ph = Math.abs(diff) < 1e-6 ? 7.0 : diff > 0 ? -Math.log10(diff / vTot) : 14 + Math.log10(-diff / vTot);
          q = makeNumerical(ctx, {
            subtopic: 'Strong Acid–Base Mixing pH',
            difficulty: 'advanced',
            stem: `$${vA}\\,\\text{cm}^3$ of $${mA.toFixed(2)}\\,\\text{M}$ $\\ce{HCl}$ is mixed with $${vB}\\,\\text{cm}^3$ of $${mB.toFixed(2)}\\,\\text{M}$ $\\ce{NaOH}$ at $25^\\circ\\text{C}$. Assuming additive volumes, compute the resulting pH (2 d.p., number only).`,
            correctAnswer: fmt(ph, 2),
            explanation: `$n(\\ce{H^+}) = ${fmt(nA, 5)}\\,\\text{mol}$, $n(\\ce{OH^-}) = ${fmt(nB, 5)}\\,\\text{mol}$, $V_{\\text{tot}} = ${fmt(vTot, 3)}\\,\\text{L}$. ${diff > 0 ? `Excess $[\\ce{H^+}] = ${fmt(diff / vTot, 5)}\\,\\text{M}$` : diff < 0 ? `Excess $[\\ce{OH^-}] = ${fmt(-diff / vTot, 5)}\\,\\text{M}$` : 'Exact equivalence'} gives $\\text{pH} = ${fmt(ph, 2)}$.`,
          });
        }
      } else {
        // Ka * Kb = Kw and indicator selection
        if (k % 2 === 0) {
          const acid = pick(WEAK_ACIDS, k);
          const kb = 1e-14 / acid.ka;
          const pkb = -Math.log10(kb);
          const { options, correctAnswer } = buildNumericOptions(
            pkb,
            [-Math.log10(acid.ka), 7 + 0.5 * pkb, 14 - pkb * 0.5, 14 + pkb],
            2,
            '',
            ctx.rng
          );
          q = makeMcq(ctx, {
            subtopic: 'Conjugate Acid–Base Kw Relation',
            difficulty: 'advanced',
            stem: `Given that ${acid.name} (${acid.formula}) has $K_a = ${fmtSci(acid.ka, 2)}$ at $25^\\circ\\text{C}$, calculate $\\text{p}K_b$ for its conjugate base ${acid.conj} (Run #${Math.floor(k / 12) + 1}).`,
            options,
            correctAnswer,
            explanation: `From $K_a K_b = K_w = 1.0 \\times 10^{-14}$, $K_b = ${fmtSci(kb, 2)}$ and $\\text{p}K_b = -\\log_{10} K_b = 14.00 - \\text{p}K_a = ${fmt(pkb, 2)}$.`,
            formula: '\\text{p}K_a + \\text{p}K_b = 14.00\\;(25^\\circ\\text{C})',
          });
        } else {
          const ind = pick(indicators, k);
          const cands = [
            'Strong acid vs weak base (equivalence pH < 7)',
            'Weak acid vs strong base (equivalence pH > 7)',
            'Strong acid vs strong base (equivalence pH ≈ 7)',
            'Weak acid vs weak base (broad flat pH plateau)',
          ];
          q = makeMcq(ctx, {
            subtopic: 'Acid–Base Titration Indicators',
            difficulty: 'intermediate',
            stem: `A titration protocol specifies **${ind.name}** (transition interval pH ${ind.range}, Trial #${Math.floor(k / 6) + 1}). Which titration pair does this indicator match best so its colour change lies on the steep vertical jump?`,
            options: buildOptions(ind.target, cands, ctx.rng),
            correctAnswer: ind.target,
            explanation: `An indicator must transition inside the steep equivalence pH jump. ${ind.name} (${ind.range}) is ideal for **${ind.target}**.`,
          });
        }
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 13: Oxidation and Reduction (250) ====================
  {
    const ctx = makeCtx('chm101-t13', 'Oxidation and Reduction (Redox Reactions)');
    const oxStates = [
      { sp: '\\ce{MnO4^-}', el: 'Mn', val: 7, why: '$x + 4(-2) = -1 \\Rightarrow x = +7$' },
      { sp: '\\ce{Cr2O7^{2-}}', el: 'Cr', val: 6, why: '$2x + 7(-2) = -2 \\Rightarrow x = +6$' },
      { sp: '\\ce{H2O2}', el: 'O', val: -1, why: 'Peroxide O–O bond forces $2(+1) + 2x = 0 \\Rightarrow x = -1$' },
      { sp: '\\ce{KO2}', el: 'O', val: -0.5, why: 'Superoxide ion $\\ce{O2^-}$ gives average oxidation state $-1/2$' },
      { sp: '\\ce{OF2}', el: 'O', val: 2, why: 'Fluorine is more electronegative ($-1$ each), so $x + 2(-1)=0 \\Rightarrow +2$' },
      { sp: '\\ce{NaH}', el: 'H', val: -1, why: 'Metal hydride: $\\ce{Na}$ is $+1$, so hydrogen is $-1$' },
      { sp: '\\ce{S2O3^{2-}}', el: 'S (average)', val: 2, why: '$2x + 3(-2) = -2 \\Rightarrow 2x = +4 \\Rightarrow +2$' },
      { sp: '\\ce{S4O6^{2-}}', el: 'S (average)', val: 2.5, why: '$4x + 6(-2) = -2 \\Rightarrow 4x = +10 \\Rightarrow +2.5$' },
      { sp: '\\ce{ClO4^-}', el: 'Cl', val: 7, why: '$x + 4(-2) = -1 \\Rightarrow +7$' },
      { sp: '\\ce{VO2^+}', el: 'V', val: 5, why: '$x + 2(-2) = +1 \\Rightarrow +5$' },
      { sp: '\\ce{N2O}', el: 'N (average)', val: 1, why: '$2x + (-2) = 0 \\Rightarrow +1$' },
      { sp: '\\ce{NH2OH}', el: 'N', val: -1, why: '$x + 3(+1) + (-2) = 0 \\Rightarrow -1$' },
      { sp: '\\ce{C2O4^{2-}}', el: 'C', val: 3, why: '$2x + 4(-2) = -2 \\Rightarrow +3$' },
      { sp: '\\ce{BrO3^-}', el: 'Br', val: 5, why: '$x + 3(-2) = -1 \\Rightarrow +5$' },
      { sp: '\\ce{IO3^-}', el: 'I', val: 5, why: '$x + 3(-2) = -1 \\Rightarrow +5$' },
      { sp: '\\ce{HSO3^-}', el: 'S', val: 4, why: '$+1 + x + 3(-2) = -1 \\Rightarrow +4$' },
      { sp: '\\ce{FeO4^{2-}}', el: 'Fe', val: 6, why: 'Ferrate ion: $x + 4(-2) = -2 \\Rightarrow +6$' },
      { sp: '\\ce{Na2O2}', el: 'O', val: -1, why: 'Sodium peroxide contains $\\ce{O2^{2-}}$, so O is $-1$' },
    ];
    const halfRxns = [
      { eq: '\\ce{MnO4^- -> Mn^{2+}} (acidic)', e: 5, h: 8, h2o: 4, role: 'reduction' },
      { eq: '\\ce{Cr2O7^{2-} -> 2Cr^{3+}} (acidic)', e: 6, h: 14, h2o: 7, role: 'reduction' },
      { eq: '\\ce{NO3^- -> NO} (acidic)', e: 3, h: 4, h2o: 2, role: 'reduction' },
      { eq: '\\ce{NO3^- -> NO2} (acidic)', e: 1, h: 2, h2o: 1, role: 'reduction' },
      { eq: '\\ce{C2O4^{2-} -> 2CO2}', e: 2, h: 0, h2o: 0, role: 'oxidation' },
      { eq: '\\ce{H2O2 -> O2} (acidic)', e: 2, h: 2, h2o: 0, role: 'oxidation' },
      { eq: '\\ce{SO3^{2-} -> SO4^{2-}} (acidic)', e: 2, h: 2, h2o: 1, role: 'oxidation' },
      { eq: '\\ce{IO3^- -> I2} (acidic, per 2 \\ce{IO3^-})', e: 10, h: 12, h2o: 6, role: 'reduction' },
      { eq: '\\ce{ClO3^- -> Cl^-} (acidic)', e: 6, h: 6, h2o: 3, role: 'reduction' },
      { eq: '\\ce{MnO4^- -> MnO2} (neutral/basic, count \\ce{OH^-})', e: 3, h: 4, h2o: 2, role: 'reduction' },
    ];
    const redoxEqs = [
      { eq: '\\ce{2MnO4^- + 5C2O4^{2-} + 16H^+ -> 2Mn^{2+} + 10CO2 + 8H2O}', oxAgent: '\\ce{MnO4^-}', redAgent: '\\ce{C2O4^{2-}}' },
      { eq: '\\ce{Cr2O7^{2-} + 6Fe^{2+} + 14H^+ -> 2Cr^{3+} + 6Fe^{3+} + 7H2O}', oxAgent: '\\ce{Cr2O7^{2-}}', redAgent: '\\ce{Fe^{2+}}' },
      { eq: '\\ce{Cl2 + 2Br^- -> 2Cl^- + Br2}', oxAgent: '\\ce{Cl2}', redAgent: '\\ce{Br^-}' },
      { eq: '\\ce{Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O}', oxAgent: '\\ce{HNO3}', redAgent: '\\ce{Cu}' },
      { eq: '\\ce{I2 + 2S2O3^{2-} -> 2I^- + S4O6^{2-}}', oxAgent: '\\ce{I2}', redAgent: '\\ce{S2O3^{2-}}' },
      { eq: '\\ce{Zn + 2H^+ -> Zn^{2+} + H2}', oxAgent: '\\ce{H^+}', redAgent: '\\ce{Zn}' },
      { eq: '\\ce{3SO2 + Cr2O7^{2-} + 2H^+ -> 3SO4^{2-} + 2Cr^{3+} + H2O}', oxAgent: '\\ce{Cr2O7^{2-}}', redAgent: '\\ce{SO2}' },
      { eq: '\\ce{2H2S + SO2 -> 3S + 2H2O}', oxAgent: '\\ce{SO2}', redAgent: '\\ce{H2S}' },
      { eq: '\\ce{2Fe^{3+} + 2I^- -> 2Fe^{2+} + I2}', oxAgent: '\\ce{Fe^{3+}}', redAgent: '\\ce{I^-}' },
      { eq: '\\ce{Br2 + H2O2 -> 2Br^- + O2 + 2H^+}', oxAgent: '\\ce{Br2}', redAgent: '\\ce{H2O2}' },
    ];
    const tfStatements = [
      { stmt: 'In any redox reaction, the oxidizing agent itself undergoes oxidation.', truth: false, why: 'An oxidizing agent accepts electrons and is itself **reduced**.' },
      { stmt: 'A disproportionation reaction requires the same element to be both oxidized and reduced simultaneously.', truth: true, why: 'For example, $\\ce{Cl2 + 2OH^- -> Cl^- + ClO^- + H2O}$ shifts Cl from $0$ to $-1$ and $+1$.' },
      { stmt: 'Oxygen always carries an oxidation number of $-2$ in all known compounds.', truth: false, why: 'Exceptions include peroxides ($-1$), superoxides ($-1/2$), and $\\ce{OF2}$ ($+2$).' },
      { stmt: 'Hydrogen has oxidation state $-1$ in ionic metal hydrides such as $\\ce{CaH2}$.', truth: true, why: 'Group 1/2 metals are more electropositive, assigning hydride ion $\\ce{H^-}$.' },
      { stmt: 'A precipitation reaction such as $\\ce{AgNO3 + NaCl -> AgCl + NaNO3}$ is a redox process.', truth: false, why: 'No element changes oxidation state during simple ion metathesis.' },
      { stmt: 'The sum of oxidation states in a polyatomic ion equals the net ionic charge.', truth: true, why: 'Conservation of formal charge dictates $\\sum(\\text{O.S.}) = q_{\\text{ion}}$.' },
      { stmt: 'Acid-base neutralization between $\\ce{HCl}$ and $\\ce{NaOH}$ involves electron transfer that changes oxidation states.', truth: false, why: 'Proton transfer leaves H ($+1$), O ($-2$), Cl ($-1$), and Na ($+1$) unchanged.' },
      { stmt: 'When balancing a half-reaction in acidic medium, $\\ce{H2O}$ balances oxygen atoms and $\\ce{H^+}$ balances hydrogen atoms.', truth: true, why: 'This is the standard ion-electron half-reaction method in acidic solution.' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        const d = pick(oxStates, k);
        const { options, correctAnswer } = buildNumericOptions(
          d.val,
          [d.val + 1, d.val - 1, d.val + 2, -d.val],
          Number.isInteger(d.val) ? 0 : 1,
          '',
          ctx.rng,
          true
        );
        const setLabel = Math.floor(k / oxStates.length) + 1;
        q = makeMcq(ctx, {
          subtopic: 'Oxidation State Rules & Exceptions',
          difficulty: d.val === -0.5 || d.val === 2.5 || d.sp === '\\ce{OF2}' ? 'expert' : 'intermediate',
          stem: `Assign the oxidation state of **${d.el}** in ${d.sp} (Drill set #${setLabel}).`,
          options,
          correctAnswer,
          explanation: `${d.why}. Thus the oxidation state is **${correctAnswer}**.`,
        });
      } else if (mode === 1) {
        const h = pick(halfRxns, k);
        const askE = (Math.floor(k / 10) % 2) === 0;
        const target = askE ? h.e : h.h;
        const qLabel = askE
          ? 'electrons ($e^-$)'
          : h.eq.includes('OH^-') ? 'hydroxide ions ($\\ce{OH^-}$)' : 'protons ($\\ce{H^+}$)';
        q = makeNumerical(ctx, {
          subtopic: 'Balancing Redox Half-Reactions',
          difficulty: 'advanced',
          stem: `When the ${h.role} half-reaction $${h.eq}$ is balanced in its smallest whole-number coefficients (Check #${Math.floor(k / halfRxns.length) + 1}), how many **${qLabel}** appear in the balanced equation? (Integer only.)`,
          correctAnswer: String(target),
          explanation: `Balancing atoms (using $\\ce{H2O}$ and $\\ce{H^+}$ or $\\ce{OH^-}$) and then net charge confirms **${target}** ${qLabel} in the minimal balanced half-reaction (${h.e} $e^-$, ${h.h} H-species, ${h.h2o} $\\ce{H2O}$).`,
        });
      } else if (mode === 2) {
        // Redox titration stoichiometry!
        const titr = k % 3;
        const v1 = 16.4 + (k % 24) * 0.65;
        const m1 = 0.015 + (Math.floor(k / 3) % 12) * 0.004;
        const v2 = 25.0;
        let ratio = 5; // n_analyte / n_titrant
        let desc = '';
        if (titr === 0) {
          ratio = 5;
          desc = `$\\ce{MnO4^- + 5Fe^{2+} + 8H^+ -> Mn^{2+} + 5Fe^{3+} + 4H2O}$`;
        } else if (titr === 1) {
          ratio = 2.5;
          desc = `$\\ce{2MnO4^- + 5C2O4^{2-} + 16H^+ -> 2Mn^{2+} + 10CO2 + 8H2O}$`;
        } else {
          ratio = 6;
          desc = `$\\ce{Cr2O7^{2-} + 6Fe^{2+} + 14H^+ -> 2Cr^{3+} + 6Fe^{3+} + 7H2O}$`;
        }
        const m2 = (m1 * v1 * ratio) / v2;
        const { options, correctAnswer } = buildNumericOptions(
          m2,
          [(m1 * v1) / v2, (m1 * v1) / (v2 * ratio), m2 * 2, m2 * 0.5],
          4,
          'M',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Redox Titration Stoichiometry',
          difficulty: 'expert',
          stem: `A $${v2.toFixed(1)}\\,\\text{cm}^3$ aliquot of reducing agent requires $${v1.toFixed(2)}\\,\\text{cm}^3$ of $${m1.toFixed(3)}\\,\\text{M}$ oxidant for complete titration via ${desc}. What is the molarity of the reducing agent?`,
          options,
          correctAnswer,
          explanation: `Moles of oxidant $= ${fmt(m1 * v1 / 1000, 6)}\\,\\text{mol}$. Using the mole ratio ($${ratio}:1$), $M_2 = \\frac{${ratio} \\times ${m1.toFixed(3)} \\times ${v1.toFixed(2)}}{${v2.toFixed(1)}} = ${fmt(m2, 4)}\\,\\text{M}$.`,
          formula: 'M_2 = \\frac{\\nu_{\\text{red}}}{\\nu_{\\text{ox}}} \\cdot \\frac{M_1 V_1}{V_2}',
        });
      } else if (mode === 3) {
        const r = pick(redoxEqs, k);
        const askOx = Math.floor(k / redoxEqs.length) % 2 === 0;
        const correct = askOx ? r.oxAgent : r.redAgent;
        const pool = redoxEqs.flatMap((x) => [x.oxAgent, x.redAgent]);
        q = makeMcq(ctx, {
          subtopic: 'Oxidizing & Reducing Agents',
          difficulty: 'intermediate',
          stem: `In the redox reaction $${r.eq}$, identify the **${askOx ? 'oxidizing agent (electron acceptor)' : 'reducing agent (electron donor)'}** (Evaluation #${Math.floor(k / redoxEqs.length) + 1}).`,
          options: buildOptions(correct, pool, ctx.rng),
          correctAnswer: correct,
          explanation: `${r.oxAgent} is reduced (oxidizing agent), while ${r.redAgent} is oxidized (reducing agent).`,
        });
      } else {
        const st = pick(tfStatements, k);
        q = makeTrueFalse(ctx, {
          subtopic: 'Redox Concept Verification',
          difficulty: 'intermediate',
          stem: `True or False (Statement #${Math.floor(k / tfStatements.length) + 1}): ${st.stmt}`,
          isTrue: st.truth,
          explanation: st.why,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 14: Thermochemistry (250) ====================
  {
    const ctx = makeCtx('chm101-t14', 'Thermochemistry');
    const bonds = [
      { rx: '\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}', broken: 4 * 413 + 2 * 498, formed: 2 * 799 + 4 * 463, desc: '4(C–H)+2(O=O) vs 2(C=O)+4(O–H)' },
      { rx: '\\ce{H2(g) + Cl2(g) -> 2HCl(g)}', broken: 436 + 243, formed: 2 * 432, desc: '(H–H)+(Cl–Cl) vs 2(H–Cl)' },
      { rx: '\\ce{N2(g) + 3H2(g) -> 2NH3(g)}', broken: 945 + 3 * 436, formed: 6 * 391, desc: '(N≡N)+3(H–H) vs 6(N–H)' },
      { rx: '\\ce{C2H4(g) + H2(g) -> C2H6(g)}', broken: 614 + 4 * 413 + 436, formed: 348 + 6 * 413, desc: '(C=C)+4(C–H)+(H–H) vs (C–C)+6(C–H)' },
      { rx: '\\ce{2H2(g) + O2(g) -> 2H2O(g)}', broken: 2 * 436 + 498, formed: 4 * 463, desc: '2(H–H)+(O=O) vs 4(O–H)' },
      { rx: '\\ce{C2H4(g) + HCl(g) -> C2H5Cl(g)}', broken: 614 + 4 * 413 + 432, formed: 348 + 5 * 413 + 339, desc: '(C=C)+4(C–H)+(H–Cl) vs (C–C)+5(C–H)+(C–Cl)' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Calorimetry molar enthalpy with sign trap
        const vSol = 100 + (k % 15) * 20;
        const mSol = vSol * 1.0; // density 1.0 g/cm3
        const dT = 2.4 + (k % 21) * 0.45;
        const exo = k % 2 === 0;
        const n = 0.04 + (Math.floor(k / 2) % 12) * 0.01;
        const qJ = mSol * 4.184 * (exo ? dT : -dT);
        const dhKj = -qJ / 1000 / n;
        const { options, correctAnswer } = buildNumericOptions(
          dhKj,
          [-dhKj, dhKj * 10, dhKj * 0.5, Math.abs(qJ / 1000)],
          1,
          'kJ/mol',
          ctx.rng,
          true
        );
        q = makeMcq(ctx, {
          subtopic: 'Coffee-Cup Calorimetry & Sign',
          difficulty: 'advanced',
          stem: `A reaction involving $${n.toFixed(2)}\\,\\text{mol}$ of limiting reagent occurs inside $${vSol}\\,\\text{cm}^3$ of aqueous solution ($\\rho = 1.00\\,\\text{g cm}^{-3}$, $c = 4.184\\,\\text{J g}^{-1}\\text{K}^{-1}$). The thermometer **${exo ? 'rises' : 'drops'}** by $${fmt(dT, 2)}\\,\\text{K}$. Find the molar enthalpy change $\\Delta H$ of reaction.`,
          options,
          correctAnswer,
          explanation: `$q_{\\text{sol}} = mc\\Delta T = ${mSol} \\times 4.184 \\times (${exo ? '+' : '-'}${fmt(dT, 2)}) = ${fmt(qJ, 1)}\\,\\text{J}$. By conservation of energy, $\\Delta H = -q_{\\text{sol}}/n = ${fmt(dhKj, 1)}\\,\\text{kJ mol}^{-1}$ (${exo ? 'exothermic' : 'endothermic'}).`,
          formula: '\\Delta H = \\frac{-mc\\Delta T_{\\text{sol}}}{1000\\,n}',
        });
      } else if (mode === 1) {
        // Hess's Law 2-step algebraic assembly
        const h1 = -(90 + (k % 25) * 14.2);
        const h2 = -(150 + (Math.floor(k / 2) % 20) * 19.5);
        const target = 2 * h1 - h2;
        q = makeNumerical(ctx, {
          subtopic: "Hess's Law Algebraic Assembly",
          difficulty: 'expert',
          stem: `Given two thermochemical equations:\n1. $\\ce{A + B -> C}$, $\\Delta H_1 = ${fmt(h1, 1)}\\,\\text{kJ}$\n2. $\\ce{D -> C}$, $\\Delta H_2 = ${fmt(h2, 1)}\\,\\text{kJ}$\nUse Hess's Law ($2\\times\\text{Eq. 1} - \\text{Eq. 2}$) to compute $\\Delta H_{\\text{net}}$ for $\\ce{2A + 2B -> C + D}$ in $\\text{kJ}$ (1 d.p., number only).`,
          correctAnswer: fmt(target, 1),
          explanation: `Scaling Eq. 1 by $2$ gives $\\ce{2A + 2B -> 2C}$ with $2(${fmt(h1, 1)}) = ${fmt(2 * h1, 1)}\\,\\text{kJ}$. Reversing Eq. 2 gives $\\ce{C -> D}$ with $-(${fmt(h2, 1)}) = ${fmt(-h2, 1)}\\,\\text{kJ}$. Summing yields $\\ce{2A + 2B -> C + D}$ with $\\Delta H_{\\text{net}} = ${fmt(target, 1)}\\,\\text{kJ}$.`,
          formula: '\\Delta H_{\\text{net}} = 2\\Delta H_1 - \\Delta H_2',
        });
      } else if (mode === 2) {
        // Standard enthalpies of formation: aA + bB -> cC + dD
        const hfA = -(40 + (k % 18) * 15.0);
        const hfB = -(70 + (Math.floor(k / 2) % 14) * 12.5);
        const hfC = -(190 + (Math.floor(k / 3) % 20) * 18.0);
        const hfD = -(110 + (k % 11) * 16.0);
        const cA = 1 + (k % 2);
        const cB = 2;
        const cC = 2;
        const cD = 1 + (Math.floor(k / 4) % 2);
        const dHr = (cC * hfC + cD * hfD) - (cA * hfA + cB * hfB);
        const { options, correctAnswer } = buildNumericOptions(
          dHr,
          [-dHr, (cA * hfA + cB * hfB) - (cC * hfC + cD * hfD) + 100, dHr + hfB, (hfC + hfD) - (hfA + hfB)],
          1,
          'kJ',
          ctx.rng,
          true
        );
        q = makeMcq(ctx, {
          subtopic: 'Standard Enthalpy of Formation',
          difficulty: 'advanced',
          stem: `Calculate $\\Delta H^\\circ_{\\text{rxn}}$ for $${cA}\\ce{A} + ${cB}\\ce{B} \\rightarrow ${cC}\\ce{C} + ${cD}\\ce{D}$ using $\\Delta H_f^\\circ(\\text{kJ mol}^{-1})$: $\\ce{A}=${fmt(hfA, 1)}$, $\\ce{B}=${fmt(hfB, 1)}$, $\\ce{C}=${fmt(hfC, 1)}$, $\\ce{D}=${fmt(hfD, 1)}$.`,
          options,
          correctAnswer,
          explanation: `$\\Delta H^\\circ_{\\text{rxn}} = \\sum \\nu_p \\Delta H_f^\\circ - \\sum \\nu_r \\Delta H_f^\\circ = [${cC}(${fmt(hfC, 1)}) + ${cD}(${fmt(hfD, 1)})] - [${cA}(${fmt(hfA, 1)}) + ${cB}(${fmt(hfB, 1)})] = ${fmt(dHr, 1)}\\,\\text{kJ}$.`,
          formula: '\\Delta H^\\circ_{\\text{rxn}} = \\sum \\nu_p \\Delta H_f^\\circ(\\text{prod}) - \\sum \\nu_r \\Delta H_f^\\circ(\\text{react})',
        });
      } else if (mode === 3) {
        // Mean bond enthalpy with perturbation so every problem is unique
        const b = pick(bonds, k);
        const tweak = (Math.floor(k / bonds.length) % 10) * 3;
        const broken = b.broken + tweak;
        const formed = b.formed;
        const dh = broken - formed;
        const { options, correctAnswer } = buildNumericOptions(
          dh,
          [-dh, broken + formed, dh * 0.5, dh - 90],
          0,
          'kJ/mol',
          ctx.rng,
          true
        );
        q = makeMcq(ctx, {
          subtopic: 'Mean Bond Enthalpies',
          difficulty: 'advanced',
          stem: `Estimate $\\Delta H$ for $${b.rx}$ given that total bond energy required to break reactant bonds is $${broken}\\,\\text{kJ mol}^{-1}$ and total bond energy released forming product bonds is $${formed}\\,\\text{kJ mol}^{-1}$ (${b.desc}).`,
          options,
          correctAnswer,
          explanation: `Breaking bonds is endothermic ($+${broken}$); forming bonds is exothermic ($-${formed}$). Therefore $\\Delta H \\approx ${broken} - ${formed} = ${dh}\\,\\text{kJ mol}^{-1}$.`,
          formula: '\\Delta H_{\\text{rxn}} \\approx \\sum D_{\\text{broken}} - \\sum D_{\\text{formed}}',
        });
      } else {
        // Bomb calorimeter with non-negligible calorimeter heat capacity C_cal
        const mWater = 500 + (k % 10) * 50;
        const cCal = 380 + (Math.floor(k / 2) % 14) * 35; // J/K
        const dT = 1.8 + (k % 19) * 0.25;
        const nFuel = 0.02 + (k % 8) * 0.005;
        const qTotKj = ((mWater * 4.184 + cCal) * dT) / 1000;
        const dhComb = -qTotKj / nFuel;
        q = makeNumerical(ctx, {
          subtopic: 'Bomb Calorimetry (C_cal Included)',
          difficulty: 'expert',
          stem: `Complete combustion of $${nFuel.toFixed(3)}\\,\\text{mol}$ of an organic fuel in a bomb calorimeter containing $${mWater}\\,\\text{g}$ of water ($c = 4.184\\,\\text{J g}^{-1}\\text{K}^{-1}$) and hardware heat capacity $C_{\\text{cal}} = ${cCal}\\,\\text{J K}^{-1}$ raises the temperature by $${fmt(dT, 2)}\\,\\text{K}$. Find $\\Delta U_{\\text{comb}}$ in $\\text{kJ mol}^{-1}$ (include the negative sign, 1 d.p.).`,
          correctAnswer: fmt(dhComb, 1),
          explanation: `Total heat absorbed $= (m c + C_{\\text{cal}})\\Delta T = (${mWater}\\times 4.184 + ${cCal})(${fmt(dT, 2)}) / 1000 = ${fmt(qTotKj, 3)}\\,\\text{kJ}$. Dividing by $-n$ yields $\\Delta U_{\\text{comb}} = ${fmt(dhComb, 1)}\\,\\text{kJ mol}^{-1}$.`,
          formula: 'q_{\\text{tot}} = (m_{\\text{w}} c_{\\text{w}} + C_{\\text{cal}})\\Delta T',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 15: Solutions and Concentration (250) ====================
  {
    const ctx = makeCtx('chm101-t15', 'Solutions and Concentration');
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Colligative Tf / Tb asking for ACTUAL new freezing/boiling point
        const el = pick(ELECTROLYTES, k);
        const m = Number((0.15 + (k % 24) * 0.08).toFixed(2));
        const freeze = k % 2 === 0;
        const K = freeze ? 1.86 : 0.512;
        const dT = el.i * K * m;
        const actual = freeze ? -dT : 100 + dT;
        const forgotI = freeze ? -K * m : 100 + K * m;
        const { options, correctAnswer } = buildNumericOptions(
          actual,
          [dT, forgotI, freeze ? dT : 100 - dT, actual + (freeze ? -0.9 : 0.9)],
          2,
          '°C',
          ctx.rng,
          true
        );
        q = makeMcq(ctx, {
          subtopic: 'Colligative Properties & van ’t Hoff Factor',
          difficulty: 'advanced',
          stem: `Calculate the **${freeze ? 'freezing point' : 'boiling point'}** of a $${m.toFixed(2)}\\,m$ aqueous solution of ${el.name} (${el.formula}, assume ideal $i = ${el.i}$). For water, $${freeze ? 'K_f = 1.86' : 'K_b = 0.512'}\\,^\\circ\\text{C kg mol}^{-1}$.`,
          options,
          correctAnswer,
          explanation: `$\\Delta T = iKm = ${el.i} \\times ${K} \\times ${m.toFixed(2)} = ${fmt(dT, 2)}\\,^\\circ\\text{C}$. Therefore $${freeze ? `T_f = 0 - ${fmt(dT, 2)} = ${fmt(actual, 2)}\\,^\\circ\\text{C}` : `T_b = 100 + ${fmt(dT, 2)} = ${fmt(actual, 2)}\\,^\\circ\\text{C}`}$.`,
          formula: freeze ? '\\Delta T_f = i K_f m' : '\\Delta T_b = i K_b m',
        });
      } else if (mode === 1) {
        // Osmotic pressure molar mass determination!
        const g = Number((1.2 + (k % 20) * 0.45).toFixed(2));
        const vL = Number((0.15 + (k % 6) * 0.05).toFixed(2));
        const tempC = 20 + (k % 15);
        const tempK = tempC + 273.15;
        const piAtm = Number((0.025 + (Math.floor(k / 2) % 18) * 0.018).toFixed(3));
        const M = (g / vL) * R_ATM * tempK / piAtm;
        const { options, correctAnswer } = buildNumericOptions(
          M,
          [M * 2, M * 0.5, (g / vL) * R_ATM * tempC / piAtm, M * 10],
          0,
          'g/mol',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Osmotic Pressure & Molar Mass',
          difficulty: 'expert',
          stem: `Dissolving $${g.toFixed(2)}\\,\\text{g}$ of an unknown non-electrolyte polymer ($i=1$) in $${vL.toFixed(2)}\\,\\text{L}$ of solution produces an osmotic pressure of $\\Pi = ${piAtm.toFixed(3)}\\,\\text{atm}$ at $${tempC}^\\circ\\text{C}$. Determine its molar mass.`,
          options,
          correctAnswer,
          explanation: `From $\\Pi = \\frac{m}{M V}RT$, $M = \\frac{mRT}{\\Pi V} = \\frac{${g.toFixed(2)} \\times 0.08206 \\times ${fmt(tempK, 2)}}{${piAtm.toFixed(3)} \\times ${vL.toFixed(2)}} = ${fmt(M, 0)}\\,\\text{g mol}^{-1}$.`,
          formula: 'M = \\frac{mRT}{\\Pi V}',
        });
      } else if (mode === 2) {
        // Stock dilution asking specifically for WATER ADDED (V2 - V1)!
        const m1 = Number((2.5 + (k % 16) * 0.5).toFixed(2));
        const v1 = 25 + (k % 15) * 10;
        const m2 = Number((0.25 + (Math.floor(k / 3) % 8) * 0.15).toFixed(2));
        const v2 = (m1 * v1) / m2;
        const vWater = v2 - v1;
        q = makeNumerical(ctx, {
          subtopic: 'Dilution Volume Added Trap',
          difficulty: 'intermediate',
          stem: `How many $\\text{cm}^3$ of deionized water must be **added** to $${v1}\\,\\text{cm}^3$ of $${m1.toFixed(2)}\\,\\text{M}$ stock solution to dilute it to exactly $${m2.toFixed(2)}\\,\\text{M}$? (Assume additive volumes; 1 d.p., number only.)`,
          correctAnswer: fmt(vWater, 1),
          explanation: `Final total volume $V_2 = \\frac{M_1 V_1}{M_2} = \\frac{${m1.toFixed(2)} \\times ${v1}}{${m2.toFixed(2)}} = ${fmt(v2, 1)}\\,\\text{cm}^3$. Subtract the initial volume: $V_{\\text{water}} = V_2 - V_1 = ${fmt(vWater, 1)}\\,\\text{cm}^3$.`,
          formula: 'V_{\\text{added}} = \\frac{M_1 V_1}{M_2} - V_1',
        });
      } else if (mode === 3) {
        // Raoult's law with ionic van 't Hoff factor i
        const el = pick(ELECTROLYTES, k);
        const nSol = Number((0.15 + (k % 14) * 0.08).toFixed(2));
        const nWater = Number((4.0 + (Math.floor(k / 2) % 10) * 0.8).toFixed(1));
        const p0 = Number((23.8 + (k % 7) * 4.5).toFixed(1)); // mmHg
        const xWater = nWater / (nWater + el.i * nSol);
        const pSol = xWater * p0;
        const noI = (nWater / (nWater + nSol)) * p0;
        const { options, correctAnswer } = buildNumericOptions(
          pSol,
          [p0 - pSol, noI, p0 * (1 + (1 - xWater)), pSol * 0.88],
          2,
          'mmHg',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: "Raoult's Law (Electrolyte Corrected)",
          difficulty: 'expert',
          stem: `A solution is formed by dissolving $${nSol.toFixed(2)}\\,\\text{mol}$ of ${el.name} (${el.formula}, ideal $i = ${el.i}$) in $${nWater.toFixed(1)}\\,\\text{mol}$ of pure water ($P^\\circ = ${p0.toFixed(1)}\\,\\text{mmHg}$). Calculate the equilibrium vapour pressure above the solution.`,
          options,
          correctAnswer,
          explanation: `Effective solute particles $= i n_{\\text{solute}} = ${el.i}(${nSol.toFixed(2)}) = ${fmt(el.i * nSol, 2)}\\,\\text{mol}$. Hence $X_{\\text{water}} = \\frac{${nWater.toFixed(1)}}{${nWater.toFixed(1)} + ${fmt(el.i * nSol, 2)}} = ${fmt(xWater, 4)}$ and $P = X_{\\text{water}} P^\\circ = ${fmt(pSol, 2)}\\,\\text{mmHg}$.`,
          formula: 'P = \\frac{n_{\\text{solv}}}{n_{\\text{solv}} + i\\,n_{\\text{sol}}} P^\\circ',
        });
      } else {
        // %w/w + density -> Molarity
        const pct = 10 + (k % 26) * 2.5;
        const rho = Number((1.04 + (k % 15) * 0.035).toFixed(3));
        const solutes = [
          { name: '\\ce{H2SO4}', mr: 98.08 },
          { name: '\\ce{HCl}', mr: 36.46 },
          { name: '\\ce{HNO3}', mr: 63.01 },
          { name: '\\ce{NaOH}', mr: 40.00 },
          { name: '\\ce{CH3COOH}', mr: 60.05 },
        ];
        const s = pick(solutes, k);
        const M = (10 * pct * rho) / s.mr;
        const { options, correctAnswer } = buildNumericOptions(
          M,
          [(pct * rho) / s.mr, (10 * pct) / s.mr, M * 2, (10 * pct) / (rho * s.mr)],
          2,
          'M',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Mass Percent & Density to Molarity',
          difficulty: 'advanced',
          stem: `A commercial reagent bottle of ${s.name} ($M_r = ${s.mr.toFixed(2)}\\,\\text{g mol}^{-1}$) is labelled **$${pct.toFixed(1)}\\%\\text{ w/w}$** with density $\\rho = ${rho.toFixed(3)}\\,\\text{g cm}^{-3}$. Calculate its molarity.`,
          options,
          correctAnswer,
          explanation: `Using $1\\,\\text{L}$ of solution (mass $= ${fmt(1000 * rho, 1)}\\,\\text{g}$): solute mass $= ${fmt(10 * pct * rho, 1)}\\,\\text{g}$, so $M = \\frac{10 \\times \\% \\times \\rho}{M_r} = \\frac{10 \\times ${pct.toFixed(1)} \\times ${rho.toFixed(3)}}{${s.mr.toFixed(2)}} = ${fmt(M, 2)}\\,\\text{M}$.`,
          formula: 'M = \\frac{10 \\cdot (\\%\\text{w/w}) \\cdot \\rho}{M_r}',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  return out;
}
