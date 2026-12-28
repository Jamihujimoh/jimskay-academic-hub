import type { Question } from '../../../types/academic';
import { ELEMENTS, VSEPR_SPECIES } from './datasets';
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

export function generatePart1Foundations(
  makeCtx: (topicId: string, topicTitle: string) => QuestionBuilderCtx
): Question[] {
  const out: Question[] = [];

  // ==================== TOPIC 1: Introduction to Chemistry (250) ====================
  {
    const ctx = makeCtx('chm101-t01', 'Introduction to Chemistry');
    const props = [
      { p: 'density', kind: 'Intensive', why: 'ratio of mass to volume cancels sample size' },
      { p: 'boiling point', kind: 'Intensive', why: 'fixed by intermolecular forces at given pressure' },
      { p: 'molar enthalpy of fusion', kind: 'Intensive', why: 'energy divided per mole stays invariant' },
      { p: 'total enthalpy change $\\Delta H$', kind: 'Extensive', why: 'scales directly with amount of substance reacting' },
      { p: 'heat capacity $C = mc$', kind: 'Extensive', why: 'depends directly on total sample mass $m$' },
      { p: 'specific heat capacity $c$', kind: 'Intensive', why: 'heat capacity normalized per unit mass' },
      { p: 'molarity $M$', kind: 'Intensive', why: 'moles divided by solution volume is invariant upon pouring out' },
      { p: 'refractive index', kind: 'Intensive', why: 'optical speed ratio depends only on substance identity' },
      { p: 'electrical resistance $R$', kind: 'Extensive', why: 'increases linearly with conductor length $L$' },
      { p: 'electrical resistivity $\\rho$', kind: 'Intensive', why: 'intrinsic bulk material constant independent of wire dimensions' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 6;
      let q: Question;
      if (mode === 0) {
        // Mixed sig-fig subtraction + multiplication
        const a = Number((10.5 + (k % 29) * 0.37).toFixed(2));
        const b = Number((2.1 + Math.floor(k / 3) % 7 * 0.8).toFixed(1));
        const c = Number((0.025 + (k % 17) * 0.0041).toFixed(4));
        const diff = a - b;
        const prod = diff * c;
        const dpDiff = Number(diff.toFixed(1));
        const diffSf = Math.abs(dpDiff) >= 10 ? 3 : 2;
        const correct = Number(prod.toPrecision(diffSf));
        const { options, correctAnswer } = buildNumericOptions(
          correct,
          [Number(prod.toPrecision(4)), Number(prod.toPrecision(1)), Number((prod * 10).toPrecision(diffSf)), Number((prod / 10).toPrecision(diffSf))],
          Math.max(2, diffSf + 1),
          '',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Significant Figures (Mixed Operations)',
          difficulty: 'advanced',
          stem: `Evaluate $(${a.toFixed(2)} - ${b.toFixed(1)}) \\times ${c.toFixed(4)}$ and report the answer with the **exact** number of significant figures dictated by propagation rules (Case #${k + 1}).`,
          options,
          correctAnswer,
          explanation: `First subtract (keep 1 d.p.): $${a.toFixed(2)} - ${b.toFixed(1)} = ${diff.toFixed(2)} \\to$ **${diffSf} s.f.** (${dpDiff.toFixed(1)}). Then multiply: $${prod.toFixed(5)} \\to$ round to **${diffSf} s.f.** $= ${correctAnswer}$.`,
          formula: '\\text{Add/Sub: min d.p.} \\;\\longrightarrow\\; \\text{Mul/Div: min s.f.}',
        });
      } else if (mode === 1) {
        // Density + percentage error analysis
        const m = 40 + (k % 45) * 1.6;
        const v = 12 + (Math.floor(k / 2) % 20) * 0.7;
        const trueRho = m / v;
        const dm = 0.05 + (k % 5) * 0.02;
        const dv = 0.1 + (k % 4) * 0.05;
        const pct = (dm / m + dv / v) * 100;
        const { options, correctAnswer } = buildNumericOptions(
          pct,
          [(dm / m) * 100, (dv / v) * 100, Math.abs(dm / m - dv / v) * 100, pct * 2],
          2,
          '%',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Experimental Uncertainty Propagation',
          difficulty: 'expert',
          stem: `A metallic alloy block has mass $(${fmt(m, 1)} \\pm ${fmt(dm, 2)})\\,\\text{g}$ and displaced volume $(${fmt(v, 1)} \\pm ${fmt(dv, 2)})\\,\\text{cm}^3$ (density $\\approx ${fmt(trueRho, 2)}\\,\\text{g cm}^{-3}$). What is the **maximum percentage uncertainty** in its calculated density?`,
          options,
          correctAnswer,
          explanation: `For quotients $\\rho = m/V$, fractional uncertainties **add**: $\\%\\rho = \\left(\\frac{${fmt(dm, 2)}}{${fmt(m, 1)}} + \\frac{${fmt(dv, 2)}}{${fmt(v, 1)}}\\right)\\times 100\\% = ${fmt(pct, 2)}\\%$.`,
          formula: '\\frac{\\Delta\\rho}{\\rho} = \\frac{\\Delta m}{m} + \\frac{\\Delta V}{V}',
        });
      } else if (mode === 2) {
        // Multi-unit conversion chain (kg/m3, mg/L, g/cm3)
        const val = 0.45 + (k % 53) * 0.17;
        const kgm3 = val * 1000;
        q = makeNumerical(ctx, {
          subtopic: 'Dimensional Unit Conversion',
          difficulty: 'intermediate',
          stem: `An industrial brine sample exhibits a density of $${fmt(val, 2)}\\,\\text{g cm}^{-3}$ at $25^\\circ\\text{C}$ (Batch #${k + 1}). Express this density numerically in $\\text{kg m}^{-3}$.`,
          correctAnswer: `${Math.round(kgm3)}`,
          explanation: `Multiply by $\\frac{10^{-3}\\,\\text{kg}}{(10^{-2}\\,\\text{m})^3} = 10^3$: $${fmt(val, 2)} \\times 1000 = ${Math.round(kgm3)}\\,\\text{kg m}^{-3}$.`,
          formula: '1\\,\\text{g cm}^{-3} = 1000\\,\\text{kg m}^{-3}',
        });
      } else if (mode === 3) {
        // Intensive vs Extensive reasoning pair
        const p1 = pick(props, k);
        const p2 = pick(props, k + 3 + (k % 4));
        const combo =
          p1.kind === 'Intensive' && p2.kind === 'Intensive'
            ? 'Both are intensive'
            : p1.kind === 'Extensive' && p2.kind === 'Extensive'
            ? 'Both are extensive'
            : `${p1.p} is ${p1.kind.toLowerCase()}; ${p2.p} is ${p2.kind.toLowerCase()}`;
        const options = buildOptions(
          combo,
          [
            'Both are intensive',
            'Both are extensive',
            `${p1.p} is extensive; ${p2.p} is intensive`,
            `${p1.p} is intensive; ${p2.p} is extensive`,
          ],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Intensive vs Extensive Properties',
          difficulty: 'advanced',
          stem: `A homogeneous aqueous sample is divided cleanly into two unequal aliquots in ratio $1:3$. Classify **${p1.p}** and **${p2.p}** across the two aliquots (Trial #${k + 1}).`,
          options,
          correctAnswer: combo,
          explanation: `**${p1.p}** is **${p1.kind}** (${p1.why}); **${p2.p}** is **${p2.kind}** (${p2.why}).`,
        });
      } else if (mode === 4) {
        // Accuracy vs Precision percent error
        const trueVal = 1.2 + (k % 20) * 0.15;
        const spread = 0.004 + (k % 3) * 0.003;
        const bias = (k % 2 === 0 ? 0.18 : 0.005) * (k % 4 === 0 ? -1 : 1);
        const r1 = trueVal + bias;
        const r2 = trueVal + bias + spread;
        const r3 = trueVal + bias - spread;
        const pctErr = (Math.abs((r1 + r2 + r3) / 3 - trueVal) / trueVal) * 100;
        const isAccurate = pctErr < 1.5;
        q = makeTrueFalse(ctx, {
          subtopic: 'Accuracy vs Precision Diagnostics',
          difficulty: 'advanced',
          stem: `Triplicate density measurements of a standard (accepted value $${fmt(trueVal, 3)}\\,\\text{g cm}^{-3}$) yield $${fmt(r1, 3)}$, $${fmt(r2, 3)}$, and $${fmt(r3, 3)}\\,\\text{g cm}^{-3}$ (Set #${k + 1}). Statement: *These measurements exhibit high accuracy (mean error $< 1.5\\%$).*`,
          isTrue: isAccurate,
          explanation: `Mean $= ${fmt((r1 + r2 + r3) / 3, 3)}\\,\\text{g cm}^{-3}$; percent error $= ${fmt(pctErr, 2)}\\%$. ${isAccurate ? 'Below 1.5% → high accuracy!' : 'Systematic error exceeds 1.5% → precise (tight spread) but **inaccurate**!' }`,
          formula: '\\%\\text{Error} = \\frac{|\\text{Mean} - \\text{Accepted}|}{\\text{Accepted}} \\times 100\\%',
        });
      } else {
        // Kelvin/Celsius/Fahrenheit cross-conversion
        const cTemp = -35 + (k % 80) * 3.5;
        const fTemp = cTemp * 1.8 + 32;
        const kTemp = cTemp + 273.15;
        const { options, correctAnswer } = buildNumericOptions(
          kTemp,
          [fTemp, cTemp + 273.15 - 32, (fTemp + 32) / 1.8 + 273.15, kTemp + 15],
          2,
          'K',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Temperature Scale Conversions',
          difficulty: 'intermediate',
          stem: `A reactor sensor reports a cryogenic bath temperature of $${fmt(fTemp, 1)}^\\circ\\text{F}$ (Reading #${k + 1}). Convert this reading accurately to the **SI thermodynamic temperature** in Kelvin.`,
          options,
          correctAnswer,
          explanation: `First convert $^\\circ\\text{F}\\to{}^\\circ\\text{C}$: $T_C = \\frac{${fmt(fTemp, 1)} - 32}{1.8} = ${fmt(cTemp, 2)}^\\circ\\text{C}$. Then add $273.15$: $T_K = ${fmt(kTemp, 2)}\\,\\text{K}$.`,
          formula: 'T(\\text{K}) = \\frac{T(^\\circ\\text{F}) - 32}{1.8} + 273.15',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 2: Atomic Structure (250) ====================
  {
    const ctx = makeCtx('chm101-t02', 'Atomic Structure');
    const RH = 1.097e7; // m^-1
    const h = 6.626e-34;
    const cSpeed = 3.0e8;
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Two-isotope exact abundance solver
        const el = pick(ELEMENTS, k);
        const m1 = Math.floor(el.ar) - 1 + 0.002 * (k % 5);
        const m2 = Math.floor(el.ar) + 1 + 0.004 * (k % 4);
        const f1 = 0.12 + ((k * 7) % 73) * 0.01;
        const avg = f1 * m1 + (1 - f1) * m2;
        const pct1 = f1 * 100;
        const { options, correctAnswer } = buildNumericOptions(
          pct1,
          [100 - pct1, 50, pct1 * 0.65, Math.min(99, pct1 + 12)],
          1,
          '%',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Isotopic Abundance Analysis',
          difficulty: 'advanced',
          stem: `A fictionalized mass-spectrometer sample of element **${el.sym}** ($Z=${el.z}$) contains two isotopes of masses $${fmt(m1, 3)}\\,\\text{u}$ and $${fmt(m2, 3)}\\,\\text{u}$, yielding average atomic mass $${fmt(avg, 4)}\\,\\text{u}$ (Run #${k + 1}). Calculate the percentage abundance of the **lighter** isotope.`,
          options,
          correctAnswer,
          explanation: `Set lighter fraction $= x$: $${fmt(m1, 3)}x + ${fmt(m2, 3)}(1-x) = ${fmt(avg, 4)} \\implies x = ${fmt(f1, 3)} = ${fmt(pct1, 1)}\\%$.`,
          formula: 'A_r = x m_1 + (1-x) m_2',
        });
      } else if (mode === 1) {
        // Hydrogen Rydberg spectral wavelength
        const n1 = 1 + (k % 4);
        const n2 = n1 + 1 + (Math.floor(k / 4) % 4);
        const invLam = RH * (1 / (n1 * n1) - 1 / (n2 * n2));
        const lamNm = (1 / invLam) * 1e9;
        const series = n1 === 1 ? 'Lyman (UV)' : n1 === 2 ? 'Balmer (Visible)' : n1 === 3 ? 'Paschen (IR)' : 'Brackett (IR)';
        const { options, correctAnswer } = buildNumericOptions(
          lamNm,
          [lamNm * 1.45, lamNm * 0.68, lamNm * (n2 / n1), (1 / (RH * (1 / n1 - 1 / n2))) * 1e9],
          1,
          'nm',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Bohr Model & Rydberg Transitions',
          difficulty: 'expert',
          stem: `An excited hydrogen electron relaxes from $n_2 = ${n2}$ to $n_1 = ${n1}$ (**${series}** series; check variant #${k + 1}). Using $R_H = 1.097 \\times 10^7\\,\\text{m}^{-1}$, calculate the wavelength $\\lambda$ of the emitted photon.`,
          options,
          correctAnswer,
          explanation: `$\\frac{1}{\\lambda} = 1.097\\times 10^7\\left(\\frac{1}{${n1}^2} - \\frac{1}{${n2}^2}\\right) = ${(invLam / 1e6).toFixed(3)}\\times 10^6\\,\\text{m}^{-1} \\implies \\lambda = ${fmt(lamNm, 1)}\\,\\text{nm}$.`,
          formula: '\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)',
        });
      } else if (mode === 2) {
        // Quantum number legality diagnostic
        const n = 1 + (k % 5);
        const makeInvalid = k % 2 === 1;
        let l = k % n;
        let ml = l === 0 ? 0 : ((k % (2 * l + 1)) - l);
        let ms = k % 3 === 0 ? '+1/2' : '-1/2';
        let reason = `Valid set: $n=${n}\\ge 1$, $0\\le ${l}\\le ${n - 1}$, $|${ml}|\\le ${l}$, and $m_s = ${ms}$.`;
        if (makeInvalid) {
          const errType = k % 3;
          if (errType === 0) {
            l = n;
            reason = `Illegal because $l$ must satisfy $l \\le n - 1$, yet $l = n = ${n}$.`;
          } else if (errType === 1) {
            ml = l + 1;
            reason = `Illegal because $|m_l|$ cannot exceed $l$, yet $m_l = ${ml} > l = ${l}$.`;
          } else {
            ms = '0';
            reason = `Illegal because electron spin quantum number $m_s$ can ONLY be $+\\frac{1}{2}$ or $-\\frac{1}{2}$.`;
          }
        }
        q = makeTrueFalse(ctx, {
          subtopic: 'Quantum Number Selection Rules',
          difficulty: 'advanced',
          stem: `Evaluate whether the quantum-number tuple $(n, l, m_l, m_s) = (${n},\\; ${l},\\; ${ml},\\; ${ms})$ represents a **permissible** electron state in a multi-electron atom (Check #${k + 1}).`,
          isTrue: !makeInvalid,
          explanation: reason,
          formula: 'n\\ge 1,\\; 0\\le l\\le n-1,\\; -l\\le m_l\\le +l,\\; m_s = \\pm\\tfrac{1}{2}',
        });
      } else if (mode === 3) {
        // de Broglie wavelength or photon energy
        const lamNm = 180 + (k % 65) * 9;
        const eV = ((h * cSpeed) / (lamNm * 1e-9)) / 1.602e-19;
        const { options, correctAnswer } = buildNumericOptions(
          eV,
          [eV * 2, eV / 2, eV * 1.28, eV * 0.74],
          2,
          'eV',
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Photoelectric & Photon Energy',
          difficulty: 'advanced',
          stem: `Monochromatic radiation of wavelength $${lamNm}\\,\\text{nm}$ strikes a clean metal surface (Experiment #${k + 1}). Calculate the energy of **one photon** in electron-volts ($1\\,\\text{eV} = 1.602\\times 10^{-19}\\,\\text{J}$).`,
          options,
          correctAnswer,
          explanation: `$E = \\frac{hc}{\\lambda} = \\frac{(6.626\\times 10^{-34})(3.0\\times 10^8)}{${lamNm}\\times 10^{-9}} = ${((h * cSpeed) / (lamNm * 1e-9)).toExponential(2)}\\,\\text{J} = ${fmt(eV, 2)}\\,\\text{eV}$.`,
          formula: 'E = \\frac{hc}{\\lambda}',
        });
      } else {
        // Subatomic particles in charged isotope ion
        const el = pick(ELEMENTS, k);
        const charge = ((k % 4) - 1) || 2; // -1, +1, +2, +3
        const nExtra = (k % 4);
        const massNum = Math.round(el.ar) + nExtra;
        const electrons = el.z - charge;
        const neutrons = massNum - el.z;
        const sumNE = neutrons + electrons;
        q = makeNumerical(ctx, {
          subtopic: 'Subatomic Particle Accounting',
          difficulty: 'intermediate',
          stem: `Determine the **sum of neutrons plus electrons** ($n^0 + e^-$) in the ionic isotope $^{${massNum}}\\ce{${el.sym}}^{${charge > 0 ? (charge === 1 ? '+' : `${charge}+`) : '-'}}$ (Atomic number $Z=${el.z}$, Index #${k + 1}).`,
          correctAnswer: `${sumNE}`,
          explanation: `Neutrons $= ${massNum} - ${el.z} = ${neutrons}$; Electrons $= ${el.z} - (${charge}) = ${electrons}$; Total $= ${neutrons} + ${electrons} = ${sumNE}$.`,
          formula: 'n^0 = A - Z,\\; e^- = Z - \\text{charge}',
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 3: Electronic Configuration (250) ====================
  {
    const ctx = makeCtx('chm101-t03', 'Electronic Configuration');
    const cations = [
      { ion: '\\ce{Fe^{2+}}', z: 26, cfg: '[\\ce{Ar}]3d^6', unp: 4, trap: '[\\ce{Ar}]3d^4 4s^2' },
      { ion: '\\ce{Fe^{3+}}', z: 26, cfg: '[\\ce{Ar}]3d^5', unp: 5, trap: '[\\ce{Ar}]3d^3 4s^2' },
      { ion: '\\ce{Cu^+}', z: 29, cfg: '[\\ce{Ar}]3d^{10}', unp: 0, trap: '[\\ce{Ar}]3d^9 4s^1' },
      { ion: '\\ce{Cu^{2+}}', z: 29, cfg: '[\\ce{Ar}]3d^9', unp: 1, trap: '[\\ce{Ar}]3d^7 4s^2' },
      { ion: '\\ce{Cr^{3+}}', z: 24, cfg: '[\\ce{Ar}]3d^3', unp: 3, trap: '[\\ce{Ar}]3d^2 4s^1' },
      { ion: '\\ce{Mn^{2+}}', z: 25, cfg: '[\\ce{Ar}]3d^5', unp: 5, trap: '[\\ce{Ar}]3d^3 4s^2' },
      { ion: '\\ce{Co^{2+}}', z: 27, cfg: '[\\ce{Ar}]3d^7', unp: 3, trap: '[\\ce{Ar}]3d^5 4s^2' },
      { ion: '\\ce{Ni^{2+}}', z: 28, cfg: '[\\ce{Ar}]3d^8', unp: 2, trap: '[\\ce{Ar}]3d^6 4s^2' },
      { ion: '\\ce{V^{3+}}', z: 23, cfg: '[\\ce{Ar}]3d^2', unp: 2, trap: '[\\ce{Ar}]3d^0 4s^2' },
      { ion: '\\ce{Zn^{2+}}', z: 30, cfg: '[\\ce{Ar}]3d^{10}', unp: 0, trap: '[\\ce{Ar}]3d^8 4s^2' },
      { ion: '\\ce{Ti^{2+}}', z: 22, cfg: '[\\ce{Ar}]3d^2', unp: 2, trap: '[\\ce{Ar}]4s^2' },
      { ion: '\\ce{Ti^{4+}}', z: 22, cfg: '[\\ce{Ar}]', unp: 0, trap: '[\\ce{Ar}]3d^2' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        const ion = pick(cations, k);
        const options = buildOptions(
          `$${ion.cfg}$`,
          [`$${ion.trap}$`, '$[\\ce{Ar}]3d^5$', '$[\\ce{Ar}]3d^8$', '$[\\ce{Ar}]3d^4$'],
          ctx.rng,
          (i) => `$[\\ce{Ar}]3d^{${i}}$`
        );
        q = makeMcq(ctx, {
          subtopic: 'Transition Metal Cation Ionization',
          difficulty: 'expert',
          stem: `Select the **correct** ground-state noble-gas-core configuration for the transition-metal ion ${ion.ion} ($Z = ${ion.z}$, Problem #${k + 1}).`,
          options,
          correctAnswer: `$${ion.cfg}$`,
          explanation: `For $d$-block cations, electrons are removed from the **highest principal shell ($4s$) FIRST**, before $3d$. Thus ${ion.ion} has $${ion.cfg}$ (**NOT** $${ion.trap}$!).`,
        });
      } else if (mode === 1) {
        // Spin-only magnetic moment mu = sqrt(n(n+2)) BM
        const ion = pick(cations, k + 2);
        const mu = Math.sqrt(ion.unp * (ion.unp + 2));
        const { options, correctAnswer } = buildNumericOptions(
          mu,
          [ion.unp, Math.sqrt((ion.unp + 1) * (ion.unp + 3)), Math.sqrt(Math.max(0, ion.unp - 1) * (ion.unp + 1)), mu * 1.4],
          2,
          'BM',
          ctx.rng,
          false
        );
        q = makeMcq(ctx, {
          subtopic: 'Spin-Only Magnetic Moment',
          difficulty: 'expert',
          stem: `Calculate the **spin-only magnetic moment** $\\mu = \\sqrt{n(n+2)}\\,\\text{BM}$ of ${ion.ion} in its high-spin ground state (Item #${k + 1}).`,
          options: ion.unp === 0 ? ['0.00 BM', '1.73 BM', '2.83 BM', '3.87 BM'] : options,
          correctAnswer: ion.unp === 0 ? '0.00 BM' : correctAnswer,
          explanation: `${ion.ion} has configuration $${ion.cfg}$ with **$n = ${ion.unp}$** unpaired electrons. Thus $\\mu = \\sqrt{${ion.unp}(${ion.unp}+2)} = ${fmt(mu, 2)}\\,\\text{BM}$ (${ion.unp === 0 ? 'diamagnetic!' : 'paramagnetic!'}).`,
          formula: '\\mu = \\sqrt{n(n+2)}\\,\\text{BM}',
        });
      } else if (mode === 2) {
        // Shell capacity 2n^2 or orbital node counting
        const n = 2 + (k % 5);
        const l = k % n;
        const radialNodes = n - l - 1;
        const angularNodes = l;
        const subName = ['s', 'p', 'd', 'f', 'g'][l] || 'h';
        const askRadial = k % 2 === 0;
        const ans = askRadial ? radialNodes : n - 1;
        q = makeNumerical(ctx, {
          subtopic: 'Radial & Angular Orbital Nodes',
          difficulty: 'expert',
          stem: `How many **${askRadial ? 'radial nodes ($n - l - 1$)' : 'total nodes ($n - 1$)'}** exist in a $${n}${subName}$ atomic orbital (Question #${k + 1})?`,
          correctAnswer: `${ans}`,
          explanation: `For $${n}${subName}$, $n = ${n}$ and $l = ${l}$. Angular nodes $= l = ${angularNodes}$; radial nodes $= n - l - 1 = ${radialNodes}$; total nodes $= n - 1 = ${n - 1}$.`,
          formula: '\\text{Radial} = n - l - 1,\\; \\text{Angular} = l,\\; \\text{Total} = n - 1',
        });
      } else if (mode === 3) {
        // Paramagnetic vs diamagnetic ground-state element
        const el = pick(ELEMENTS, k);
        const isPara = el.unpaired > 0;
        q = makeTrueFalse(ctx, {
          subtopic: 'Hund’s Rule & Magnetism',
          difficulty: 'advanced',
          stem: `In the gas phase, a neutral **${el.name}** atom (${el.sym}, $Z = ${el.z}$) is **paramagnetic** due to unpaired electrons in its ground state (Item #${k + 1}).`,
          isTrue: isPara,
          explanation: `Ground-state configuration is $${el.config}$, containing **${el.unpaired}** unpaired electron(s) → ${isPara ? '**paramagnetic**' : '**diamagnetic** (all spins paired!)'}.`,
        });
      } else {
        // Identify block & group from configuration
        const el = pick(ELEMENTS, k + 1);
        const options = buildOptions(
          `Period ${el.period}, Group ${el.group}, ${el.block}-block`,
          [
            `Period ${el.period + 1}, Group ${el.group}, ${el.block}-block`,
            `Period ${el.period}, Group ${el.group === 1 ? 2 : el.group - 1}, ${el.block}-block`,
            `Period ${el.period}, Group ${el.group}, ${el.block === 'd' ? 'p' : 'd'}-block`,
          ],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Periodic Position from Configuration',
          difficulty: 'intermediate',
          stem: `An unknown neutral atom exhibits the valence/core configuration $${el.config}$ (Profile #${k + 1}). Identify its exact Period, IUPAC Group, and Block.`,
          options,
          correctAnswer: `Period ${el.period}, Group ${el.group}, ${el.block}-block`,
          explanation: `Highest principal shell $n = ${el.period}$ determines **Period ${el.period}**; last subshell filled is **${el.block}-block** corresponding to **${el.sym} (Group ${el.group})**.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 4: Periodic Table and Periodicity (250) ====================
  {
    const ctx = makeCtx('chm101-t04', 'Periodic Table and Periodicity');
    const isoelec = [
      { pair: '\\ce{N^{3-}} \\text{ vs } \\ce{F^-}', larger: '\\ce{N^{3-}}', smaller: '\\ce{F^-}', reason: 'Both have $10e^-$, but N has $Z=7$ vs F ($Z=9$); stronger pull shrinks \\ce{F^-}.' },
      { pair: '\\ce{O^{2-}} \\text{ vs } \\ce{Mg^{2+}}', larger: '\\ce{O^{2-}}', smaller: '\\ce{Mg^{2+}}', reason: 'Both have $10e^-$; Mg ($Z=12$) pulls electrons far tighter than O ($Z=8$).' },
      { pair: '\\ce{Na^+} \\text{ vs } \\ce{Al^{3+}}', larger: '\\ce{Na^+}', smaller: '\\ce{Al^{3+}}', reason: 'Isoelectronic $10e^-$ ions shrink as $Z$ climbs ($11 \\to 13$).' },
      { pair: '\\ce{S^{2-}} \\text{ vs } \\ce{Ca^{2+}}', larger: '\\ce{S^{2-}}', smaller: '\\ce{Ca^{2+}}', reason: 'Both have $18e^-$; Ca ($Z=20$) has higher $Z_{\\text{eff}}$ than S ($Z=16$).' },
      { pair: '\\ce{P^{3-}} \\text{ vs } \\ce{Cl^-}', larger: '\\ce{P^{3-}}', smaller: '\\ce{Cl^-}', reason: 'Isoelectronic $18e^-$: $Z=15 < 17$ leaves $\\ce{P^{3-}}$ much larger.' },
      { pair: '\\ce{Cl^-} \\text{ vs } \\ce{K^+}', larger: '\\ce{Cl^-}', smaller: '\\ce{K^+}', reason: 'Both hold $18e^-$; higher nuclear charge of K ($Z=19$) contracts radius.' },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        // Successive IE jump group identification
        const grp = 1 + (k % 4);
        const base = 420 + (k % 15) * 35;
        const ies: number[] = [];
        for (let i = 0; i < 5; i++) {
          if (i < grp) ies.push(Math.round(base * (1 + i * 1.15)));
          else ies.push(Math.round(base * 11 + (i - grp) * 2800));
        }
        const oxide = grp === 1 ? '\\ce{X2O}' : grp === 2 ? '\\ce{XO}' : grp === 3 ? '\\ce{X2O3}' : '\\ce{XO2}';
        const options = buildOptions(`$${oxide}$`, ['$\\ce{X2O}$', '$\\ce{XO}$', '$\\ce{X2O3}$', '$\\ce{XO2}$', '$\\ce{X2O5}$'], ctx.rng);
        q = makeMcq(ctx, {
          subtopic: 'Successive Ionization Energy Jumps',
          difficulty: 'expert',
          stem: `A main-group element $X$ displays successive ionization energies (kJ mol$^{-1}$): $${ies.join(',\\; ')}, \\dots$ (Dataset #${k + 1}). Predict the formula of its **normal oxide**.`,
          options,
          correctAnswer: `$${oxide}$`,
          explanation: `The dramatic jump occurs between $\\text{IE}_{${grp}}$ ($${ies[grp - 1]}$) and $\\text{IE}_{${grp + 1}}$ ($${ies[grp]}$), proving **$X$ has ${grp} valence electron(s)** → oxidation state $+${grp}$ → oxide $${oxide}$.`,
        });
      } else if (mode === 1) {
        // Electronegativity bond polarity ΔEN classification
        const e1 = pick(ELEMENTS, k);
        const e2 = pick(ELEMENTS, k + 5 + (k % 7));
        const dEN = Math.abs(e1.en - e2.en);
        const bondType = dEN >= 1.7 ? 'Predominantly ionic' : dEN >= 0.4 ? 'Polar covalent' : 'Non-polar covalent';
        const options = buildOptions(bondType, ['Predominantly ionic', 'Polar covalent', 'Non-polar covalent', 'Pure metallic'], ctx.rng);
        q = makeMcq(ctx, {
          subtopic: 'Pauling Electronegativity & Bond Character',
          difficulty: 'advanced',
          stem: `Given Pauling electronegativities $\\chi(\\text{${e1.sym}}) = ${e1.en}$ and $\\chi(\\text{${e2.sym}}) = ${e2.en}$ (Pair #${k + 1}), classify the expected bonding character of a **${e1.sym}–${e2.sym}** bond.`,
          options,
          correctAnswer: bondType,
          explanation: `$\\Delta\\chi = |${e1.en} - ${e2.en}| = ${fmt(dEN, 2)}$. Using Pauling thresholds ($<0.4$ non-polar, $0.4–1.69$ polar covalent, $\\ge 1.7$ ionic): **${bondType}**.`,
          formula: '\\Delta\\chi = |\\chi_A - \\chi_B|',
        });
      } else if (mode === 2) {
        // IE1 comparison (real data including Be/B, N/O, Mg/Al, P/S anomalies!)
        const e1 = pick(ELEMENTS, k);
        const e2 = pick(ELEMENTS, k + 1);
        const higher = e1.ie1 >= e2.ie1 ? e1 : e2;
        const lower = e1.ie1 >= e2.ie1 ? e2 : e1;
        const options = buildOptions(
          `${higher.sym} (${higher.ie1} vs ${lower.ie1} kJ/mol)`,
          [
            `${lower.sym} (${lower.ie1} vs ${higher.ie1} kJ/mol)`,
            `${higher.sym} and ${lower.sym} are strictly equal`,
            `${lower.sym} because it has fewer inner shells`,
          ],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'First Ionization Energy Anomalies',
          difficulty: 'advanced',
          stem: `Compare the **first ionization energies ($\\text{IE}_1$)** of **${e1.name} (${e1.sym}, Period ${e1.period})** and **${e2.name} (${e2.sym}, Period ${e2.period})** (Pair #${k + 1}). Which atom requires more energy to remove one electron?`,
          options,
          correctAnswer: `${higher.sym} (${higher.ie1} vs ${lower.ie1} kJ/mol)`,
          explanation: `Experimental $\\text{IE}_1$: **${higher.sym} = ${higher.ie1} kJ/mol** $>$ **${lower.sym} = ${lower.ie1} kJ/mol** (account for nuclear charge $Z_{\\text{eff}}$, shielding, and half-/full-subshell stability!).`,
        });
      } else if (mode === 3) {
        // Isoelectronic radius ranking
        const item = pick(isoelec, k);
        const askLarger = k % 2 === 0;
        const ans = askLarger ? item.larger : item.smaller;
        const options = buildOptions(
          `$${ans}$`,
          [`$${askLarger ? item.smaller : item.larger}$`, 'Both have identical radius', 'Cannot be determined without temperature'],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Isoelectronic Ionic Radii',
          difficulty: 'advanced',
          stem: `Consider the isoelectronic pair $${item.pair}$ (Comparison #${k + 1}). Which species has the **${askLarger ? 'larger' : 'smaller'}** ionic radius?`,
          options,
          correctAnswer: `$${ans}$`,
          explanation: item.reason,
        });
      } else {
        // Periodicity Z_eff trend true/false
        const e1 = pick(ELEMENTS, k);
        const e2 = pick(ELEMENTS, k + 2);
        const claimHigherEN = k % 2 === 0;
        const truth = claimHigherEN ? e1.en > e2.en : e1.ie1 < e2.ie1;
        q = makeTrueFalse(ctx, {
          subtopic: 'Quantitative Periodic Comparison',
          difficulty: 'intermediate',
          stem: `Comparison #${k + 1}: Neutral **${e1.name} (${e1.sym})** has a **${claimHigherEN ? 'higher Pauling electronegativity' : 'lower first ionization energy'}** than neutral **${e2.name} (${e2.sym})**.`,
          isTrue: truth,
          explanation: claimHigherEN
            ? `$\\chi(\\text{${e1.sym}}) = ${e1.en}$ vs $\\chi(\\text{${e2.sym}}) = ${e2.en}$ → ${truth ? 'TRUE' : 'FALSE'}.`
            : `$\\text{IE}_1(\\text{${e1.sym}}) = ${e1.ie1}$ vs $\\text{IE}_1(\\text{${e2.sym}}) = ${e2.ie1}$ kJ/mol → ${truth ? 'TRUE' : 'FALSE'}.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  // ==================== TOPIC 5: Chemical Bonding (250) ====================
  {
    const ctx = makeCtx('chm101-t05', 'Chemical Bonding');
    const moData = [
      { sp: '\\ce{H2}', nb: 2, na: 0, para: false },
      { sp: '\\ce{H2^+}', nb: 1, na: 0, para: true },
      { sp: '\\ce{He2^+}', nb: 2, na: 1, para: true },
      { sp: '\\ce{Li2}', nb: 2, na: 0, para: false },
      { sp: '\\ce{B2}', nb: 4, na: 2, para: true },
      { sp: '\\ce{C2}', nb: 6, na: 2, para: false },
      { sp: '\\ce{N2}', nb: 8, na: 2, para: false },
      { sp: '\\ce{N2^+}', nb: 7, na: 2, para: true },
      { sp: '\\ce{O2}', nb: 8, na: 4, para: true },
      { sp: '\\ce{O2^+}', nb: 8, na: 3, para: true },
      { sp: '\\ce{O2^-}', nb: 8, na: 5, para: true },
      { sp: '\\ce{O2^{2-}}', nb: 8, na: 6, para: false },
      { sp: '\\ce{F2}', nb: 8, na: 6, para: false },
      { sp: '\\ce{NO}', nb: 8, na: 3, para: true },
      { sp: '\\ce{CO}', nb: 8, na: 2, para: false },
    ];
    let k = 0;
    let count = 0;
    while (count < 250) {
      const mode = k % 5;
      let q: Question;
      if (mode === 0) {
        const s = pick(VSEPR_SPECIES, k);
        const options = buildOptions(
          s.shape,
          ['Linear', 'Trigonal planar', 'Bent (V-shaped)', 'Tetrahedral', 'Trigonal pyramidal', 'See-saw', 'T-shaped', 'Square planar', 'Octahedral', 'Square pyramidal'].filter((x) => x !== s.shape),
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'VSEPR Molecular Geometry',
          difficulty: 'advanced',
          stem: `Apply VSEPR theory to predict the **molecular shape** (NOT just electron-domain geometry) of $${s.formula}$ (${s.domains} electron domains, ${s.lp} lone pair(s), Case #${k + 1}).`,
          options,
          correctAnswer: s.shape,
          explanation: `$${s.formula}$ has **${s.domains} electron domains** ($${s.hybrid}$ hybridisation) and **${s.lp} lone pair(s)** → molecular shape is **${s.shape}** (bond angle $\\approx ${s.angle}$).`,
        });
      } else if (mode === 1) {
        const s = pick(VSEPR_SPECIES, k + 3);
        const options = buildOptions(
          `$${s.hybrid}$`,
          ['$sp$', '$sp^2$', '$sp^3$', '$sp^3d$', '$sp^3d^2$'],
          ctx.rng
        );
        q = makeMcq(ctx, {
          subtopic: 'Central Atom Hybridisation',
          difficulty: 'advanced',
          stem: `Identify the **hybridisation state** of the central atom in $${s.formula}$ (shape: ${s.shape}, Query #${k + 1}).`,
          options,
          correctAnswer: `$${s.hybrid}$`,
          explanation: `Steric number $= \\text{bonding groups} + \\text{lone pairs} = ${s.domains}$ → **$${s.hybrid}$** hybridisation.`,
          formula: '\\text{Steric Number} = \\sigma\\text{-bonds} + \\text{lone pairs}',
        });
      } else if (mode === 2) {
        const m = pick(moData, k);
        const bo = (m.nb - m.na) / 2;
        const { options, correctAnswer } = buildNumericOptions(
          bo,
          [bo + 0.5, Math.max(0, bo - 0.5), bo + 1, Math.max(0.5, bo - 1)],
          1,
          '',
          ctx.rng,
          false
        );
        q = makeMcq(ctx, {
          subtopic: 'Molecular Orbital Bond Order',
          difficulty: 'expert',
          stem: `Using MO theory, compute the **bond order** of $${m.sp}$ given $N_b = ${m.nb}$ bonding electrons and $N_a = ${m.na}$ antibonding electrons (MO Item #${k + 1}).`,
          options,
          correctAnswer,
          explanation: `$\\text{BO} = \\frac{1}{2}(N_b - N_a) = \\frac{1}{2}(${m.nb} - ${m.na}) = ${fmt(bo, 1)}$. Moreover, $${m.sp}$ is **${m.para ? 'paramagnetic' : 'diamagnetic'}**.`,
          formula: '\\text{BO} = \\frac{N_b - N_a}{2}',
        });
      } else if (mode === 3) {
        const s = pick(VSEPR_SPECIES, k + 7);
        q = makeTrueFalse(ctx, {
          subtopic: 'Molecular Dipole Polarity',
          difficulty: 'advanced',
          stem: `Polarity Diagnostic #${k + 1}: Despite containing polar covalent bonds, $${s.formula}$ is a **non-polar** molecule overall due to symmetric cancellation of bond dipoles.`,
          isTrue: !s.polar,
          explanation: `$${s.formula}$ (${s.shape}, ${s.lp} lone pair(s)) is **${s.polar ? 'POLAR' : 'NON-POLAR'}** → statement is **${!s.polar ? 'TRUE' : 'FALSE'}**.`,
        });
      } else {
        // Sigma / Pi bond counting in alkynes/alkenes/aromatics
        const c = 3 + (k % 6);
        const dbl = k % 3;
        const tpl = Math.floor(k / 3) % 2;
        const hCount = Math.max(2, 2 * c + 2 - 2 * dbl - 4 * tpl);
        const sigma = (c - 1) + hCount;
        const pi = dbl + 2 * tpl;
        const askPi = k % 2 === 0;
        q = makeNumerical(ctx, {
          subtopic: 'Sigma and Pi Bond Counting',
          difficulty: 'intermediate',
          stem: `An acyclic hydrocarbon $\\ce{C_{${c}}H_{${hCount}}}$ contains **${dbl} double bond(s)** and **${tpl} triple bond(s)** (Structure #${k + 1}). How many **${askPi ? '$\\pi$ (pi) bonds' : '$\\sigma$ (sigma) bonds'}** are present in one molecule?`,
          correctAnswer: `${askPi ? pi : sigma}`,
          explanation: `Every single/double/triple bond contributes $1\\,\\sigma$; double bonds add $1\\,\\pi$, triple bonds add $2\\,\\pi$. Thus $\\sigma = (${c}-1) + ${hCount} = ${sigma}$ and $\\pi = ${dbl} + 2(${tpl}) = ${pi}$.`,
        });
      }
      if (addUnique(ctx, out, q)) count++;
      k++;
    }
  }

  return out;
}
