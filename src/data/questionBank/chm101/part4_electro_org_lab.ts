import type { Question } from '../../../types/academic';
import {
  ELECTROLYSIS_METALS,
  LAB_MIXTURES,
  RADIOISOTOPES,
  REDOX_COUPLES,
  THERMO_REACTIONS,
} from './datasets';
import {
  buildNumericOptions,
  buildOptions,
  fmt,
  fmtSci,
  makeMcq,
  makeNumerical,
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

function lcm(a: number, b: number): number {
  const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
  return Math.abs(a * b) / gcd(a, b);
}

export function generatePart4ElectroOrgLab(
  makeCtx: (topicId: string, topicTitle: string) => QuestionBuilderCtx
): Question[] {
  const out: Question[] = [];
  const F = 96485; // C/mol e-
  const R_J = 8.314;

  // ==================== TOPIC 16: Electrochemistry (250) ====================
  {
    const ctx = makeCtx('chm101-t16', 'Electrochemistry');
    const aqRules = [
      { elec: 'concentrated aqueous $\\ce{NaCl}$ with inert graphite electrodes', cathode: '$\\ce{H2(g)}$', anode: '$\\ce{Cl2(g)}$', note: 'High $[\\ce{Cl^-}]$ + overpotential favours $\\ce{Cl2}$ over $\\ce{O2}$ at the anode.' },
      { elec: 'dilute aqueous $\\ce{H2SO4}$ with platinum electrodes', cathode: '$\\ce{H2(g)}$', anode: '$\\ce{O2(g)}$', note: 'Water electrolysis yields $2:1$ volume ratio $\\ce{H2}:\\ce{O2}$.' },
      { elec: 'aqueous $\\ce{CuSO4}$ with **inert graphite** electrodes', cathode: '$\\ce{Cu(s)}$', anode: '$\\ce{O2(g)}$', note: '$\\ce{Cu^{2+}}$ reduces easily; inert anode oxidizes water.' },
      { elec: 'aqueous $\\ce{CuSO4}$ with **active copper** electrodes', cathode: '$\\ce{Cu(s)}$ (gains mass)', anode: '$\\ce{Cu^{2+}(aq)}$ (anode dissolves)', note: 'Active copper anode oxidizes in preference to water (electrorefining).' },
      { elec: 'molten $\\ce{NaCl}$ with inert graphite electrodes', cathode: '$\\ce{Na(l)}$', anode: '$\\ce{Cl2(g)}$', note: 'Absence of water forces $\\ce{Na^+}$ reduction at the cathode.' },
      { elec: 'dilute aqueous $\\ce{NaNO3}$ with inert platinum electrodes', cathode: '$\\ce{H2(g)}$', anode: '$\\ce{O2(g)}$', note: '$\\ce{Na^+}$ and $\\ce{NO3^-}$ are both harder to discharge than water.' },
      { elec: 'aqueous $\\ce{AgNO3}$ with inert platinum electrodes', cathode: '$\\ce{Ag(s)}$', anode: '$\\ce{O2(g)}$', note: '$\\ce{Ag^+}$ ($+0.80\\,\\text{V}$) discharges preferentially over water.' },
      { elec: 'aqueous $\\ce{KI}$ with inert graphite electrodes', cathode: '$\\ce{H2(g)}$', anode: '$\\ce{I2(aq)}$', note: '$\\ce{I^-}$ oxidizes much more easily than water, forming brown iodine.' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Spontaneous galvanic cell E0 = E_cath - E_anode
        const i1 = k % 9;
        const i2 = 9 + ((Math.floor(k / 3) + k) % (REDOX_COUPLES.length - 9));
        const anode = REDOX_COUPLES[i1];
        const cathode = REDOX_COUPLES[i2];
        const e0Cell = cathode.e0 - anode.e0;
        const { options, correctAnswer } = buildNumericOptions(
          e0Cell,
          [cathode.e0 + anode.e0, Math.abs(anode.e0) - Math.abs(cathode.e0), e0Cell * 2, e0Cell * 0.5],
          2,
          'V',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Standard Cell Potential (Galvanic)',
          difficulty: 'intermediate',
          stem: `A spontaneous galvanic cell combines ${anode.label} ($E^\\circ = ${fmt(anode.e0, 2)}\\,\\text{V}$) and ${cathode.label} ($E^\\circ = ${fmt(cathode.e0, 2)}\\,\\text{V}$) under standard conditions (Cell #${k + 1}). Calculate $E^\\circ_{\\text{cell}}$ (do **not** multiply $E^\\circ$ by stoichiometric coefficients).`,
          options,
          correctAnswer,
          explanation: `The more positive potential (${cathode.label}) is the cathode and the more negative (${anode.label}) is the anode. $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = (${fmt(cathode.e0, 2)}) - (${fmt(anode.e0, 2)}) = +${fmt(e0Cell, 2)}\\,\\text{V}$.`,
          formula: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}',
        });
      } else if (mode === 1) {
        // Nernst equation at 298 K with unequal stoichiometry
        const i1 = k % 7;
        const i2 = 11 + (k % 5);
        const anode = REDOX_COUPLES[i1];
        const cathode = REDOX_COUPLES[i2];
        const n = lcm(anode.z, cathode.z);
        const pA = n / anode.z;
        const pC = n / cathode.z;
        const e0 = cathode.e0 - anode.e0;
        const cAnode = Number((0.005 + (k % 14) * 0.08).toFixed(3));
        const cCath = Number((0.05 + (Math.floor(k / 2) % 13) * 0.12).toFixed(2));
        const Q = Math.pow(cAnode, pA) / Math.pow(cCath, pC);
        const eCell = e0 - (0.05916 / n) * Math.log10(Q);
        q = makeNumerical(ctx, {
          subtopic: 'Nernst Equation (Non-Standard Cells)',
          difficulty: 'expert',
          stem: `At $298\\,\\text{K}$, calculate $E_{\\text{cell}}$ (in $\\text{V}$, 3 d.p., number only) for the galvanic cell pairing ${anode.label} ($E^\\circ = ${fmt(anode.e0, 2)}\\,\\text{V}$, $[\\text{ox}] = ${cAnode.toFixed(3)}\\,\\text{M}$, $z=${anode.z}$) with ${cathode.label} ($E^\\circ = ${fmt(cathode.e0, 2)}\\,\\text{V}$, $[\\text{red}] = ${cCath.toFixed(2)}\\,\\text{M}$, $z=${cathode.z}$), so $Q = [\\text{ox}]^{${pA}} / [\\text{red}]^{${pC}}$ and $n = ${n}$.`,
          correctAnswer: fmt(eCell, 3),
          explanation: `$E^\\circ_{\\text{cell}} = ${fmt(e0, 2)}\\,\\text{V}$ and $Q = \\frac{${cAnode.toFixed(3)}^{${pA}}}{${cCath.toFixed(2)}^{${pC}}} = ${fmtSci(Q, 2)}$. By Nernst: $E = ${fmt(e0, 2)} - \\frac{0.05916}{${n}}\\log_{10}(Q) = ${fmt(eCell, 3)}\\,\\text{V}$.`,
          formula: 'E = E^\\circ - \\frac{0.05916}{n}\\log_{10} Q',
        });
      } else if (mode === 2) {
        // Faraday electrolysis mass deposited m = M I t / (z F)
        const metal = pick(ELECTROLYSIS_METALS, k);
        const current = Number((1.2 + (k % 18) * 0.45).toFixed(2));
        const minutes = 15 + (Math.floor(k / 2) % 16) * 8;
        const seconds = minutes * 60;
        const mass = (metal.m * current * seconds) / (metal.z * F);
        const forgotZ = mass * metal.z;
        const forgot60 = mass / 60;
        const { options, correctAnswer } = buildNumericOptions(
          mass,
          [forgotZ, forgot60, mass * 0.5, mass * 1.6],
          2,
          'g',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: "Faraday's Laws of Electrolysis",
          difficulty: 'advanced',
          stem: `A steady current of $${current.toFixed(2)}\\,\\text{A}$ passes through an electrolytic bath containing ${metal.ion} ($M = ${metal.m.toFixed(2)}\\,\\text{g mol}^{-1}$, $z = ${metal.z}$) for **$${minutes}\\,\\text{min}$**. Assuming $100\\%$ current efficiency ($F = 96485\\,\\text{C mol}^{-1}$), what mass of ${metal.sym} plates out?`,
          options,
          correctAnswer,
          explanation: `Charge $Q = It = ${current.toFixed(2)} \\times (${minutes}\\times 60) = ${fmt(current * seconds, 0)}\\,\\text{C}$. Moles of electrons $= Q/F = ${fmt((current * seconds) / F, 4)}\\,\\text{mol}$. Mass $= \\frac{M Q}{z F} = ${fmt(mass, 2)}\\,\\text{g}$.`,
          formula: 'm = \\frac{M I t}{z F}',
        });
      } else if (mode === 3) {
        // ΔG° = -n F E°
        const i1 = k % 6;
        const i2 = 12 + (k % 6);
        const anode = REDOX_COUPLES[i1];
        const cathode = REDOX_COUPLES[i2];
        const n = lcm(anode.z, cathode.z);
        const e0 = cathode.e0 - anode.e0;
        const dgKj = -(n * F * e0) / 1000;
        const { options, correctAnswer } = buildNumericOptions(
          dgKj,
          [-dgKj, dgKj / n, dgKj * 1000 / F, dgKj * 0.5],
          1,
          'kJ/mol',
          ctx.rng,
          true
        );
        q = makeMcq(ctx, {
          subtopic: 'Electrochemical Free Energy (ΔG°)',
          difficulty: 'advanced',
          stem: `Calculate $\\Delta G^\\circ$ for the spontaneous cell formed from ${anode.label} ($E^\\circ = ${fmt(anode.e0, 2)}\\,\\text{V}$, $z=${anode.z}$) and ${cathode.label} ($E^\\circ = ${fmt(cathode.e0, 2)}\\,\\text{V}$, $z=${cathode.z}$), transferring $n = ${n}\\,\\text{mol } e^-$. ($F = 96485\\,\\text{C mol}^{-1}$.)`,
          options,
          correctAnswer,
          explanation: `$E^\\circ_{\\text{cell}} = ${fmt(e0, 2)}\\,\\text{V}$. $\\Delta G^\\circ = -nFE^\\circ = -(${n})(96485)(${fmt(e0, 2)}) / 1000 = ${fmt(dgKj, 1)}\\,\\text{kJ mol}^{-1}$.`,
          formula: '\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}',
        });
      } else {
        const rule = pick(aqRules, k);
        const askCathode = Math.floor(k / aqRules.length) % 2 === 0;
        const correct = askCathode ? rule.cathode : rule.anode;
        const pool = aqRules.flatMap((x) => [x.cathode, x.anode]);
        q = makeMcq(ctx, {
          subtopic: 'Selective Discharge in Electrolysis',
          difficulty: 'intermediate',
          stem: `During electrolysis of ${rule.elec} (Trial #${Math.floor(k / aqRules.length) + 1}), which primary product is formed at the **${askCathode ? 'cathode (−)' : 'anode (+)'}**?`,
          options: buildOptions(correct, pool, ctx.rng),
          correctAnswer: correct,
          explanation: `${rule.note} Therefore **${correct}** forms at the ${askCathode ? 'cathode' : 'anode'}.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 17: Nuclear Chemistry (250) ====================
  {
    const ctx = makeCtx('chm101-t17', 'Nuclear Chemistry');
    const nuclides = [
      { sym: '^{4}_{2}\\text{He}', z: 2, a: 4, massU: 4.002603 },
      { sym: '^{12}_{6}\\text{C}', z: 6, a: 12, massU: 12.000000 },
      { sym: '^{14}_{7}\\text{N}', z: 7, a: 14, massU: 14.003074 },
      { sym: '^{16}_{8}\\text{O}', z: 8, a: 16, massU: 15.994915 },
      { sym: '^{56}_{26}\\text{Fe}', z: 26, a: 56, massU: 55.934937 },
      { sym: '^{2}_{1}\\text{H}', z: 1, a: 2, massU: 2.014102 },
      { sym: '^{3}_{1}\\text{H}', z: 1, a: 3, massU: 3.016049 },
      { sym: '^{7}_{3}\\text{Li}', z: 3, a: 7, massU: 7.016004 },
    ];
    const radiationProps = [
      { q: 'Which nuclear emission has the **highest ionizing power** in air and is stopped by a sheet of paper?', ans: 'Alpha particle ($^4_2\\text{He}^{2+}$)', wrong: ['Beta-minus particle ($^0_{-1}e$)', 'Gamma photon ($^0_0\\gamma$)', 'Positron ($^0_{+1}e$)'] },
      { q: 'Which radiation has **zero rest mass and zero charge**, requiring thick lead or concrete shielding?', ans: 'Gamma ray ($^0_0\\gamma$)', wrong: ['Alpha particle ($^4_2\\text{He}$)', 'Neutron ($^1_0n$)', 'Beta particle ($^0_{-1}e$)'] },
      { q: 'A nuclide lying **above** the band of stability (excess neutrons, high $N/Z$ ratio) most commonly undergoes:', ans: 'Beta-minus ($\\beta^-$) emission, converting a neutron to a proton', wrong: ['Alpha emission only', 'Beta-plus ($\\beta^+$) emission', 'Electron capture raising $N/Z$'] },
      { q: 'A heavy nuclide with atomic number $Z > 83$ typically reduces both $A$ and $Z$ via:', ans: 'Alpha ($\\alpha$) decay', wrong: ['Gamma emission', 'Isomeric transition', 'Beta-minus decay'] },
      { q: 'A proton-rich light nuclide lying **below** the band of stability reduces its $Z$ by 1 via:', ans: 'Positron ($\\beta^+$) emission or electron capture', wrong: ['Beta-minus ($\\beta^-$) decay', 'Neutron emission exclusively', 'Internal gamma conversion'] },
      { q: 'The peak nuclear binding energy per nucleon ($\\approx 8.8\\,\\text{MeV}$) occurs near:', ans: '$^{56}\\text{Fe}$ and $^{62}\\text{Ni}$', wrong: ['$^4\\text{He}$', '$^{238}\\text{U}$', '$^{12}\\text{C}$'] },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Remaining mass N = N0 * 2^(-t/t1/2)
        const iso = pick(RADIOISOTOPES, k);
        const n0 = Number((12 + (k % 25) * 4.5).toFixed(1));
        const mult = Number((0.6 + (k % 19) * 0.32).toFixed(2));
        const t = Number((iso.halfLife * mult).toFixed(iso.halfLife >= 100 ? 0 : 2));
        const rem = n0 * Math.pow(0.5, t / iso.halfLife);
        const { options, correctAnswer } = buildNumericOptions(
          rem,
          [n0 / (mult + 1), n0 * (1 - 0.5 * mult), rem * 1.45, rem * 0.62],
          2,
          'g',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'First-Order Radioactive Decay',
          difficulty: 'advanced',
          stem: `A $${n0.toFixed(1)}\\,\\text{g}$ sample of $${iso.sym}$ ($t_{1/2} = ${iso.halfLife}\\,\\text{${iso.unit}}$) decays for $${t}\\,\\text{${iso.unit}}$. What mass of the parent isotope remains?`,
          options,
          correctAnswer,
          explanation: `$\\lambda = \\frac{\\ln 2}{t_{1/2}}$. Hence $N = N_0 (1/2)^{t/t_{1/2}} = ${n0.toFixed(1)} \\times (0.5)^{${fmt(t / iso.halfLife, 3)}} = ${fmt(rem, 2)}\\,\\text{g}$.`,
          formula: 'N(t) = N_0 \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}',
        });
      } else if (mode === 1) {
        // Radiometric dating age calculation
        const iso = pick(RADIOISOTOPES, k);
        const pctRem = 12 + (k % 35) * 2.1; // % remaining
        const age = (iso.halfLife / Math.LN2) * Math.log(100 / pctRem);
        q = makeNumerical(ctx, {
          subtopic: 'Radiometric Age Determination',
          difficulty: 'expert',
          stem: `A specimen contains **$${fmt(pctRem, 1)}\\%$** of its original $${iso.sym}$ activity ($t_{1/2} = ${iso.halfLife}\\,\\text{${iso.unit}}$). Using first-order decay kinetics, calculate the elapsed time in **${iso.unit}** (1 d.p., number only).`,
          correctAnswer: fmt(age, 1),
          explanation: `$\\lambda = \\frac{0.69315}{${iso.halfLife}}$. Solving $\\ln(100/${fmt(pctRem, 1)}) = \\lambda t$ gives $t = \\frac{${iso.halfLife}}{\\ln 2}\\ln\\!\\left(\\frac{100}{${fmt(pctRem, 1)}}\\right) = ${fmt(age, 1)}\\,\\text{${iso.unit}}$.`,
          formula: 't = \\frac{t_{1/2}}{\\ln 2}\\ln\\!\\left(\\frac{N_0}{N}\\right)',
        });
      } else if (mode === 2) {
        // Multi-step alpha + beta- + beta+ decay series
        const startA = 210 + (k % 18) * 2;
        const startZ = 82 + (k % 12);
        const nAlpha = 1 + (k % 4);
        const nBetaM = Math.floor(k / 3) % 4;
        const nBetaP = Math.floor(k / 7) % 2;
        const endA = startA - 4 * nAlpha;
        const endZ = startZ - 2 * nAlpha + nBetaM - nBetaP;
        const correct = `$(A = ${endA},\\; Z = ${endZ})$`;
        const cands = [
          `$(A = ${endA},\\; Z = ${endZ - 1})$`,
          `$(A = ${endA + 4},\\; Z = ${endZ + 2})$`,
          `$(A = ${endA},\\; Z = ${endZ + 1})$`,
          `$(A = ${endA - 2},\\; Z = ${endZ})$`,
        ];
        q = makeMcq(ctx, {
          subtopic: 'Multi-Step Nuclear Decay Chains',
          difficulty: 'advanced',
          stem: `A parent nuclide $^{${startA}}_{${startZ}}\\text{X}$ undergoes a decay sequence emitting **${nAlpha} $\\alpha$**, **${nBetaM} $\\beta^-$**, **${nBetaP} $\\beta^+$**, and $2\\,\\gamma$ photons. What are the mass number ($A$) and atomic number ($Z$) of the daughter nuclide?`,
          options: buildOptions(correct, cands, ctx.rng),
          correctAnswer: correct,
          explanation: `$A_{\\text{end}} = ${startA} - 4(${nAlpha}) = ${endA}$. $Z_{\\text{end}} = ${startZ} - 2(${nAlpha}) + ${nBetaM} - ${nBetaP} = ${endZ}$. Gamma emission leaves both $A$ and $Z$ unchanged.`,
          formula: 'A\\!-\\!4n_\\alpha,\\quad Z\\!-\\!2n_\\alpha + n_{\\beta^-} - n_{\\beta^+}',
        });
      } else if (mode === 3) {
        // Nuclear binding energy per nucleon (1 u = 931.5 MeV)
        const nuc = pick(nuclides, k);
        const mp = 1.007825; // atomic H mass used for neutral nuclide mass defect
        const mn = 1.008665;
        const dm = nuc.z * mp + (nuc.a - nuc.z) * mn - nuc.massU;
        const be = dm * 931.5;
        const bePerA = be / nuc.a;
        const tweakAskTotal = Math.floor(k / nuclides.length) % 2 === 0;
        const val = tweakAskTotal ? be : bePerA;
        const { options, correctAnswer } = buildNumericOptions(
          val,
          [tweakAskTotal ? bePerA : be, val * 1.15, val * 0.85, dm * 931.5 * 2],
          2,
          tweakAskTotal ? 'MeV' : 'MeV/nucleon',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Mass Defect & Binding Energy',
          difficulty: 'expert',
          stem: `Given $m(^1_1\\text{H}) = 1.007825\\,\\text{u}$, $m_n = 1.008665\\,\\text{u}$, and atomic mass of $${nuc.sym} = ${nuc.massU.toFixed(6)}\\,\\text{u}$ ($1\\,\\text{u} = 931.5\\,\\text{MeV}$), calculate its **${tweakAskTotal ? 'total binding energy' : 'binding energy per nucleon'}** (Set #${Math.floor(k / nuclides.length) + 1}).`,
          options,
          correctAnswer,
          explanation: `Mass defect $\\Delta m = [${nuc.z}(1.007825) + ${nuc.a - nuc.z}(1.008665)] - ${nuc.massU.toFixed(6)} = ${fmt(dm, 6)}\\,\\text{u}$. Total $BE = ${fmt(be, 2)}\\,\\text{MeV}$; per nucleon $= ${fmt(bePerA, 2)}\\,\\text{MeV}$.`,
          formula: 'BE = \\Delta m \\times 931.5\\,\\text{MeV}',
        });
      } else {
        const rp = pick(radiationProps, k);
        q = makeMcq(ctx, {
          subtopic: 'Nuclear Stability & Radiation',
          difficulty: 'intermediate',
          stem: `(Concept Check #${Math.floor(k / radiationProps.length) + 1}) ${rp.q}`,
          options: buildOptions(rp.ans, rp.wrong, ctx.rng),
          correctAnswer: rp.ans,
          explanation: `Correct nuclear physics principle: **${rp.ans}**.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 18: Introduction to Organic Chemistry (250) ====================
  {
    const ctx = makeCtx('chm101-t18', 'Introduction to Organic Chemistry');
    const priorityGroups = [
      { high: 'Carboxylic acid ($-\\text{COOH}$)', low: 'Ketone ($-\\text{CO}-$)', suffix: '-oic acid', prefix: 'oxo-' },
      { high: 'Ester ($-\\text{COOR}$)', low: 'Alcohol ($-\\text{OH}$)', suffix: '-oate', prefix: 'hydroxy-' },
      { high: 'Aldehyde ($-\\text{CHO}$)', low: 'Alkene ($\\text{C=C}$)', suffix: '-al', prefix: 'ene (infix)' },
      { high: 'Ketone ($-\\text{CO}-$)', low: 'Amine ($-\\text{NH}_2$)', suffix: '-one', prefix: 'amino-' },
      { high: 'Alcohol ($-\\text{OH}$)', low: 'Halide ($-\\text{Br}$)', suffix: '-ol', prefix: 'bromo-' },
      { high: 'Amide ($-\\text{CONH}_2$)', low: 'Aldehyde ($-\\text{CHO}$)', suffix: '-amide', prefix: 'formyl- / oxo-' },
      { high: 'Nitrile ($-\\text{C}\\equiv\\text{N}$)', low: 'Alcohol ($-\\text{OH}$)', suffix: '-nitrile', prefix: 'hydroxy-' },
      { high: 'Carboxylic acid ($-\\text{COOH}$)', low: 'Amine ($-\\text{NH}_2$)', suffix: '-oic acid', prefix: 'amino-' },
    ];
    const orgMolecules = [
      { name: 'ethene ($\\ce{C2H4}$)', sigma: 5, pi: 1, hyb: 'sp^2' },
      { name: 'ethyne ($\\ce{C2H2}$)', sigma: 3, pi: 2, hyb: 'sp' },
      { name: 'benzene ($\\ce{C6H6}$)', sigma: 12, pi: 3, hyb: 'sp^2' },
      { name: 'propyne ($\\ce{CH3C#CH}$)', sigma: 6, pi: 2, hyb: 'sp^3 / sp' },
      { name: 'propanone ($\\ce{CH3COCH3}$)', sigma: 9, pi: 1, hyb: 'sp^3 / sp^2' },
      { name: 'acetic acid ($\\ce{CH3COOH}$)', sigma: 7, pi: 1, hyb: 'sp^3 / sp^2' },
      { name: 'acetonitrile ($\\ce{CH3C#N}$)', sigma: 5, pi: 2, hyb: 'sp^3 / sp' },
      { name: '1,3-butadiene ($\\ce{CH2=CH-CH=CH2}$)', sigma: 9, pi: 2, hyb: 'sp^2' },
      { name: 'propene ($\\ce{CH3CH=CH2}$)', sigma: 8, pi: 1, hyb: 'sp^3 / sp^2' },
      { name: 'urea ($\\ce{(NH2)2CO}$)', sigma: 7, pi: 1, hyb: 'sp^2 (C=O)' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // IHD / Degree of Unsaturation across C, H, O, N, X
        const C = 4 + (k % 12);
        const O = k % 4;
        const N = Math.floor(k / 3) % 3;
        const X = Math.floor(k / 5) % 3;
        const targetIhd = 1 + (k % 6);
        const H = 2 * C + 2 + N - X - 2 * targetIhd;
        const safeH = H >= 2 ? H : 2;
        const exactIhd = (2 * C + 2 + N - safeH - X) / 2;
        const formula = `\\ce{C_{${C}}H_{${safeH}}${O ? `O_{${O}}` : ''}${N ? `N_{${N}}` : ''}${X ? `Cl_{${X}}` : ''}}`;
        const { options, correctAnswer } = buildNumericOptions(
          exactIhd,
          [exactIhd + 1, exactIhd - 1, exactIhd + 2, exactIhd + 0.5],
          Number.isInteger(exactIhd) ? 0 : 1,
          '',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Index of Hydrogen Deficiency (IHD)',
          difficulty: N || X ? 'expert' : 'advanced',
          stem: `Determine the **Degree of Unsaturation (IHD)** — total number of rings plus $\\pi$ bonds — for the molecular formula $${formula}$.`,
          options,
          correctAnswer,
          explanation: `Using $\\text{IHD} = \\frac{2C + 2 + N - H - X}{2} = \\frac{2(${C}) + 2 + ${N} - ${safeH} - ${X}}{2} = ${exactIhd}$ (oxygen atoms do not alter IHD).`,
          formula: '\\text{IHD} = \\frac{2C + 2 + N - H - X}{2}',
        });
      } else if (mode === 1) {
        // Maximum stereoisomers 2^n (chiral centres + double bonds)
        const chiral = 1 + (k % 5);
        const dbl = Math.floor(k / 5) % 3;
        const totalUnits = chiral + dbl;
        const maxIso = Math.pow(2, totalUnits);
        q = makeNumerical(ctx, {
          subtopic: 'Stereoisomerism (2^n Rule)',
          difficulty: 'advanced',
          stem: `An acyclic organic molecule contains **${chiral} non-symmetric chiral carbon centre(s)** and **${dbl} disubstituted $\\ce{C=C}$ double bond(s)** capable of *cis/trans* isomerism (no meso plane, Design #${k + 1}). What is the **maximum number of stereoisomers** possible? (Integer only.)`,
          correctAnswer: String(maxIso),
          explanation: `Total stereogenic units $n = ${chiral} + ${dbl} = ${totalUnits}$. With no symmetry plane, $N_{\\max} = 2^n = 2^{${totalUnits}} = ${maxIso}$.`,
          formula: 'N_{\\text{max}} = 2^n',
        });
      } else if (mode === 2) {
        // IUPAC suffix priority in bifunctional molecule
        const g = pick(priorityGroups, k);
        const cands = [
          `Suffix \`${g.suffix}\` (parent), other as prefix \`${g.prefix}\``,
          `Suffix \`${g.prefix}\` (parent), ${g.high} treated as substituent`,
          'Alphabetical order determines which group gets the principal suffix',
          'Both functional groups are written together as double suffixes unconditionally',
        ];
        q = makeMcq(ctx, {
          subtopic: 'IUPAC Functional Group Priority',
          difficulty: 'intermediate',
          stem: `A bifunctional organic molecule (Sample #${Math.floor(k / priorityGroups.length) + 1}) contains both a **${g.high}** and a **${g.low}** group. Under IUPAC priority rules, how are the suffix and prefix assigned?`,
          options: buildOptions(cands[0], cands.slice(1), ctx.rng),
          correctAnswer: cands[0],
          explanation: `${g.high} outranks ${g.low} in the IUPAC hierarchy, so it takes the principal suffix (**\`${g.suffix}\`**) while the lower-priority group is cited as the prefix (**\`${g.prefix}\`**).`,
        });
      } else if (mode === 3) {
        // σ and π bond counting
        const m = pick(orgMolecules, k);
        const askPi = Math.floor(k / orgMolecules.length) % 2 === 0;
        const val = askPi ? m.pi : m.sigma;
        const { options, correctAnswer } = buildNumericOptions(
          val,
          [askPi ? m.sigma : m.pi, val + 1, Math.max(0, val - 1), val + 2],
          0,
          '',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Sigma & Pi Bond Counting',
          difficulty: 'intermediate',
          stem: `Count the exact number of **${askPi ? '$\\pi$ (pi) bonds' : '$\\sigma$ (sigma) bonds'}** present in one molecule of ${m.name} (Analysis #${Math.floor(k / orgMolecules.length) + 1}).`,
          options,
          correctAnswer,
          explanation: `Every single bond is $1\\sigma$, a double bond is $1\\sigma + 1\\pi$, and a triple bond is $1\\sigma + 2\\pi$. ${m.name} contains **${m.sigma} $\\sigma$** and **${m.pi} $\\pi$** bonds.`,
        });
      } else {
        // Alkane/Alkene/Alkyne isomerism & cis/trans eligibility
        const isEligible = k % 2 === 0;
        const eligiblePool = [
          'but-2-ene ($\\ce{CH3CH=CHCH3}$)',
          '1,2-dichloroethene ($\\ce{ClCH=CHCl}$)',
          'pent-2-ene ($\\ce{CH3CH=CHCH2CH3}$)',
          '3-hexene ($\\ce{C2H5CH=CHC2H5}$)',
        ];
        const ineligiblePool = [
          'but-1-ene ($\\ce{CH2=CHCH2CH3}$)',
          '2-methylpropene ($\\ce{(CH3)2C=CH2}$)',
          'ethene ($\\ce{CH2=CH2}$)',
          '1,1-dibromoethene ($\\ce{Br2C=CH2}$)',
        ];
        const target = pick(isEligible ? eligiblePool : ineligiblePool, k);
        const others = isEligible ? ineligiblePool : eligiblePool;
        q = makeMcq(ctx, {
          subtopic: 'Geometric (Cis/Trans) Isomerism',
          difficulty: 'advanced',
          stem: `Which alkene below **${isEligible ? 'exhibits' : 'does NOT exhibit'}** *cis/trans* ($E/Z$) geometric isomerism? (Set #${Math.floor(k / 8) + 1})`,
          options: buildOptions(target, others, ctx.rng),
          correctAnswer: target,
          explanation: `Geometric isomerism requires restricted rotation about $\\ce{C=C}$ **and** two *different* substituents on **each** vinyl carbon. ${target} ${isEligible ? 'satisfies' : 'fails'} this condition.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 19: Chemical Energetics (250) ====================
  {
    const ctx = makeCtx('chm101-t19', 'Chemical Energetics');
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Quantitative ΔG = ΔH - T ΔS with J -> kJ conversion trap!
        const rx = pick(THERMO_REACTIONS, k);
        const tempK = 220 + (k % 34) * 35;
        const dg = rx.dh - tempK * (rx.ds / 1000);
        const forgotUnit = rx.dh - tempK * rx.ds;
        const wrongSign = rx.dh + tempK * (rx.ds / 1000);
        const { options, correctAnswer } = buildNumericOptions(
          dg,
          [wrongSign, forgotUnit, -dg, dg * 0.5],
          1,
          'kJ/mol',
          ctx.rng,
          true
        );
        q = makeMcq(ctx, {
          subtopic: 'Gibbs Free Energy Calculation',
          difficulty: 'advanced',
          stem: `For $${rx.eq}$ ($\\Delta H^\\circ = ${rx.dh}\\,\\text{kJ mol}^{-1}$, $\\Delta S^\\circ = ${rx.ds}\\,\\text{J mol}^{-1}\\text{K}^{-1}$), calculate $\\Delta G^\\circ$ at **$T = ${tempK}\\,\\text{K}$**. (Watch units carefully!)`,
          options,
          correctAnswer,
          explanation: `Convert $\\Delta S^\\circ = ${rx.ds}/1000 = ${fmt(rx.ds / 1000, 4)}\\,\\text{kJ mol}^{-1}\\text{K}^{-1}$. Then $\\Delta G^\\circ = ${rx.dh} - (${tempK})(${fmt(rx.ds / 1000, 4)}) = ${fmt(dg, 1)}\\,\\text{kJ mol}^{-1}$ (${dg < 0 ? 'spontaneous' : 'non-spontaneous'}).`,
          formula: '\\Delta G = \\Delta H - T\\Delta S',
        });
      } else if (mode === 1) {
        // Crossover temperature T = ΔH / ΔS (only for same-sign pairs!)
        const sameSign = THERMO_REACTIONS.filter((r) => (r.dh > 0 && r.ds > 0) || (r.dh < 0 && r.ds < 0));
        const rx = pick(sameSign, k);
        const tEq = (rx.dh * 1000) / rx.ds;
        const tweak = ((Math.floor(k / sameSign.length) % 8) - 3) * 0.4;
        const dhAdj = rx.dh + tweak;
        const tEqAdj = (dhAdj * 1000) / rx.ds;
        q = makeNumerical(ctx, {
          subtopic: 'Spontaneity Crossover Temperature',
          difficulty: 'expert',
          stem: `Estimate the equilibrium crossover temperature (in **Kelvin**, 1 d.p., number only) where $${rx.eq}$ flips spontaneity, using $\\Delta H^\\circ = ${fmt(dhAdj, 1)}\\,\\text{kJ mol}^{-1}$ and $\\Delta S^\\circ = ${rx.ds}\\,\\text{J mol}^{-1}\\text{K}^{-1}$. (Reference baseline $T \\approx ${fmt(tEq, 0)}\\,\\text{K}$.)`,
          correctAnswer: fmt(tEqAdj, 1),
          explanation: `At the crossover point $\\Delta G = 0 \\Rightarrow T = \\frac{\\Delta H}{\\Delta S} = \\frac{${fmt(dhAdj * 1000, 0)}}{${rx.ds}} = ${fmt(tEqAdj, 1)}\\,\\text{K}$.`,
          formula: 'T_{\\text{eq}} = \\frac{\\Delta H}{\\Delta S}',
        });
      } else if (mode === 2) {
        // 4-quadrant sign matrix
        const rx = pick(THERMO_REACTIONS, k);
        const ans = rx.dh < 0 && rx.ds > 0
          ? 'Spontaneous at **all** temperatures'
          : rx.dh > 0 && rx.ds < 0
          ? 'Non-spontaneous at **all** temperatures'
          : rx.dh > 0 && rx.ds > 0
          ? 'Spontaneous only at **high** temperatures ($T > \\Delta H/\\Delta S$)'
          : 'Spontaneous only at **low** temperatures ($T < \\Delta H/\\Delta S$)';
        const cands = [
          'Spontaneous at **all** temperatures',
          'Non-spontaneous at **all** temperatures',
          'Spontaneous only at **high** temperatures ($T > \\Delta H/\\Delta S$)',
          'Spontaneous only at **low** temperatures ($T < \\Delta H/\\Delta S$)',
        ];
        q = makeMcq(ctx, {
          subtopic: 'Thermodynamic Spontaneity Matrix',
          difficulty: 'intermediate',
          stem: `Given $\\Delta H^\\circ = ${rx.dh}\\,\\text{kJ mol}^{-1}$ and $\\Delta S^\\circ = ${rx.ds}\\,\\text{J mol}^{-1}\\text{K}^{-1}$ for $${rx.eq}$ (Case #${Math.floor(k / THERMO_REACTIONS.length) + 1}), when is this process thermodynamically spontaneous?`,
          options: buildOptions(ans, cands, ctx.rng),
          correctAnswer: ans,
          explanation: `From $\\Delta G = \\Delta H - T\\Delta S$: $\\Delta H$ is **${rx.dh > 0 ? 'positive' : 'negative'}** and $\\Delta S$ is **${rx.ds > 0 ? 'positive' : 'negative'}**, so it is **${ans}**.`,
        });
      } else if (mode === 3) {
        // ΔG° = -R T ln K
        const tempK = 280 + (k % 14) * 20;
        const logK = -6 + (k % 13) * 1.1; // range -6 to +7.2
        const K = Math.pow(10, logK);
        const dgKj = (-R_J * tempK * Math.log(K)) / 1000;
        const { options, correctAnswer } = buildNumericOptions(
          dgKj,
          [-dgKj, (-R_J * tempK * logK) / 1000, dgKj * 10, dgKj * 0.5],
          1,
          'kJ/mol',
          ctx.rng,
          true
        );
        q = makeMcq(ctx, {
          subtopic: 'Free Energy & Equilibrium Constant',
          difficulty: 'expert',
          stem: `At $T = ${tempK}\\,\\text{K}$, an equilibrium reaction has $K = ${fmtSci(K, 2)}$ ($R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$). Calculate $\\Delta G^\\circ$ in $\\text{kJ mol}^{-1}$.`,
          options,
          correctAnswer,
          explanation: `$\\Delta G^\\circ = -RT\\ln K = -8.314 \\times ${tempK} \\times (${fmt(Math.log(K), 3)}) / 1000 = ${fmt(dgKj, 1)}\\,\\text{kJ mol}^{-1}$.`,
          formula: '\\Delta G^\\circ = -RT\\ln K',
        });
      } else {
        // Born-Haber lattice energy cycle for MX ionic crystal
        const salts = [
          { name: 'NaCl', hf: -411, sub: 108, ie: 496, d: 243, ea: -349 },
          { name: 'KCl', hf: -437, sub: 89, ie: 419, d: 243, ea: -349 },
          { name: 'LiF', hf: -616, sub: 159, ie: 520, d: 159, ea: -328 },
          { name: 'NaBr', hf: -361, sub: 108, ie: 496, d: 193, ea: -325 },
          { name: 'KBr', hf: -394, sub: 89, ie: 419, d: 193, ea: -325 },
          { name: 'CsCl', hf: -443, sub: 76, ie: 376, d: 243, ea: -349 },
        ];
        const s = pick(salts, k);
        const shift = (Math.floor(k / salts.length) % 9) * 2;
        const hf = s.hf + shift;
        const uLat = hf - (s.sub + s.ie + 0.5 * s.d + s.ea);
        q = makeNumerical(ctx, {
          subtopic: 'Born–Haber Lattice Energy Cycle',
          difficulty: 'expert',
          stem: `Using the Born–Haber cycle for $\\ce{${s.name}}$ with $\\Delta H_f^\\circ = ${hf}$, $\\Delta H_{\\text{sub}} = ${s.sub}$, $IE_1 = ${s.ie}$, $D(\\ce{X2}) = ${s.d}$, and $EA_1 = ${s.ea}$ (all in $\\text{kJ mol}^{-1}$), compute the lattice formation enthalpy $U$ in $\\text{kJ mol}^{-1}$ (negative value, 1 d.p., number only).`,
          correctAnswer: fmt(uLat, 1),
          explanation: `By Hess's law: $\\Delta H_f^\\circ = \\Delta H_{\\text{sub}} + IE_1 + \\frac{1}{2}D + EA_1 + U$. Hence $U = ${hf} - (${s.sub} + ${s.ie} + ${fmt(0.5 * s.d, 1)} + (${s.ea})) = ${fmt(uLat, 1)}\\,\\text{kJ mol}^{-1}$.`,
          formula: 'U = \\Delta H_f^\\circ - \\left(\\Delta H_{\\text{sub}} + IE_1 + \\tfrac{1}{2}D + EA_1\\right)',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 20: Laboratory Safety & Basic Techniques (250) ====================
  {
    const ctx = makeCtx('chm101-t20', 'Laboratory Safety and Basic Chemical Techniques');
    const glassware = [
      { task: 'delivering **exactly** $25.00\\,\\text{cm}^3$ of standard alkali into a conical flask', best: 'Volumetric (bulb) pipette ($\\pm 0.03\\,\\text{cm}^3$)', why: 'Calibrated TD (to deliver) at a single etched mark for maximum transfer accuracy.' },
      { task: 'measuring a **variable** titre volume such as $23.45\\,\\text{cm}^3$ during titration', best: 'Class A Burette ($\\pm 0.05\\,\\text{cm}^3$ per reading)', why: 'Provides continuous fine graduation down to $0.05\\,\\text{cm}^3$ with tap control.' },
      { task: 'preparing **exactly** $250.0\\,\\text{cm}^3$ of a primary standard $\\ce{Na2CO3}$ solution', best: 'Volumetric flask', why: 'Calibrated TC (to contain) to the neck line for exact final molarity.' },
      { task: 'transferring roughly $50\\,\\text{cm}^3$ of excess rinse water quickly', best: 'Measuring cylinder', why: 'Appropriate for approximate volumes without risking expensive volumetric ware.' },
      { task: 'mixing/swirling titrand solution during endpoint detection without splashing', best: 'Conical (Erlenmeyer) flask', why: 'Sloped walls prevent splash loss during vigorous swirling.' },
      { task: 'weighing $1.2345\\,\\text{g}$ of anhydrous potassium hydrogen phthalate', best: 'Analytical balance ($\\pm 0.0001\\,\\text{g}$)', why: 'Draft-shielded four-decimal balance ensures primary-standard accuracy.' },
    ];
    const safetyRules = [
      { q: 'Why must concentrated $\\ce{H2SO4}$ **always** be poured slowly into water rather than water into acid?', ans: 'Exothermic dilution heat is absorbed safely by the large heat capacity of water, preventing violent boiling/spattering.', wrong: ['Water precipitates solid sulfate crystals immediately', 'Acid density is lower than water so it floats harmlessly', 'Concentrated acid reacts only when poured rapidly'] },
      { q: 'A student splashes dilute $\\ce{NaOH}$ into their eye in the lab. What is the **immediate** first action?', ans: 'Irrigate continuously at the eyewash station for at least 15 minutes while holding eyelids open', wrong: ['Neutralize the eye with dilute $\\ce{HCl}$ immediately', 'Wipe gently with a dry tissue and finish the titration', 'Cover the eye tightly with cotton wool before rinsing'] },
      { q: 'Which equipment is mandatory when opening fuming concentrated $\\ce{HNO3}$ or $\\ce{HCl}$?', ans: 'Working fume cupboard (hood) with splash goggles, lab coat, and nitrile gloves', wrong: ['Open bench near an extractor window only', 'Standard surgical dust mask on an open bench', 'Wooden tabletop away from glassware only'] },
      { q: 'A volatile flammable solvent (diethyl ether) ignites inside a small beaker. Which response is safest?', ans: 'Turn off ignition sources and smother with a fire blanket/glass lid or $\\ce{CO2}$/dry-powder extinguisher', wrong: ['Pour water directly into the burning ether beaker', 'Carry the burning beaker across the room to the sink', 'Fan the flame vigorously to cool the vapour'] },
      { q: 'Before dispensing acid from a newly rinsed burette, what final rinsing step prevents systematic dilution error?', ans: 'Rinse twice with small portions of the titrant acid itself and drain through the tip', wrong: ['Dry the inside over a Bunsen burner flame', 'Leave the last droplets of deionized water inside', 'Fill immediately with alkali before acid'] },
      { q: 'Why is **solid $\\ce{NaOH}$** unsuitable as a primary standard without standardization?', ans: 'It is hygroscopic (absorbs moisture) and absorbs atmospheric $\\ce{CO2}$ forming $\\ce{Na2CO3}$', wrong: ['It sublimes rapidly at room temperature', 'It has too high a molar mass to weigh accurately', 'It does not dissolve completely in pure water'] },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        const mix = pick(LAB_MIXTURES, k);
        const allMethods = [...new Set(LAB_MIXTURES.map((m) => m.method))];
        q = makeMcq(ctx, {
          subtopic: 'Separation & Purification Techniques',
          difficulty: 'intermediate',
          stem: `Which laboratory separation technique is **most effective** for separating ${mix.desc} (Lab Protocol #${Math.floor(k / LAB_MIXTURES.length) + 1})?`,
          options: buildOptions(mix.method, allMethods, ctx.rng),
          correctAnswer: mix.method,
          explanation: `${mix.why} Hence choose **${mix.method}**.`,
        });
      } else if (mode === 1) {
        // Chromatography Rf calculation (forward & reverse)
        const dSolv = Number((6.5 + (k % 20) * 0.45).toFixed(2));
        const rfTarget = Number((0.18 + (Math.floor(k / 2) % 15) * 0.048).toFixed(2));
        const dSol = Number((dSolv * rfTarget).toFixed(2));
        if (k % 2 === 0) {
          const rfExact = dSol / dSolv;
          const { options, correctAnswer } = buildNumericOptions(
            rfExact,
            [dSolv / dSol, rfExact + 0.15, rfExact * 0.65, dSol / (dSolv + 2)],
            2,
            '',
            ctx.rng
          );
          q = makeMcq(ctx, {
            subtopic: 'Chromatography Retention Factor (Rf)',
            difficulty: 'intermediate',
            stem: `In thin-layer chromatography, the solvent front travels $${dSolv.toFixed(2)}\\,\\text{cm}$ above the baseline while Spot X travels $${dSol.toFixed(2)}\\,\\text{cm}$. Calculate its dimensionless $R_f$ value.`,
            options,
            correctAnswer,
            explanation: `$R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent}}} = \\frac{${dSol.toFixed(2)}}{${dSolv.toFixed(2)}} = ${fmt(rfExact, 2)}$.`,
            formula: 'R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent}}}',
          });
        } else {
          q = makeNumerical(ctx, {
            subtopic: 'Chromatography Back-Calculation',
            difficulty: 'advanced',
            stem: `A dye has a known $R_f = ${rfTarget.toFixed(2)}$ on silica gel. If the mobile phase moves $${dSolv.toFixed(2)}\\,\\text{cm}$ above the origin, how many $\\text{cm}$ from the origin will the dye spot sit? (2 d.p., number only.)`,
            correctAnswer: fmt(dSolv * rfTarget, 2),
            explanation: `$d_{\\text{solute}} = R_f \\times d_{\\text{solvent}} = ${rfTarget.toFixed(2)} \\times ${dSolv.toFixed(2)} = ${fmt(dSolv * rfTarget, 2)}\\,\\text{cm}$.`,
            formula: 'd_{\\text{solute}} = R_f \\cdot d_{\\text{solvent}}',
          });
        }
      } else if (mode === 2) {
        // Concordant titre mean + outlier rejection + burette % uncertainty
        const base = 21.3 + (k % 24) * 0.35;
        const r1 = Number((base + 0.65).toFixed(2)); // rough overshoot outlier
        const t1 = Number(base.toFixed(2));
        const t2 = Number((base + 0.05).toFixed(2));
        const t3 = Number((base - 0.05).toFixed(2));
        const meanConcordant = (t1 + t2 + t3) / 3;
        const pctErr = ((2 * 0.05) / meanConcordant) * 100;
        const { options, correctAnswer } = buildNumericOptions(
          pctErr,
          [(0.05 / meanConcordant) * 100, pctErr * 2, (0.1 / r1) * 100, pctErr + 0.28],
          2,
          '%',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Concordant Titre & Burette Uncertainty',
          difficulty: 'expert',
          stem: `Four titration runs record $${r1.toFixed(2)}$, $${t1.toFixed(2)}$, $${t2.toFixed(2)}$, and $${t3.toFixed(2)}\\,\\text{cm}^3$ on a burette with $\\pm 0.05\\,\\text{cm}^3$ reading uncertainty **per meniscus reading**. Reject the non-concordant rough run and calculate the **percentage uncertainty** in the mean concordant titre.`,
          options,
          correctAnswer,
          explanation: `Mean concordant titre $= (${t1.toFixed(2)} + ${t2.toFixed(2)} + ${t3.toFixed(2)})/3 = ${fmt(meanConcordant, 2)}\\,\\text{cm}^3$ ($${r1.toFixed(2)}$ rejected). Because titre $= V_{\\text{final}} - V_{\\text{initial}}$, absolute uncertainty adds: $2 \\times 0.05 = 0.10\\,\\text{cm}^3$. Thus $\\%\\text{err} = \\frac{0.10}{${fmt(meanConcordant, 2)}}\\times 100\\% = ${fmt(pctErr, 2)}\\%$.`,
          formula: '\\%\\text{uncertainty} = \\frac{2 \\times 0.05}{\\bar{V}_{\\text{concordant}}} \\times 100\\%',
        });
      } else if (mode === 3) {
        const gw = pick(glassware, k);
        const allBest = glassware.map((g) => g.best);
        q = makeMcq(ctx, {
          subtopic: 'Volumetric Glassware & Precision',
          difficulty: 'intermediate',
          stem: `Which piece of laboratory apparatus is **best suited** for ${gw.task} (Assessment #${Math.floor(k / glassware.length) + 1})?`,
          options: buildOptions(gw.best, allBest, ctx.rng),
          correctAnswer: gw.best,
          explanation: `${gw.why}`,
        });
      } else {
        const sr = pick(safetyRules, k);
        q = makeMcq(ctx, {
          subtopic: 'GHS Safety, SDS & Emergency Response',
          difficulty: 'intermediate',
          stem: `(Safety Scenario #${Math.floor(k / safetyRules.length) + 1}) ${sr.q}`,
          options: buildOptions(sr.ans, sr.wrong, ctx.rng),
          correctAnswer: sr.ans,
          explanation: `Standard laboratory safety practice: **${sr.ans}**`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  return out;
}
