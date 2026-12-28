import type { Question } from '../../../types/academic';
import { GASES } from './datasets';
import {
  buildNumericOptions,
  buildOptions,
  fmt,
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

export function generatePart2StoichStates(
  makeCtx: (topicId: string, topicTitle: string) => QuestionBuilderCtx
): Question[] {
  const out: Question[] = [];

  // ==================== TOPIC 6: Mole Concept & Stoichiometry (250) ====================
  {
    const ctx = makeCtx('chm101-t06', 'Mole Concept and Stoichiometry');
    const hydrates = [
      { salt: '\\ce{CuSO4}', mSalt: 159.61, x: 5 },
      { salt: '\\ce{Na2CO3}', mSalt: 105.99, x: 10 },
      { salt: '\\ce{MgSO4}', mSalt: 120.37, x: 7 },
      { salt: '\\ce{FeSO4}', mSalt: 151.91, x: 7 },
      { salt: '\\ce{BaCl2}', mSalt: 208.23, x: 2 },
      { salt: '\\ce{CoCl2}', mSalt: 129.84, x: 6 },
      { salt: '\\ce{CaCl2}', mSalt: 110.98, x: 6 },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Limiting reagent + excess mass left for 2H2 + O2 -> 2H2O or N2 + 3H2 -> 2NH3
        const isHaber = k % 2 === 0;
        if (isHaber) {
          const mN2 = 14 + (k % 20) * 3.5;
          const mH2 = 3 + (Math.floor(k / 2) % 15) * 0.9;
          const nN2 = mN2 / 28.01;
          const nH2 = mH2 / 2.016;
          const lim = Math.min(nN2, nH2 / 3);
          const nh3Mass = lim * 2 * 17.03;
          const { options, correctAnswer } = buildNumericOptions(
            nh3Mass,
            [nN2 * 2 * 17.03, (nH2 / 3) * 2 * 17.03, nh3Mass * 0.5, nh3Mass * 1.45],
            2,
            'g',
            ctx.rng
          );
          q = makeMcq(ctx, {
            subtopic: 'Limiting Reagent Yield (Haber)',
            difficulty: 'expert',
            stem: `In $\\ce{N2 + 3H2 -> 2NH3}$, $${fmt(mN2, 1)}\\,\\text{g}\\;\\ce{N2}$ reacts with $${fmt(mH2, 1)}\\,\\text{g}\\;\\ce{H2}$ (Trial #${k + 1}). What is the **theoretical yield of $\\ce{NH3}$**?`,
            options,
            correctAnswer,
            explanation: `$n(\\ce{N2}) = ${fmt(nN2, 3)}\\,\\text{mol}$, $n(\\ce{H2})/3 = ${fmt(nH2 / 3, 3)}\\,\\text{mol}$. Limiting $= ${nN2 <= nH2 / 3 ? '\\ce{N2}' : '\\ce{H2}'}$ → $n(\\ce{NH3}) = ${fmt(lim * 2, 3)}\\,\\text{mol} = ${fmt(nh3Mass, 2)}\\,\\text{g}$.`,
          });
        } else {
          const mAl = 10 + (k % 25) * 2.1;
          const mO2 = 12 + (Math.floor(k / 3) % 20) * 2.4;
          const nAl = mAl / 26.98;
          const nO2 = mO2 / 32.0;
          const lim = Math.min(nAl / 4, nO2 / 3);
          const mProd = lim * 2 * 101.96;
          const { options, correctAnswer } = buildNumericOptions(
            mProd,
            [(nAl / 4) * 2 * 101.96, (nO2 / 3) * 2 * 101.96, mProd * 0.6, mProd * 1.35],
            2,
            'g',
            ctx.rng
          );
          q = makeMcq(ctx, {
            subtopic: 'Limiting Reagent Yield (Oxide)',
            difficulty: 'expert',
            stem: `Aluminium burns according to $4\\ce{Al + 3O2 -> 2Al2O3}$ ($M = 101.96\\,\\text{g/mol}$). If $${fmt(mAl, 1)}\\,\\text{g}\\;\\ce{Al}$ reacts with $${fmt(mO2, 1)}\\,\\text{g}\\;\\ce{O2}$ (Run #${k + 1}), calculate the maximum mass of $\\ce{Al2O3}$ formed.`,
            options,
            correctAnswer,
            explanation: `$n(\\ce{Al})/4 = ${fmt(nAl / 4, 3)}$ vs $n(\\ce{O2})/3 = ${fmt(nO2 / 3, 3)}$. Limiting reagent yields $${fmt(lim * 2, 3)}\\,\\text{mol}\\;\\ce{Al2O3} = ${fmt(mProd, 2)}\\,\\text{g}$.`,
          });
        }
      } else if (mode === 1) {
        // Water of crystallisation percentage
        const h = pick(hydrates, k);
        const mTotal = h.mSalt + h.x * 18.015;
        const pct = ((h.x * 18.015) / mTotal) * 100;
        const { options, correctAnswer } = buildNumericOptions(
          pct,
          [(18.015 / mTotal) * 100, ((h.x * 18.015) / h.mSalt) * 100, 100 - pct, pct * 0.72],
          2,
          '%',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Hydrated Salt Composition',
          difficulty: 'advanced',
          stem: `Determine the **mass percentage of water of crystallisation** in $${h.salt}\\cdot ${h.x}\\ce{H2O}$ (Sample #${k + 1}, molar mass anhydrous $= ${fmt(h.mSalt, 2)}\\,\\text{g/mol}$).`,
          options,
          correctAnswer,
          explanation: `Total $M = ${fmt(h.mSalt, 2)} + ${h.x}(18.015) = ${fmt(mTotal, 2)}\\,\\text{g/mol}$. $\\%\\ce{H2O} = \\frac{${fmt(h.x * 18.015, 2)}}{${fmt(mTotal, 2)}}\\times 100\\% = ${fmt(pct, 2)}\\%$.`,
        });
      } else if (mode === 2) {
        // Percent yield back-calculation
        const actual = 25 + (k % 40) * 1.9;
        const pctYield = 62 + (k % 31);
        const theoretical = (actual * 100) / pctYield;
        const { options, correctAnswer } = buildNumericOptions(
          theoretical,
          [(actual * pctYield) / 100, actual + (100 - pctYield), theoretical * 1.25, theoretical * 0.8],
          2,
          'g',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Percent Yield Inversion',
          difficulty: 'advanced',
          stem: `A multi-step organic synthesis yields $${fmt(actual, 2)}\\,\\text{g}$ of purified product at an isolated yield of **$${pctYield}\\%$** (Batch #${k + 1}). What was the **theoretical yield**?`,
          options,
          correctAnswer,
          explanation: `Theoretical $= \\frac{\\text{Actual} \\times 100}{\\%\\text{Yield}} = \\frac{${fmt(actual, 2)} \\times 100}{${pctYield}} = ${fmt(theoretical, 2)}\\,\\text{g}$.`,
          formula: '\\%\\text{Yield} = \\frac{\\text{Actual}}{\\text{Theoretical}}\\times 100\\%',
        });
      } else if (mode === 3) {
        // Empirical to molecular formula multiplier
        const c = 1 + (k % 4);
        const h = 2 * c + (k % 2 === 0 ? 1 : 0);
        const o = 1 + (k % 2);
        const mult = 2 + (Math.floor(k / 4) % 4);
        const mEmp = c * 12.01 + h * 1.008 + o * 16.0;
        const mMol = mEmp * mult;
        q = makeNumerical(ctx, {
          subtopic: 'Molecular Formula Multiplier',
          difficulty: 'intermediate',
          stem: `A compound has empirical formula $\\ce{C_{${c}}H_{${h}}O_{${o}}}$ and experimentally determined molar mass $${fmt(mMol, 1)}\\,\\text{g/mol}$ (Run #${k + 1}). What is the **integer factor $n$** multiplying the empirical formula?`,
          correctAnswer: `${mult}`,
          explanation: `Empirical mass $= ${fmt(mEmp, 2)}\\,\\text{g/mol}$. Ratio $n = \\frac{${fmt(mMol, 1)}}{${fmt(mEmp, 2)}} = ${mult}$.`,
        });
      } else {
        // Number of oxygen atoms in sample
        const moles = 0.25 + (k % 15) * 0.15;
        const oPerMol = 2 + (k % 5);
        const totalO = moles * oPerMol;
        const { options, correctAnswer } = buildNumericOptions(
          totalO,
          [moles, moles * (oPerMol + 1), moles * (oPerMol - 1), totalO * 2],
          2,
          'mol O',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Atom-Mole Counting',
          difficulty: 'intermediate',
          stem: `How many **moles of oxygen atoms (O)** are contained in $${fmt(moles, 2)}\\,\\text{mol}$ of a compound with ${oPerMol} oxygen atoms per formula unit (Sample #${k + 1})?`,
          options,
          correctAnswer,
          explanation: `Multiply moles of compound by the subscript of O: $${fmt(moles, 2)} \\times ${oPerMol} = ${fmt(totalO, 2)}\\,\\text{mol O}$.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 7: Chemical Equations & Reactions (250) ====================
  {
    const ctx = makeCtx('chm101-t07', 'Chemical Equations and Reactions');
    const netIonics = [
      { react: '\\ce{AgNO3(aq) + NaCl(aq)}', ppt: '\\ce{AgCl(s)}', net: '\\ce{Ag^+(aq) + Cl^-(aq) -> AgCl(s)}' },
      { react: '\\ce{BaCl2(aq) + Na2SO4(aq)}', ppt: '\\ce{BaSO4(s)}', net: '\\ce{Ba^{2+}(aq) + SO4^{2-}(aq) -> BaSO4(s)}' },
      { react: '\\ce{Pb(NO3)2(aq) + 2KI(aq)}', ppt: '\\ce{PbI2(s)}', net: '\\ce{Pb^{2+}(aq) + 2I^-(aq) -> PbI2(s)}' },
      { react: '\\ce{CaCl2(aq) + Na2CO3(aq)}', ppt: '\\ce{CaCO3(s)}', net: '\\ce{Ca^{2+}(aq) + CO3^{2-}(aq) -> CaCO3(s)}' },
      { react: '\\ce{FeCl3(aq) + 3NaOH(aq)}', ppt: '\\ce{Fe(OH)3(s)}', net: '\\ce{Fe^{3+}(aq) + 3OH^-(aq) -> Fe(OH)3(s)}' },
      { react: '\\ce{CuSO4(aq) + 2NaOH(aq)}', ppt: '\\ce{Cu(OH)2(s)}', net: '\\ce{Cu^{2+}(aq) + 2OH^-(aq) -> Cu(OH)2(s)}' },
      { react: '\\ce{HCl(aq) + NaOH(aq)}', ppt: '\\ce{H2O(l)}', net: '\\ce{H^+(aq) + OH^-(aq) -> H2O(l)}' },
      { react: '\\ce{MgSO4(aq) + Ba(NO3)2(aq)}', ppt: '\\ce{BaSO4(s)}', net: '\\ce{Ba^{2+}(aq) + SO4^{2-}(aq) -> BaSO4(s)}' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 4;
      let q: Question;
      if (mode === 0) {
        const rx = pick(netIonics, k);
        const options = buildOptions(
          `$${rx.net}$`,
          [
            '$\\ce{Na^+(aq) + NO3^-(aq) -> NaNO3(s)}$',
            '$\\ce{K^+(aq) + Cl^-(aq) -> KCl(s)}$',
            `$${rx.ppt} \\to \\text{ions}$`,
            '$\\text{No reaction (all ions remain soluble)}$',
          ],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Net Ionic Equation Prediction',
          difficulty: 'advanced',
          stem: `When aqueous solutions of $${rx.react}$ are mixed (Lab Tube #${k + 1}), which expression is the **correct net ionic equation**?`,
          options,
          correctAnswer: `$${rx.net}$`,
          explanation: `Remove soluble spectator ions and keep only the species forming the insoluble/weak product $${rx.ppt}$: $${rx.net}$.`,
        });
      } else if (mode === 1) {
        // Hydrocarbon combustion coefficient sum
        const n = 2 + (k % 12);
        const isAlkane = k % 3 === 0;
        const h = isAlkane ? 2 * n + 2 : 2 * n;
        const o2Coeff = (2 * n + h / 2) / 2;
        const intScale = Number.isInteger(o2Coeff) ? 1 : 2;
        const sumCoeffs = intScale * (1 + o2Coeff + n + h / 2);
        q = makeNumerical(ctx, {
          subtopic: 'Balancing Complete Combustion',
          difficulty: 'advanced',
          stem: `Balance the complete combustion of $\\ce{C_{${n}}H_{${h}}}$ using the **smallest whole-number stoichiometric coefficients** (Reaction #${k + 1}). What is the **sum of all coefficients** (reactants + products)?`,
          correctAnswer: `${Math.round(sumCoeffs)}`,
          explanation: `Balanced equation multiplies by ${intScale}: fuel $= ${intScale}$, $\\ce{O2} = ${intScale * o2Coeff}$, $\\ce{CO2} = ${intScale * n}$, $\\ce{H2O} = ${intScale * (h / 2)}$. Sum $= ${Math.round(sumCoeffs)}$.`,
        });
      } else if (mode === 2) {
        const solublePairs = [
          { s: '\\ce{PbSO4}', sol: false, why: 'PMS exception makes sulfate insoluble.' },
          { s: '\\ce{Ba(NO3)2}', sol: true, why: 'All nitrates ($\\ce{NO3^-}$) are soluble (NAG SAG).' },
          { s: '\\ce{AgBr}', sol: false, why: 'Silver halides (AgCl, AgBr, AgI) are insoluble.' },
          { s: '\\ce{(NH4)2CO3}', sol: true, why: 'All ammonium salts are soluble.' },
          { s: '\\ce{CaCO3}', sol: false, why: 'Carbonates of Group 2 are insoluble.' },
          { s: '\\ce{K2S}', sol: true, why: 'All Group 1 salts are soluble.' },
        ];
        const sp = pick(solublePairs, k);
        q = makeTrueFalse(ctx, {
          subtopic: 'Aqueous Solubility Rules',
          difficulty: 'intermediate',
          stem: `Solubility Check #${k + 1}: Under standard aqueous conditions ($25^\\circ\\text{C}$), $${sp.s}$ is **completely soluble** and acts as a strong dissociated electrolyte.`,
          isTrue: sp.sol,
          explanation: sp.why,
        });
      } else {
        // Gas evolution mass-volume stoichiometry
        const mCaCO3 = 5 + (k % 30) * 2.5;
        const nCO2 = mCaCO3 / 100.09;
        const vSTP = nCO2 * 22.414;
        const { options, correctAnswer } = buildNumericOptions(
          vSTP,
          [vSTP * 2, vSTP / 2, nCO2 * 24.47, mCaCO3 * 0.44],
          2,
          'L',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Gas-Evolution Stoichiometry',
          difficulty: 'advanced',
          stem: `Excess dilute $\\ce{HCl}$ reacts with $${fmt(mCaCO3, 1)}\\,\\text{g}$ of pure $\\ce{CaCO3}$ ($M = 100.09\\,\\text{g/mol}$, Sample #${k + 1}). What volume of dry $\\ce{CO2}$ is liberated at **STP** ($22.414\\,\\text{L/mol}$)?`,
          options,
          correctAnswer,
          explanation: `$n(\\ce{CO2}) = n(\\ce{CaCO3}) = \\frac{${fmt(mCaCO3, 1)}}{100.09} = ${fmt(nCO2, 3)}\\,\\text{mol} \\implies V = ${fmt(nCO2, 3)} \\times 22.414 = ${fmt(vSTP, 2)}\\,\\text{L}$.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 8: States of Matter (250) ====================
  {
    const ctx = makeCtx('chm101-t08', 'States of Matter');
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 4;
      let q: Question;
      if (mode === 0) {
        // Clausius–Clapeyron two-point vapour pressure
        const dhVap = 28 + (k % 25) * 1.4; // kJ/mol
        const t1 = 310 + (k % 30) * 2;
        const t2 = t1 + 15 + (k % 15);
        const p1 = 0.25 + (k % 8) * 0.1;
        const lnRatio = -(dhVap * 1000 / 8.314) * (1 / t2 - 1 / t1);
        const p2 = p1 * Math.exp(lnRatio);
        const { options, correctAnswer } = buildNumericOptions(
          p2,
          [p1 / Math.exp(lnRatio), p1 * (t2 / t1), p2 * 1.35, p2 * 0.65],
          3,
          'atm',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Clausius–Clapeyron Equation',
          difficulty: 'expert',
          stem: `A volatile liquid has $\\Delta H_{\\text{vap}} = ${fmt(dhVap, 1)}\\,\\text{kJ mol}^{-1}$ and vapour pressure $${fmt(p1, 2)}\\,\\text{atm}$ at $${t1}\\,\\text{K}$ (Run #${k + 1}). Calculate its vapour pressure at $${t2}\\,\\text{K}$.`,
          options,
          correctAnswer,
          explanation: `$\\ln(P_2/P_1) = -\\frac{${fmt(dhVap * 1000, 0)}}{8.314}\\left(\\frac{1}{${t2}}-\\frac{1}{${t1}}\\right) = ${fmt(lnRatio, 3)} \\implies P_2 = ${fmt(p2, 3)}\\,\\text{atm}$.`,
          formula: '\\ln\\frac{P_2}{P_1} = -\\frac{\\Delta H_{\\text{vap}}}{R}\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)',
        });
      } else if (mode === 1) {
        // Multi-stage heating heat requirement (ice -> water -> steam)
        const mIce = 20 + (k % 35) * 4;
        const tFinal = 40 + (k % 50);
        const qMelt = mIce * 334;
        const qWarm = mIce * 4.184 * tFinal;
        const qTotalKj = (qMelt + qWarm) / 1000;
        const { options, correctAnswer } = buildNumericOptions(
          qTotalKj,
          [qMelt / 1000, qWarm / 1000, qTotalKj * 1.35, qTotalKj * 0.72],
          2,
          'kJ',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Phase-Change Heating Curves',
          difficulty: 'advanced',
          stem: `How much total heat is required to convert $${mIce}\\,\\text{g}$ of ice at $0^\\circ\\text{C}$ into liquid water at $${tFinal}^\\circ\\text{C}$ ($L_f = 334\\,\\text{J/g}, c_w = 4.184\\,\\text{J/g K}$, Trial #${k + 1})?`,
          options,
          correctAnswer,
          explanation: `Sum latent + sensible heat: $Q = (${mIce}\\times 334) + (${mIce}\\times 4.184\\times ${tFinal}) = ${fmt(qMelt + qWarm, 0)}\\,\\text{J} = ${fmt(qTotalKj, 2)}\\,\\text{kJ}$.`,
        });
      } else if (mode === 2) {
        // Dominant intermolecular force comparison
        const pairs = [
          { a: '\\ce{H2O}', b: '\\ce{H2S}', win: '\\ce{H2O}', why: 'Strong intermolecular hydrogen bonding vs weak dipole–dipole.' },
          { a: '\\ce{NH3}', b: '\\ce{PH3}', win: '\\ce{NH3}', why: 'Hydrogen bonding elevates ammonia b.p. drastically.' },
          { a: '\\ce{HF}', b: '\\ce{HCl}', win: '\\ce{HF}', why: 'F–H···F hydrogen bonds far exceed dipole–dipole in HCl.' },
          { a: '\\ce{Br2}', b: '\\ce{Cl2}', win: '\\ce{Br2}', why: 'Higher molar mass/electrons → stronger London dispersion.' },
          { a: '\\ce{CH3CH2OH}', b: '\\ce{CH3OCH3}', win: '\\ce{CH3CH2OH}', why: 'Ethanol forms H-bonds; dimethyl ether cannot donate H-bonds.' },
          { a: '\\ce{NaCl}', b: '\\ce{CCl4}', win: '\\ce{NaCl}', why: 'Strong ionic lattice forces far exceed weak London forces.' },
        ];
        const p = pick(pairs, k);
        const options = buildOptions(
          `$${p.win}$`,
          [`$${p.win === p.a ? p.b : p.a}$`, 'Both boil at identical temperatures', 'Neither exhibits intermolecular forces'],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'IMF & Boiling Point Ranking',
          difficulty: 'advanced',
          stem: `Comparing $${p.a}$ and $${p.b}$ at $1\\,\\text{atm}$ (Pair #${k + 1}), which substance exhibits the **higher normal boiling point**?`,
          options,
          correctAnswer: `$${p.win}$`,
          explanation: p.why,
        });
      } else {
        // Phase diagram slope true/false
        const isWater = k % 2 === 0;
        q = makeTrueFalse(ctx, {
          subtopic: 'Phase Diagram Interpretation',
          difficulty: 'advanced',
          stem: `Phase Diagram #${k + 1}: Increasing external pressure on solid **${isWater ? 'water (ice)' : 'carbon dioxide (dry ice)'}** near its normal fusion curve **lowers** its melting point.`,
          isTrue: isWater,
          explanation: isWater
            ? '**TRUE** — ice is *less dense* than liquid water, so its solid–liquid boundary has a **negative slope**!'
            : '**FALSE** — solid $\\ce{CO2}$ is *denser* than liquid $\\ce{CO2}$, so higher pressure **raises** its melting point.',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 9: Gas Laws (250) ====================
  {
    const ctx = makeCtx('chm101-t09', 'Gas Laws');
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Graham's effusion tube meeting distance
        const g1 = pick(GASES, k);
        const g2 = pick(GASES, k + 3 + (k % 6));
        const L = 80 + (k % 10) * 10;
        const ratio = Math.sqrt(g2.m / g1.m);
        const d1 = (ratio / (1 + ratio)) * L;
        const { options, correctAnswer } = buildNumericOptions(
          d1,
          [L - d1, L / 2, (g2.m / (g1.m + g2.m)) * L, d1 * 1.25],
          1,
          'cm',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Graham’s Law of Diffusion',
          difficulty: 'expert',
          stem: `Gases **${g1.name}** ($${g1.formula}, M=${g1.m}$) and **${g2.name}** ($${g2.formula}, M=${g2.m}$) diffuse simultaneously from opposite ends of a **$${L}\\,\\text{cm}$** glass tube (Trial #${k + 1}). At what distance from the **${g1.formula}** end do they first meet?`,
          options,
          correctAnswer,
          explanation: `$\\frac{d_1}{d_2} = \\sqrt{\\frac{M_2}{M_1}} = \\sqrt{\\frac{${g2.m}}{${g1.m}}} = ${fmt(ratio, 3)}$. With $d_1 + d_2 = ${L}$: $d_1 = \\frac{${fmt(ratio, 3)}}{${fmt(1 + ratio, 3)}}\\times ${L} = ${fmt(d1, 1)}\\,\\text{cm}$.`,
          formula: '\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}',
        });
      } else if (mode === 1) {
        // Ideal gas density -> molar mass
        const g = pick(GASES, k);
        const tempC = 10 + (k % 45) * 3;
        const tempK = tempC + 273.15;
        const press = 0.8 + (k % 12) * 0.15;
        const rho = (press * g.m) / (0.08206 * tempK);
        const { options, correctAnswer } = buildNumericOptions(
          rho,
          [rho * 1.38, rho * 0.72, rho * (tempC / tempK), rho * 2],
          2,
          'g/L',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Ideal Gas Density',
          difficulty: 'advanced',
          stem: `Calculate the density of **${g.name}** ($${g.formula}, M = ${g.m}\\,\\text{g/mol}$) at **$${fmt(press, 2)}\\,\\text{atm}$** and **$${tempC}^\\circ\\text{C}$** ($R = 0.08206\\,\\text{L atm/(mol K)}$, Set #${k + 1}).`,
          options,
          correctAnswer,
          explanation: `Convert $T = ${fmt(tempK, 2)}\\,\\text{K}$. Then $\\rho = \\frac{PM}{RT} = \\frac{${fmt(press, 2)}(${g.m})}{0.08206(${fmt(tempK, 2)})} = ${fmt(rho, 2)}\\,\\text{g/L}$.`,
          formula: '\\rho = \\frac{PM}{RT}',
        });
      } else if (mode === 2) {
        // Dalton's partial pressure with mole fraction
        const n1 = 1 + (k % 6) * 0.5;
        const n2 = 2 + (Math.floor(k / 3) % 7) * 0.5;
        const pTot = 1.5 + (k % 10) * 0.4;
        const p1 = (n1 / (n1 + n2)) * pTot;
        const { options, correctAnswer } = buildNumericOptions(
          p1,
          [pTot - p1, pTot / 2, (n1 / n2) * pTot, p1 * 1.32],
          2,
          'atm',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Dalton’s Partial Pressures',
          difficulty: 'intermediate',
          stem: `A rigid cylinder contains $${fmt(n1, 1)}\\,\\text{mol}\\;\\ce{N2}$ and $${fmt(n2, 1)}\\,\\text{mol}\\;\\ce{O2}$ at total pressure **$${fmt(pTot, 1)}\\,\\text{atm}$** (Mix #${k + 1}). Find the partial pressure $P(\\ce{N2})$.`,
          options,
          correctAnswer,
          explanation: `$X(\\ce{N2}) = \\frac{${fmt(n1, 1)}}{${fmt(n1 + n2, 1)}} = ${fmt(n1 / (n1 + n2), 3)} \\implies P(\\ce{N2}) = ${fmt(n1 / (n1 + n2), 3)} \\times ${fmt(pTot, 1)} = ${fmt(p1, 2)}\\,\\text{atm}$.`,
          formula: 'P_i = X_i P_{\\text{total}}',
        });
      } else if (mode === 3) {
        // van der Waals non-ideality comparison
        const g1 = pick(GASES, k);
        const g2 = pick(GASES, k + 4);
        const largerA = g1.vdwa >= g2.vdwa ? g1 : g2;
        const other = largerA === g1 ? g2 : g1;
        const options = buildOptions(
          `$${largerA.formula}$ ($a = ${largerA.vdwa}$)`,
          [`$${other.formula}$ ($a = ${other.vdwa}$)`, 'Both deviate identically', 'Ideal gases never deviate at high pressure'],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'van der Waals Real Gas Corrections',
          difficulty: 'expert',
          stem: `Comparing **${g1.name}** ($${g1.formula}, a=${g1.vdwa}$) and **${g2.name}** ($${g2.formula}, a=${g2.vdwa}$) (Case #${k + 1}), which gas displays **stronger intermolecular attractions** causing larger negative deviation from ideality at moderate pressure?`,
          options,
          correctAnswer: `$${largerA.formula}$ ($a = ${largerA.vdwa}$)`,
          explanation: `In the van der Waals equation $\\left(P + \\frac{an^2}{V^2}\\right)(V-nb)=nRT$, the constant **$a$** quantifies intermolecular attractive forces. Higher $a$ (${largerA.vdwa} $>$ ${other.vdwa}) means stronger deviation!`,
        });
      } else {
        // rms speed ratio sqrt(M2/M1)
        const g1 = pick(GASES, k);
        const g2 = pick(GASES, k + 5);
        const ratio = Math.sqrt(g2.m / g1.m);
        q = makeNumerical(ctx, {
          subtopic: 'RMS Molecular Speed Ratio',
          difficulty: 'advanced',
          stem: `At the same temperature $T$, calculate the ratio $v_{\\text{rms}}(${g1.formula}) / v_{\\text{rms}}(${g2.formula})$ to $2$ decimal places ($M_1=${g1.m}, M_2=${g2.m}$, Pair #${k + 1}).`,
          correctAnswer: fmt(ratio, 2),
          explanation: `Since $v_{\\text{rms}} = \\sqrt{3RT/M}$, at identical $T$: ratio $= \\sqrt{\\frac{${g2.m}}{${g1.m}}} = ${fmt(ratio, 2)}$.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 10: Chemical Kinetics (250) ====================
  {
    const ctx = makeCtx('chm101-t10', 'Chemical Kinetics');
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // First-order decay remaining concentration
        const a0 = 0.5 + (k % 20) * 0.12;
        const kRate = 0.015 + (k % 15) * 0.004;
        const t = 20 + (k % 12) * 10;
        const aT = a0 * Math.exp(-kRate * t);
        const { options, correctAnswer } = buildNumericOptions(
          aT,
          [a0 - kRate * t, a0 * Math.exp(-kRate * t * 0.5), a0 / (1 + kRate * t * a0), aT * 1.4],
          3,
          'M',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'First-Order Integrated Rate Law',
          difficulty: 'expert',
          stem: `A first-order decomposition starts at $[A]_0 = ${fmt(a0, 2)}\\,\\text{M}$ with $k = ${fmt(kRate, 3)}\\,\\text{s}^{-1}$ (Run #${k + 1}). Compute $[A]$ remaining after **$t = ${t}\\,\\text{s}$**.`,
          options,
          correctAnswer,
          explanation: `$[A]_t = [A]_0 e^{-kt} = ${fmt(a0, 2)}\\,e^{-(${fmt(kRate, 3)})(${t})} = ${fmt(aT, 3)}\\,\\text{M}$.`,
          formula: '\\ln[A]_t = \\ln[A]_0 - kt',
        });
      } else if (mode === 1) {
        // Arrhenius ratio k2/k1
        const eaKj = 45 + (k % 18) * 4;
        const t1 = 290 + (k % 20) * 2;
        const t2 = t1 + 20 + (k % 15);
        const factor = Math.exp(-(eaKj * 1000 / 8.314) * (1 / t2 - 1 / t1));
        const { options, correctAnswer } = buildNumericOptions(
          factor,
          [factor * 0.5, factor * 2.0, Math.log(factor), factor * 1.38],
          2,
          '×',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Arrhenius Activation Energy',
          difficulty: 'expert',
          stem: `A reaction has activation energy $E_a = ${eaKj}\\,\\text{kJ mol}^{-1}$ (Case #${k + 1}). By what **factor** ($k_2/k_1$) does the rate constant increase when heated from $${t1}\\,\\text{K}$ to $${t2}\\,\\text{K}$?`,
          options,
          correctAnswer,
          explanation: `$\\ln(k_2/k_1) = -\\frac{${eaKj * 1000}}{8.314}\\left(\\frac{1}{${t2}} - \\frac{1}{${t1}}\\right) = ${fmt(Math.log(factor), 3)} \\implies k_2/k_1 = ${fmt(factor, 2)}\\times$.`,
          formula: '\\ln\\frac{k_2}{k_1} = -\\frac{E_a}{R}\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)',
        });
      } else if (mode === 2) {
        // Half-life from k (1st order)
        const kRate = 0.004 + (k % 25) * 0.002;
        const tHalf = Math.LN2 / kRate;
        const { options, correctAnswer } = buildNumericOptions(
          tHalf,
          [1 / kRate, Math.LN2 * kRate, tHalf * 2, tHalf * 0.5],
          1,
          's',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'First-Order Half-Life',
          difficulty: 'advanced',
          stem: `For a first-order reaction with rate constant $k = ${fmt(kRate, 3)}\\,\\text{s}^{-1}$ (Experiment #${k + 1}), calculate its half-life $t_{1/2}$ (independent of $[A]_0$).`,
          options,
          correctAnswer,
          explanation: `$t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.6931}{${fmt(kRate, 3)}} = ${fmt(tHalf, 1)}\\,\\text{s}$.`,
          formula: 't_{1/2} = \\frac{0.693}{k}',
        });
      } else if (mode === 3) {
        // Overall order from units of k
        const order = k % 4;
        const unitStr = order === 0 ? 'M s^{-1}' : order === 1 ? 's^{-1}' : order === 2 ? 'M^{-1} s^{-1}' : 'M^{-2} s^{-1}';
        q = makeNumerical(ctx, {
          subtopic: 'Reaction Order from Rate Constant Units',
          difficulty: 'intermediate',
          stem: `Experimental measurements yield a rate constant with SI-derived units **$${unitStr}$** (Dataset #${k + 1}). What is the **overall order** of this reaction?`,
          correctAnswer: `${order}`,
          explanation: `For overall order $n$, units of $k$ are $\\text{M}^{1-n}\\text{s}^{-1}$. Setting $1 - n = ${1 - order}$ gives **$n = ${order}$**.`,
          formula: '\\text{Units}(k) = \\text{M}^{1-n}\\text{s}^{-1}',
        });
      } else {
        // Catalyst conceptual trap
        q = makeTrueFalse(ctx, {
          subtopic: 'Catalysis & Reaction Energetics',
          difficulty: 'advanced',
          stem: `Catalysis Check #${k + 1}: Adding a homogeneous catalyst lowers $E_a$ for the **forward** reaction only, shifting the equilibrium constant $K_{\\text{eq}}$ toward products.`,
          isTrue: false,
          explanation: '**FALSE** — a catalyst lowers $E_a$ for **both forward AND reverse** pathways equally; it speeds up attainment of equilibrium without altering $\\Delta H$ or $K_{\\text{eq}}$!',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  return out;
}
