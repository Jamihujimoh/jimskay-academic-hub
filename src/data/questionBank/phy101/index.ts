import type { Question } from '../../../types/academic';
import {
  addUniqueQ,
  buildCourseBank,
  buildNumericOptions,
  buildOptions,
  fmt,
  fmtSci,
  makeCourseMcq,
  makeCourseNum,
  makeCourseTF,
  pick,
  type CourseCtx,
  type TopicSpec,
} from '../shared';

const TOPICS: TopicSpec[] = [
  { id: 'phy101-t01', title: 'Introduction to Physics' },
  { id: 'phy101-t02', title: 'Physical Quantities and Units' },
  { id: 'phy101-t03', title: 'Dimensions and Dimensional Analysis' },
  { id: 'phy101-t04', title: 'Scalars and Vectors' },
  { id: 'phy101-t05', title: 'Vector Addition and Resolution' },
  { id: 'phy101-t06', title: 'Motion in One Dimension' },
  { id: 'phy101-t07', title: 'Motion in Two Dimensions' },
  { id: 'phy101-t08', title: 'Projectile Motion' },
  { id: 'phy101-t09', title: 'Newton’s Laws of Motion' },
  { id: 'phy101-t10', title: 'Forces and Equilibrium' },
  { id: 'phy101-t11', title: 'Friction' },
  { id: 'phy101-t12', title: 'Circular Motion' },
  { id: 'phy101-t13', title: 'Work, Energy and Power' },
  { id: 'phy101-t14', title: 'Conservation of Energy' },
  { id: 'phy101-t15', title: 'Linear Momentum' },
  { id: 'phy101-t16', title: 'Collisions' },
  { id: 'phy101-t17', title: 'Centre of Mass' },
  { id: 'phy101-t18', title: 'Rotational Motion' },
  { id: 'phy101-t19', title: 'Moment of Inertia' },
  { id: 'phy101-t20', title: 'Simple Harmonic Motion' },
  { id: 'phy101-t21', title: 'Gravitation' },
  { id: 'phy101-t22', title: 'Elasticity' },
];

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  const out: Question[] = [];
  const g = 9.81;
  const G = 6.674e-11;
  let k = 0;

  while (out.length < target && k < target * 10) {
    const m = k % 5;
    let q: Question;

    switch (tIdx) {
      case 0: { // Introduction to Physics (uncertainty, sig figs, scientific method)
        const a = 12.4 + (k % 25) * 0.43;
        const da = 0.05 + (k % 6) * 0.02;
        const b = 4.2 + (Math.floor(k / 2) % 18) * 0.31;
        const db = 0.04 + (k % 5) * 0.015;
        if (m === 0) {
          const pct = (da / a + 2 * (db / b)) * 100;
          const { options, correctAnswer } = buildNumericOptions(pct, [(da / a + db / b) * 100, pct * 2, (2 * da / a + db / b) * 100, pct * 0.5], 2, '%', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Power-Law Error Propagation', difficulty: 'expert', stem: `In an experiment measuring $Q = A B^2$, $A = (${fmt(a, 2)} \\pm ${fmt(da, 2)})$ and $B = (${fmt(b, 2)} \\pm ${fmt(db, 3)})$. Calculate the **maximum percentage uncertainty** in $Q$.`, options, correctAnswer, explanation: `$\\frac{\\Delta Q}{Q} = \\frac{\\Delta A}{A} + 2\\frac{\\Delta B}{B} = ${fmt(pct, 2)}\\%$.`, formula: '\\%Q = \\%A + 2\\%B' });
        } else if (m === 1) {
          const meas = 9.65 + (k % 18) * 0.025;
          const err = (Math.abs(meas - g) / g) * 100;
          q = makeCourseNum(ctx, { subtopic: 'Percentage Discrepancy', difficulty: 'intermediate', stem: `A pendulum lab yields $g_{\\text{exp}} = ${fmt(meas, 3)}\\,\\text{m s}^{-2}$ against accepted $g = 9.81\\,\\text{m s}^{-2}$. Compute the **percentage error** (2 d.p., number only).`, correctAnswer: fmt(err, 2), explanation: `$\\frac{|${fmt(meas, 3)} - 9.81|}{9.81}\\times 100\\% = ${fmt(err, 2)}\\%$.` });
        } else if (m === 2) {
          const dAbs = da + db;
          const { options, correctAnswer } = buildNumericOptions(dAbs, [Math.abs(da - db), dAbs * 2, Math.hypot(da, db) * 0.5, dAbs + 0.2], 3, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Absolute Uncertainty in Sum/Difference', difficulty: 'intermediate', stem: `Two lengths are $L_1 = (${fmt(a, 2)} \\pm ${fmt(da, 3)})\\,\\text{m}$ and $L_2 = (${fmt(b, 2)} \\pm ${fmt(db, 3)})\\,\\text{m}$. What is the **worst-case absolute uncertainty** in $L_1 - L_2$?`, options, correctAnswer, explanation: `Absolute uncertainties **always add** for both sums and differences: $\\Delta L = ${fmt(da, 3)} + ${fmt(db, 3)} = ${fmt(dAbs, 3)}\\,\\text{m}$.` });
        } else if (m === 3) {
          const facts = [
            { s: 'A measurement can be highly precise (tightly clustered) while simultaneously inaccurate (biased).', t: true, w: 'Systematic zero-offset error destroys accuracy without increasing random spread.' },
            { s: 'Random errors are eliminated completely by recalibrating the zero reading once.', t: false, w: 'Random errors are reduced by averaging many repeated trials, not zero calibration.' },
            { s: 'Dimensional consistency guarantees a derived physics equation has the right numerical prefactor.', t: false, w: 'Dimensionless constants such as $1/2$ or $2\\pi$ are invisible to dimensional analysis.' },
            { s: 'Reading a ruler at an oblique angle introduces parallax error.', t: true, w: 'Line of sight must remain strictly perpendicular to the graduated scale.' },
          ];
          const f = pick(facts, k);
          q = makeCourseTF(ctx, { subtopic: 'Measurement Errors & Precision', difficulty: 'intermediate', stem: `True or False (Lab Check #${k + 1}): ${f.s}`, isTrue: f.t, explanation: f.w });
        } else {
          const val = 0.005 * (k + 1);
          const ans = 2;
          q = makeCourseMcq(ctx, { subtopic: 'Vernier & Micrometer Least Count', difficulty: 'advanced', stem: `A micrometer screw gauge has a pitch of $0.5\\,\\text{mm}$ and $50$ circular divisions (Reading #${k + 1}: ${fmt(val, 2)} mm). What is its **least count** (in $\\text{mm}$)?`, options: buildOptions('0.01 mm', ['0.10 mm', '0.001 mm', '0.05 mm'], ctx.rng), correctAnswer: '0.01 mm', explanation: `$\\text{LC} = 0.5/50 = 0.01\\,\\text{mm}$ (Vernier caliper is typically $0.1\\,\\text{mm}$ or $0.02\\,\\text{mm}$; ref index ${ans}).` });
        }
        break;
      }
      case 1: { // Physical Quantities and Units
        const siMap = [
          { q: 'Force (newton, N)', si: '$\\text{kg m s}^{-2}$' },
          { q: 'Work / Energy (joule, J)', si: '$\\text{kg m}^2\\text{s}^{-2}$' },
          { q: 'Power (watt, W)', si: '$\\text{kg m}^2\\text{s}^{-3}$' },
          { q: 'Pressure (pascal, Pa)', si: '$\\text{kg m}^{-1}\\text{s}^{-2}$' },
          { q: 'Dynamic viscosity (Pa·s)', si: '$\\text{kg m}^{-1}\\text{s}^{-1}$' },
          { q: 'Momentum (N·s)', si: '$\\text{kg m s}^{-1}$' },
          { q: 'Torque (N·m)', si: '$\\text{kg m}^2\\text{s}^{-2}$' },
          { q: 'Frequency (hertz, Hz)', si: '$\\text{s}^{-1}$' },
        ];
        if (m === 0) {
          const item = pick(siMap, k);
          q = makeCourseMcq(ctx, { subtopic: 'SI Base Unit Decomposition', difficulty: 'intermediate', stem: `Express **${item.q}** purely in fundamental SI base units (Set #${Math.floor(k / siMap.length) + 1}).`, options: buildOptions(item.si, siMap.map((x) => x.si), ctx.rng), correctAnswer: item.si, explanation: `By definition, ${item.q} equals ${item.si}.` });
        } else if (m === 1) {
          const kmh = 36 + (k % 30) * 5.4;
          const ms = kmh / 3.6;
          q = makeCourseNum(ctx, { subtopic: 'Speed Unit Conversion', difficulty: 'intermediate', stem: `Convert $${fmt(kmh, 1)}\\,\\text{km h}^{-1}$ to $\\text{m s}^{-1}$ (2 d.p., number only).`, correctAnswer: fmt(ms, 2), explanation: `Divide by $3.6$: $${fmt(kmh, 1)}/3.6 = ${fmt(ms, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const p = 1.2 + (k % 40) * 0.35; // g/cm3
          const kgm3 = p * 1000;
          const { options, correctAnswer } = buildNumericOptions(kgm3, [p * 100, p / 1000, kgm3 * 10, p * 10], 0, 'kg/m³', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Density Prefix Scaling', difficulty: 'intermediate', stem: `A material has density $${fmt(p, 2)}\\,\\text{g cm}^{-3}$. Convert this to SI units ($\\text{kg m}^{-3}$).`, options, correctAnswer, explanation: `Multiply by $1000$: $${fmt(kgm3, 0)}\\,\\text{kg m}^{-3}$.` });
        } else if (m === 3) {
          const eV = 2.5 + (k % 50) * 1.3;
          const j = eV * 1.602e-19;
          const ans = `$${fmtSci(j, 2)}\\,\\text{J}$`;
          q = makeCourseMcq(ctx, { subtopic: 'Atomic Energy Units (eV → J)', difficulty: 'advanced', stem: `Convert $${fmt(eV, 1)}\\,\\text{eV}$ into joules ($1\\,\\text{eV} = 1.602\\times 10^{-19}\\,\\text{J}$).`, options: buildOptions(ans, [`$${fmtSci(j * 10, 2)}\\,\\text{J}$`, `$${fmtSci(j / 10, 2)}\\,\\text{J}$`, `$${fmtSci(eV * 1.602e-16, 2)}\\,\\text{J}$`], ctx.rng), correctAnswer: ans, explanation: `$${fmt(eV, 1)} \\times 1.602\\times 10^{-19} = ${fmtSci(j, 2)}\\,\\text{J}$.` });
        } else {
          const mw = 15 + (k % 80) * 2.5;
          q = makeCourseNum(ctx, { subtopic: 'Power Metric Prefixes', difficulty: 'intermediate', stem: `Convert $${fmt(mw, 1)}\\,\\text{MW}$ into kilowatts ($\\text{kW}$) (integer only).`, correctAnswer: String(Math.round(mw * 1000)), explanation: `$1\\,\\text{MW} = 10^3\\,\\text{kW}$, giving ${Math.round(mw * 1000)} kW.` });
        }
        break;
      }
      case 2: { // Dimensions and Dimensional Analysis
        const dims = [
          { name: 'Gravitational constant $G$', d: '$[M^{-1}L^3T^{-2}]$' },
          { name: 'Young’s modulus $E$', d: '$[ML^{-1}T^{-2}]$' },
          { name: 'Surface tension $\\gamma$', d: '$[MT^{-2}]$' },
          { name: 'Angular momentum $L$', d: '$[ML^2T^{-1}]$' },
          { name: 'Planck’s constant $h$', d: '$[ML^2T^{-1}]$' },
          { name: 'Impulse $J$', d: '$[MLT^{-1}]$' },
          { name: 'Spring constant $k$', d: '$[MT^{-2}]$' },
          { name: 'Dynamic viscosity $\\eta$', d: '$[ML^{-1}T^{-1}]$' },
          { name: 'Coefficient of thermal conductivity $k$', d: '$[MLT^{-3}\\Theta^{-1}]$' },
          { name: 'Bulk modulus $K$', d: '$[ML^{-1}T^{-2}]$' },
        ];
        if (m === 0) {
          const dm = pick(dims, k);
          q = makeCourseMcq(ctx, { subtopic: 'Derived Physical Dimensions', difficulty: 'advanced', stem: `Determine the dimensional formula of **${dm.name}** (Drill #${Math.floor(k / dims.length) + 1}).`, options: buildOptions(dm.d, dims.map((x) => x.d), ctx.rng), correctAnswer: dm.d, explanation: `Matching SI base units yields **${dm.d}**.` });
        } else if (m === 1) {
          const p = 1 + (k % 3);
          const qv = 1 + ((k + 1) % 3);
          q = makeCourseNum(ctx, { subtopic: 'Dimensional Homogeneity Exponents', difficulty: 'expert', stem: `If $X = k\\, v^{a} r^{b}$ where $[X] = [L^{${p + qv}}T^{-${p}}]$, $[v]=[LT^{-1}]$, $[r]=[L]$, compute $a + b$ (integer only).`, correctAnswer: String(p + qv), explanation: `Matching $T$: $-a=-${p}\\Rightarrow a=${p}$. Matching $L$: $a+b=${p + qv}\\Rightarrow b=${qv}$.` });
        } else if (m === 2) {
          const eqs = [
            { e: '$T = 2\\pi\\sqrt{L/g}$', ok: true, w: '$[L/(LT^{-2})]^{1/2} = [T]$ matches period.' },
            { e: '$v = \\sqrt{P/\\rho}$', ok: true, w: '$[ML^{-1}T^{-2} / (ML^{-3})]^{1/2} = [LT^{-1}]$ matches speed.' },
            { e: '$F = 6\\pi\\eta r^2 v$', ok: false, w: 'Stokes’ law is $6\\pi\\eta r v$; $r^2$ gives $[ML^2T^{-2}]$ (energy), not force.' },
            { e: '$E = \\frac{1}{2}m v^2 + mgh$', ok: true, w: 'Both terms carry $[ML^2T^{-2}]$.' },
          ];
          const eq = pick(eqs, k);
          q = makeCourseTF(ctx, { subtopic: 'Homogeneity Check', difficulty: 'advanced', stem: `True or False (Check #${k + 1}): ${eq.e} is dimensionally homogeneous.`, isTrue: eq.ok, explanation: eq.w });
        } else if (m === 3) {
          const c = pick(['$a = 1, b = -1$', '$a = 1/2, b = -1/2$', '$a = 1, b = 1$', '$a = 2, b = -1$'], k);
          q = makeCourseMcq(ctx, { subtopic: 'Wave Speed Dimensional Synthesis', difficulty: 'expert', stem: `If string wave speed $v \\propto T^a \\mu^b$ (tension $T$, linear mass density $\\mu = m/L$), then $(a, b)$ equals (Set #${k + 1}):`, options: buildOptions('$a = 1/2, b = -1/2$', ['$a = 1, b = -1$', '$a = 1, b = 1$', '$a = 2, b = -1$'], ctx.rng), correctAnswer: '$a = 1/2, b = -1/2$', explanation: `$[T^a\\mu^b] = [M^{a+b}L^{a-b}T^{-2a}] = [LT^{-1}] \\Rightarrow a=1/2, b=-1/2$ (contrast ${c}).` });
        } else {
          const n = 2 + (k % 5);
          q = makeCourseNum(ctx, { subtopic: 'Exponent Sum in Kinetic Energy', difficulty: 'intermediate', stem: `In $E = k m^a v^b r^c$ with $[E]=[ML^2T^{-2}]$, if $r$ has exponent $c=0$ and $a=${n - (n - 1)}$, enter $a+b+c$ (integer only).`, correctAnswer: String(3), explanation: `$[m^a v^b] = [M^a L^b T^{-b}] = [ML^2T^{-2}] \\Rightarrow a=1, b=2, c=0 \\Rightarrow a+b+c = 3$ (Set #${k + 1}).` });
        }
        break;
      }
      case 3: { // Scalars and Vectors
        const ax = -4 + (k % 9);
        const ay = 1 + (Math.floor(k / 2) % 8);
        const bx = 2 + (Math.floor(k / 3) % 7);
        const by = -3 + (Math.floor(k / 4) % 8);
        if (m === 0) {
          const list = [
            { q: 'Electric potential', type: 'Scalar' }, { q: 'Torque (moment of force)', type: 'Vector' },
            { q: 'Hydrostatic pressure', type: 'Scalar' }, { q: 'Impulse', type: 'Vector' },
            { q: 'Kinetic energy', type: 'Scalar' }, { q: 'Angular velocity', type: 'Vector' },
            { q: 'Work done', type: 'Scalar' }, { q: 'Linear momentum', type: 'Vector' },
            { q: 'Electric current (circuit branch)', type: 'Scalar' }, { q: 'Magnetic flux density', type: 'Vector' },
          ];
          const it = pick(list, k);
          q = makeCourseMcq(ctx, { subtopic: 'Scalar vs Vector Classification', difficulty: 'intermediate', stem: `Classify the physical quantity **${it.q}** (Check #${Math.floor(k / list.length) + 1}):`, options: buildOptions(it.type, ['Scalar', 'Vector', 'Dimensionless ratio', 'Rank-3 tensor only'], ctx.rng), correctAnswer: it.type, explanation: `${it.q} is classified as a **${it.type}**.` });
        } else if (m === 1) {
          const dot = ax * bx + ay * by;
          q = makeCourseNum(ctx, { subtopic: 'Work via Dot Product', difficulty: 'intermediate', stem: `Compute the scalar work $W = \\mathbf{F}\\cdot\\mathbf{s}$ (in $\\text{J}$) for $\\mathbf{F}=(${ax},${ay})\\,\\text{N}$ and $\\mathbf{s}=(${bx},${by})\\,\\text{m}$ (integer only).`, correctAnswer: String(dot), explanation: `$W = (${ax})(${bx})+(${ay})(${by}) = ${dot}\\,\\text{J}$.` });
        } else if (m === 2) {
          const crossZ = ax * by - ay * bx;
          const { options, correctAnswer } = buildNumericOptions(crossZ, [-crossZ, ax * bx + ay * by, crossZ + 4, crossZ * 2], 0, 'N·m', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Torque via Cross Product', difficulty: 'advanced', stem: `Find the $\\hat{\\mathbf{k}}$-component of torque $\\boldsymbol{\\tau} = \\mathbf{r}\\times\\mathbf{F}$ for $\\mathbf{r}=(${ax},${ay})\\,\\text{m}$ and $\\mathbf{F}=(${bx},${by})\\,\\text{N}$.`, options, correctAnswer, explanation: `$\\tau_z = r_x F_y - r_y F_x = (${ax})(${by})-(${ay})(${bx}) = ${crossZ}\\,\\text{N m}$.` });
        } else if (m === 3) {
          const mag = Math.hypot(ax, ay);
          const { options, correctAnswer } = buildNumericOptions(mag, [Math.abs(ax) + Math.abs(ay), mag * mag, mag * 0.5, mag + 1], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Vector Magnitude', difficulty: 'intermediate', stem: `Calculate $|\\mathbf{A}|$ for $\\mathbf{A} = ${ax}\\hat{\\mathbf{i}} + ${ay}\\hat{\\mathbf{j}}$.`, options, correctAnswer, explanation: `$|\\mathbf{A}| = \\sqrt{(${ax})^2+${ay}^2} = ${fmt(mag, 2)}$.` });
        } else {
          const ang = Math.acos(Math.max(-1, Math.min(1, (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by))))) * (180 / Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Angle Between Planar Vectors', difficulty: 'advanced', stem: `Compute the angle (degrees, 1 d.p., number only) between $\\mathbf{A}=(${ax},${ay})$ and $\\mathbf{B}=(${bx},${by})$.`, correctAnswer: fmt(ang, 1), explanation: `$\\theta = \\arccos\\!\\left(\\frac{\\mathbf{A}\\cdot\\mathbf{B}}{|\\mathbf{A}||\\mathbf{B}|}\\right) = ${fmt(ang, 1)}^\\circ$.` });
        }
        break;
      }
      case 4: { // Vector Addition and Resolution
        const f1 = 15 + (k % 35);
        const f2 = 20 + (Math.floor(k / 2) % 30);
        const th = 25 + (k % 115);
        const R = Math.sqrt(f1 * f1 + f2 * f2 + 2 * f1 * f2 * Math.cos(th * Math.PI / 180));
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(R, [Math.sqrt(f1 * f1 + f2 * f2 - 2 * f1 * f2 * Math.cos(th * Math.PI / 180)), f1 + f2, Math.hypot(f1, f2), R * 0.75], 2, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Resultant Force Magnitude', difficulty: 'advanced', stem: `Two concurrent forces of $${f1}\\,\\text{N}$ and $${f2}\\,\\text{N}$ meet at angle $${th}^\\circ$. Calculate their resultant magnitude $R$.`, options, correctAnswer, explanation: `$R = \\sqrt{${f1}^2+${f2}^2+2(${f1})(${f2})\\cos(${th}^\\circ)} = ${fmt(R, 2)}\\,\\text{N}$.` });
        } else if (m === 1) {
          const mass = 8 + (k % 28);
          const inc = 15 + (k % 40);
          q = makeCourseNum(ctx, { subtopic: 'Inclined Plane Weight Resolution', difficulty: 'intermediate', stem: `A $${mass}\\,\\text{kg}$ block sits on a $${inc}^\\circ$ incline ($g=9.81\\,\\text{m s}^{-2}$). Calculate the **component of weight parallel** to the slope in $\\text{N}$ (2 d.p., number only).`, correctAnswer: fmt(mass * g * Math.sin(inc * Math.PI / 180), 2), explanation: `$W_\\parallel = mg\\sin\\theta = ${fmt(mass * g * Math.sin(inc * Math.PI / 180), 2)}\\,\\text{N}$.` });
        } else if (m === 2) {
          const mass = 10 + (k % 25);
          const inc = 18 + (k % 38);
          const wPerp = mass * g * Math.cos(inc * Math.PI / 180);
          const { options, correctAnswer } = buildNumericOptions(wPerp, [mass * g * Math.sin(inc * Math.PI / 180), mass * g, wPerp * 0.5, wPerp * 1.3], 2, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Normal Force on Smooth Incline', difficulty: 'intermediate', stem: `Compute the normal reaction force $N$ supporting a $${mass}\\,\\text{kg}$ block on a smooth $${inc}^\\circ$ plane.`, options, correctAnswer, explanation: `$N = mg\\cos\\theta = ${fmt(wPerp, 2)}\\,\\text{N}$.` });
        } else if (m === 3) {
          const rx = f1 * Math.cos(th * Math.PI / 180) + f2;
          const ry = f1 * Math.sin(th * Math.PI / 180);
          const alpha = Math.atan2(ry, rx) * (180 / Math.PI);
          const { options, correctAnswer } = buildNumericOptions(alpha, [th / 2, 90 - alpha, th, alpha * 0.5], 1, '°', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Resultant Direction Angle', difficulty: 'expert', stem: `$F_1=${f1}\\,\\text{N}$ acts at $${th}^\\circ$ above the $+x$-axis and $F_2=${f2}\\,\\text{N}$ acts along $+x$. Find the angle of the resultant above $+x$.`, options, correctAnswer, explanation: `$\\alpha = \\arctan(R_y/R_x) = \\arctan(${fmt(ry, 2)}/${fmt(rx, 2)}) = ${fmt(alpha, 1)}^\\circ$.` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Minimum Possible Resultant', difficulty: 'intermediate', stem: `What is the **minimum possible** resultant of $${f1}\\,\\text{N}$ and $${f2}\\,\\text{N}$ (in $\\text{N}$, integer only)?`, correctAnswer: String(Math.abs(f1 - f2)), explanation: `At $180^\\circ$, $R_{\\min} = |F_1 - F_2| = ${Math.abs(f1 - f2)}\\,\\text{N}$.` });
        }
        break;
      }
      case 5: { // Motion in One Dimension
        const u = 12 + (k % 28);
        const a = 2 + (Math.floor(k / 3) % 7);
        const t = 3 + (k % 8);
        if (m === 0) {
          const d = u * t + 0.5 * a * t * t;
          const { options, correctAnswer } = buildNumericOptions(d, [u * t, a * t * t, d + u, d * 0.5], 2, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Uniformly Accelerated Displacement', difficulty: 'intermediate', stem: `A car accelerates from $u=${u}\\,\\text{m s}^{-1}$ at $a=${a}\\,\\text{m s}^{-2}$ for $t=${t}\\,\\text{s}$. Find distance covered.`, options, correctAnswer, explanation: `$s = ut + \\frac{1}{2}at^2 = ${fmt(d, 2)}\\,\\text{m}$.` });
        } else if (m === 1) {
          const stop = (u * u) / (2 * a);
          q = makeCourseNum(ctx, { subtopic: 'Braking Stopping Distance', difficulty: 'advanced', stem: `Travelling at $${u}\\,\\text{m s}^{-1}$, a vehicle decelerates uniformly at $${a}\\,\\text{m s}^{-2}$. Compute its stopping distance in $\\text{m}$ (2 d.p., number only).`, correctAnswer: fmt(stop, 2), explanation: `$0 = u^2 - 2as \\Rightarrow s = \\frac{u^2}{2a} = ${fmt(stop, 2)}\\,\\text{m}$.` });
        } else if (m === 2) {
          const h = 45 + (k % 35) * 4;
          const vImp = Math.sqrt(2 * g * h);
          const { options, correctAnswer } = buildNumericOptions(vImp, [g * h, vImp * 0.5, vImp * 1.4, Math.sqrt(g * h)], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Free-Fall Impact Speed', difficulty: 'intermediate', stem: `A steel sphere drops from rest off a $${h}\\,\\text{m}$ tower (ignore drag). Calculate its speed just before striking the ground.`, options, correctAnswer, explanation: `$v = \\sqrt{2gh} = \\sqrt{2(9.81)(${h})} = ${fmt(vImp, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 3) {
          const v1 = 15 + (k % 20);
          const v2 = 25 + (k % 25);
          const avg = (2 * v1 * v2) / (v1 + v2);
          const { options, correctAnswer } = buildNumericOptions(avg, [(v1 + v2) / 2, Math.sqrt(v1 * v2), avg + 3, avg - 2], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Harmonic Mean Average Speed', difficulty: 'expert', stem: `A courier drives equal distances at $${v1}\\,\\text{m s}^{-1}$ and $${v2}\\,\\text{m s}^{-1}$. What is the **average speed** for the entire journey?`, options, correctAnswer, explanation: `Equal-distance average speed is the harmonic mean: $\\bar{v} = \\frac{2v_1v_2}{v_1+v_2} = ${fmt(avg, 2)}\\,\\text{m s}^{-1}$.` });
        } else {
          const tUp = u / g;
          q = makeCourseNum(ctx, { subtopic: 'Vertical Toss Flight Time', difficulty: 'intermediate', stem: `A stone is launched straight upward at $${u}\\,\\text{m s}^{-1}$. Calculate total time to return to launch height in $\\text{s}$ (2 d.p., number only).`, correctAnswer: fmt(2 * tUp, 2), explanation: `$T = 2u/g = 2(${u})/9.81 = ${fmt(2 * tUp, 2)}\\,\\text{s}$.` });
        }
        break;
      }
      case 6: { // Motion in Two Dimensions (relative velocity, river crossing)
        const qk = Math.floor(k / 5);
        const vBoat = 4 + (qk % 11);
        const vRiv = 1.5 + (Math.floor(qk / 3) % 9) * 0.5;
        const w = 120 + (Math.floor(qk / 5) % 23) * 15;
        if (m === 0) {
          const tCross = w / vBoat;
          const drift = vRiv * tCross;
          const { options, correctAnswer } = buildNumericOptions(drift, [w * (vBoat / vRiv), drift * 2, drift * 0.5, vBoat * vRiv], 1, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'River Crossing Drift', difficulty: 'advanced', stem: `A boat heads strictly perpendicular across a $${w}\\,\\text{m}$-wide river at $${vBoat}\\,\\text{m s}^{-1}$ relative to water flowing at $${fmt(vRiv, 1)}\\,\\text{m s}^{-1}$. Find the downstream drift.`, options, correctAnswer, explanation: `Crossing time $t = w/v_b = ${fmt(tCross, 2)}\\,\\text{s}$; drift $= v_r t = ${fmt(drift, 1)}\\,\\text{m}$.` });
        } else if (m === 1) {
          const safeBoat = Math.max(vBoat, vRiv + 1.5);
          const ang = Math.asin(vRiv / safeBoat) * (180 / Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Zero-Drift Upstream Heading', difficulty: 'expert', stem: `A swimmer ($v_s = ${fmt(safeBoat, 1)}\\,\\text{m s}^{-1}$) crosses a river flowing at $${fmt(vRiv, 1)}\\,\\text{m s}^{-1}$ with **zero drift**. Calculate the upstream heading angle from perpendicular (degrees, 1 d.p., number only).`, correctAnswer: fmt(ang, 1), explanation: `$\\sin\\theta = v_r / v_s \\Rightarrow \\theta = ${fmt(ang, 1)}^\\circ$.` });
        } else if (m === 2) {
          const ax = 1 + (qk % 7);
          const ay = 2 + (Math.floor(qk / 7) % 9);
          const t = 2 + (Math.floor(qk / 11) % 8);
          const spd = Math.hypot(ax * t, ay * t);
          const { options, correctAnswer } = buildNumericOptions(spd, [(ax + ay) * t, spd * 0.5, spd * 2, Math.hypot(ax, ay)], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: '2D Constant Acceleration Speed', difficulty: 'intermediate', stem: `Starting from rest, a particle has $\\mathbf{a} = (${ax}\\hat{\\mathbf{i}} + ${ay}\\hat{\\mathbf{j}})\\,\\text{m s}^{-2}$. Find its speed at $t=${t}\\,\\text{s}$.`, options, correctAnswer, explanation: `$\\mathbf{v} = \\mathbf{a}t = (${ax * t}, ${ay * t})$; speed $= ${fmt(spd, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 3) {
          const vA = 20 + (k % 25);
          const vB = 15 + (Math.floor(k / 2) % 20);
          const vRel = Math.hypot(vA, vB);
          const { options, correctAnswer } = buildNumericOptions(vRel, [vA + vB, Math.abs(vA - vB), vRel * 0.5, vRel + 4], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Perpendicular Relative Velocity', difficulty: 'intermediate', stem: `Car A moves north at $${vA}\\,\\text{m s}^{-1}$ and Car B moves east at $${vB}\\,\\text{m s}^{-1}$. Find the speed of A relative to B.`, options, correctAnswer, explanation: `$|\\mathbf{v}_A - \\mathbf{v}_B| = \\sqrt{${vA}^2+${vB}^2} = ${fmt(vRel, 2)}\\,\\text{m s}^{-1}$.` });
        } else {
          const tMin = w / vBoat;
          q = makeCourseNum(ctx, { subtopic: 'Minimum Crossing Time', difficulty: 'intermediate', stem: `A $${w}\\,\\text{m}$ river flows at $${fmt(vRiv, 1)}\\,\\text{m s}^{-1}$. A ferry travels at $${vBoat}\\,\\text{m s}^{-1}$ in still water. What is the **minimum possible crossing time** in $\\text{s}$ (2 d.p., number only)?`, correctAnswer: fmt(tMin, 2), explanation: `Cross-stream speed is maximized by aiming straight across: $t_{\\min} = w/v_b = ${fmt(tMin, 2)}\\,\\text{s}$.` });
        }
        break;
      }
      case 7: { // Projectile Motion
        const v0 = 20 + (k % 35) * 2;
        const th = 22 + (k % 50);
        const rad = th * Math.PI / 180;
        if (m === 0) {
          const R = (v0 * v0 * Math.sin(2 * rad)) / g;
          const { options, correctAnswer } = buildNumericOptions(R, [(v0 * v0 * Math.sin(rad) ** 2) / g, R * 0.5, R * 1.4, (v0 * v0) / g], 2, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Horizontal Range', difficulty: 'intermediate', stem: `A projectile launches over level ground at $${v0}\\,\\text{m s}^{-1}$ at $${th}^\\circ$ above horizontal. Calculate its horizontal range $R$.`, options, correctAnswer, explanation: `$R = \\frac{v_0^2\\sin(2\\theta)}{g} = ${fmt(R, 2)}\\,\\text{m}$.`, formula: 'R = \\frac{v_0^2\\sin 2\\theta}{g}' });
        } else if (m === 1) {
          const H = (v0 * v0 * Math.sin(rad) ** 2) / (2 * g);
          q = makeCourseNum(ctx, { subtopic: 'Maximum Altitude', difficulty: 'intermediate', stem: `Compute the **maximum height** (in $\\text{m}$, 2 d.p., number only) of a projectile launched at $${v0}\\,\\text{m s}^{-1}$ at $${th}^\\circ$.`, correctAnswer: fmt(H, 2), explanation: `$H = \\frac{v_0^2\\sin^2\\theta}{2g} = ${fmt(H, 2)}\\,\\text{m}$.` });
        } else if (m === 2) {
          const T = (2 * v0 * Math.sin(rad)) / g;
          const { options, correctAnswer } = buildNumericOptions(T, [T * 0.5, (2 * v0 * Math.cos(rad)) / g, T * 1.5, T + 1], 2, 's', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Time of Flight', difficulty: 'intermediate', stem: `Find the total flight time of a projectile fired at $${v0}\\,\\text{m s}^{-1}$ and elevation $${th}^\\circ$.`, options, correctAnswer, explanation: `$T = \\frac{2v_0\\sin\\theta}{g} = ${fmt(T, 2)}\\,\\text{s}$.` });
        } else if (m === 3) {
          const vMin = v0 * Math.cos(rad);
          const { options, correctAnswer } = buildNumericOptions(vMin, [0, v0 * Math.sin(rad), v0, vMin * 0.5], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Speed at Apex Trap', difficulty: 'advanced', stem: `A projectile launches at $${v0}\\,\\text{m s}^{-1}$ at $${th}^\\circ$. What is its **instantaneous speed at the peak** of its trajectory?`, options, correctAnswer, explanation: `Only $v_y=0$ at the apex; horizontal velocity persists: $v_{\\text{apex}} = v_0\\cos\\theta = ${fmt(vMin, 2)}\\,\\text{m s}^{-1}$.` });
        } else {
          const hCliff = 25 + (k % 25) * 3;
          const tFall = Math.sqrt((2 * hCliff) / g);
          q = makeCourseNum(ctx, { subtopic: 'Horizontal Cliff Launch Range', difficulty: 'advanced', stem: `A ball is thrown **horizontally** at $${v0}\\,\\text{m s}^{-1}$ from a $${hCliff}\\,\\text{m}$ cliff. How far horizontally from the base does it land? (m, 2 d.p., number only.)`, correctAnswer: fmt(v0 * tFall, 2), explanation: `$t = \\sqrt{2h/g} = ${fmt(tFall, 2)}\\,\\text{s}$; $x = v_0 t = ${fmt(v0 * tFall, 2)}\\,\\text{m}$.` });
        }
        break;
      }
      case 8: { // Newton's Laws (Atwood machine, elevator, connected blocks)
        const m1 = 4 + (k % 9);
        const m2 = m1 + 2 + (Math.floor(k / 2) % 8);
        if (m === 0) {
          const acc = ((m2 - m1) * g) / (m1 + m2);
          const { options, correctAnswer } = buildNumericOptions(acc, [g, ((m1 + m2) * g) / (m2 - m1), acc * 2, acc * 0.5], 2, 'm/s²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Atwood Machine Acceleration', difficulty: 'advanced', stem: `Masses $${m1}\\,\\text{kg}$ and $${m2}\\,\\text{kg}$ hang over an ideal frictionless pulley. Calculate the system acceleration.`, options, correctAnswer, explanation: `$a = \\frac{m_2-m_1}{m_1+m_2}g = ${fmt(acc, 2)}\\,\\text{m s}^{-2}$.`, formula: 'a=\\frac{m_2-m_1}{m_1+m_2}g' });
        } else if (m === 1) {
          const tens = (2 * m1 * m2 * g) / (m1 + m2);
          q = makeCourseNum(ctx, { subtopic: 'Atwood String Tension', difficulty: 'expert', stem: `In an ideal Atwood machine with $m_1=${m1}\\,\\text{kg}$ and $m_2=${m2}\\,\\text{kg}$, compute the string **tension** in $\\text{N}$ (2 d.p., number only).`, correctAnswer: fmt(tens, 2), explanation: `$T = \\frac{2m_1m_2}{m_1+m_2}g = ${fmt(tens, 2)}\\,\\text{N}$.` });
        } else if (m === 2) {
          const aEl = 1.2 + (k % 8) * 0.45;
          const up = k % 2 === 0;
          const appW = m2 * (up ? g + aEl : g - aEl);
          const { options, correctAnswer } = buildNumericOptions(appW, [m2 * g, m2 * (up ? g - aEl : g + aEl), m2 * aEl, appW * 1.2], 1, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Apparent Weight in Lift', difficulty: 'intermediate', stem: `A $${m2}\\,\\text{kg}$ mass rests on a scale in an elevator accelerating **${up ? 'upward' : 'downward'}** at $${fmt(aEl, 2)}\\,\\text{m s}^{-2}$. Find the scale reading.`, options, correctAnswer, explanation: `$N = m(g ${up ? '+' : '-'} a) = ${fmt(appW, 1)}\\,\\text{N}$.` });
        } else if (m === 3) {
          const F = 40 + (k % 40) * 3;
          const fContact = (F * m2) / (m1 + m2);
          const { options, correctAnswer } = buildNumericOptions(fContact, [F, (F * m1) / (m1 + m2), F * 0.5, fContact * 1.5], 2, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Contact Force Between Pushed Blocks', difficulty: 'expert', stem: `Blocks $m_1=${m1}\\,\\text{kg}$ (left) and $m_2=${m2}\\,\\text{kg}$ (right) touch on a smooth floor. Force $F=${F}\\,\\text{N}$ pushes $m_1$ right. Find the **contact force** pushing $m_2$.`, options, correctAnswer, explanation: `$a = F/(m_1+m_2)$; $F_{12} = m_2 a = \\frac{m_2}{m_1+m_2}F = ${fmt(fContact, 2)}\\,\\text{N}$.` });
        } else {
          const Fnet = 25 + (k % 50) * 2;
          q = makeCourseNum(ctx, { subtopic: 'Second Law Acceleration', difficulty: 'intermediate', stem: `A net force of $${Fnet}\\,\\text{N}$ acts on a $${m2}\\,\\text{kg}$ body. Enter its acceleration in $\\text{m s}^{-2}$ (2 d.p., number only).`, correctAnswer: fmt(Fnet / m2, 2), explanation: `$a = F_{\\text{net}}/m = ${fmt(Fnet / m2, 2)}\\,\\text{m s}^{-2}$.` });
        }
        break;
      }
      case 9: { // Forces and Equilibrium
        const qk = Math.floor(k / 5);
        const L = 4 + (qk % 11);
        const W = 120 + (Math.floor(qk / 3) % 23) * 15;
        const load = 200 + (Math.floor(qk / 7) % 19) * 25;
        if (m === 0) {
          const xLoad = Number((0.2 + (qk % 13) * 0.05).toFixed(2)) * L;
          const Rb = (W * (L / 2) + load * xLoad) / L;
          const { options, correctAnswer } = buildNumericOptions(Rb, [W + load, W + load - Rb, Rb * 0.5, Rb + 40], 1, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Simply Supported Beam Reaction', difficulty: 'advanced', stem: `A uniform beam of length $${L}\\,\\text{m}$ and weight $${W}\\,\\text{N}$ is supported at ends A and B. A $${load}\\,\\text{N}$ load sits $${fmt(xLoad, 2)}\\,\\text{m}$ from A. Find reaction $R_B$.`, options, correctAnswer, explanation: `Moments about A: $R_B(${L}) = ${W}(${L / 2}) + ${load}(${fmt(xLoad, 2)}) \\Rightarrow R_B = ${fmt(Rb, 1)}\\,\\text{N}$.` });
        } else if (m === 1) {
          const ang = 25 + (Math.floor(qk / 5) % 41);
          const T = W / (2 * Math.sin(ang * Math.PI / 180));
          q = makeCourseNum(ctx, { subtopic: 'Symmetric Hanging Cable Tension', difficulty: 'expert', stem: `A $${W}\\,\\text{N}$ sign hangs from two symmetric cables each making $${ang}^\\circ$ below horizontal. Compute the tension in **one cable** in $\\text{N}$ (1 d.p., number only).`, correctAnswer: fmt(T, 1), explanation: `$2T\\sin\\theta = W \\Rightarrow T = \\frac{${W}}{2\\sin(${ang}^\\circ)} = ${fmt(T, 1)}\\,\\text{N}$.` });
        } else if (m === 2) {
          const f = 35 + (qk % 47);
          const d = 0.25 + (Math.floor(qk / 7) % 17) * 0.08;
          const tau = f * d;
          const { options, correctAnswer } = buildNumericOptions(tau, [f / d, tau * 2, tau * 0.5, tau + 5], 2, 'N·m', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Torque / Moment', difficulty: 'intermediate', stem: `A perpendicular force of $${f}\\,\\text{N}$ is applied $${fmt(d, 2)}\\,\\text{m}$ from a pivot. Calculate the torque magnitude.`, options, correctAnswer, explanation: `$\\tau = Fd = ${f}\\times${fmt(d, 2)} = ${fmt(tau, 2)}\\,\\text{N m}$.` });
        } else if (m === 3) {
          const arm = 0.35 + (qk % 13) * 0.12;
          const tauCouple = W * arm;
          const { options, correctAnswer } = buildNumericOptions(tauCouple, [tauCouple * 2, tauCouple * 0.5, W, tauCouple + 20], 1, 'N·m', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Torque of a Couple', difficulty: 'advanced', stem: `Two opposite parallel forces of $${W}\\,\\text{N}$ are separated perpendicularly by $${fmt(arm, 2)}\\,\\text{m}$. Calculate the couple moment.`, options, correctAnswer, explanation: `$\\tau_{\\text{couple}} = F \\times d_{\\perp} = ${fmt(tauCouple, 1)}\\,\\text{N m}$.` });
        } else {
          const xLoad = 0.4 * L;
          const Rb = (W * (L / 2) + load * xLoad) / L;
          const Ra = W + load - Rb;
          q = makeCourseNum(ctx, { subtopic: 'Static Vertical Force Balance', difficulty: 'intermediate', stem: `On a beam carrying total weight $${W + load}\\,\\text{N}$, right support takes $R_B = ${fmt(Rb, 1)}\\,\\text{N}$. Compute left reaction $R_A$ in $\\text{N}$ (1 d.p., number only).`, correctAnswer: fmt(Ra, 1), explanation: `$\\sum F_y = 0 \\Rightarrow R_A = ${W + load} - ${fmt(Rb, 1)} = ${fmt(Ra, 1)}\\,\\text{N}$.` });
        }
        break;
      }
      case 10: { // Friction
        const qk = Math.floor(k / 5);
        const mass = 8 + (qk % 31);
        const mu = Number((0.15 + (Math.floor(qk / 3) % 23) * 0.025).toFixed(3));
        const inc = 20 + (Math.floor(qk / 7) % 37);
        if (m === 0) {
          const muRep = Number((0.14 + (qk % 55) * 0.012).toFixed(3));
          const rep = Math.atan(muRep) * (180 / Math.PI);
          const { options, correctAnswer } = buildNumericOptions(rep, [Math.asin(muRep) * (180 / Math.PI), rep * 2, 90 - rep, rep + 8], 1, '°', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Angle of Repose', difficulty: 'advanced', stem: `A block just begins to slide when a ramp tilts past $\\theta_s$, with static friction coefficient $\\mu_s = ${muRep.toFixed(3)}$. Find $\\theta_s$.`, options, correctAnswer, explanation: `$\\tan\\theta_s = \\mu_s \\Rightarrow \\theta_s = \\arctan(${muRep.toFixed(3)}) = ${fmt(rep, 1)}^\\circ$.`, formula: '\\tan\\theta_s = \\mu_s' });
        } else if (m === 1) {
          const safeInc = Math.max(inc, Math.ceil(Math.atan(mu) * (180 / Math.PI)) + 6);
          const rad = safeInc * Math.PI / 180;
          const acc = g * (Math.sin(rad) - mu * Math.cos(rad));
          q = makeCourseNum(ctx, { subtopic: 'Acceleration Down Rough Incline', difficulty: 'expert', stem: `A $${mass}\\,\\text{kg}$ crate slides down a $${safeInc}^\\circ$ rough ramp ($\\mu_k=${mu.toFixed(3)}$). Compute its acceleration in $\\text{m s}^{-2}$ (2 d.p., number only).`, correctAnswer: fmt(acc, 2), explanation: `$a = g(\\sin\\theta - \\mu_k\\cos\\theta) = ${fmt(acc, 2)}\\,\\text{m s}^{-2}$.` });
        } else if (m === 2) {
          const fMax = mu * mass * g;
          const { options, correctAnswer } = buildNumericOptions(fMax, [mass * g, fMax * 2, fMax * 0.5, fMax / mu], 1, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Limiting Static Friction', difficulty: 'intermediate', stem: `Calculate the maximum static friction resisting a $${mass}\\,\\text{kg}$ box on a level floor with $\\mu_s=${mu.toFixed(3)}$.`, options, correctAnswer, explanation: `$f_{s,\\max} = \\mu_s mg = ${fmt(fMax, 1)}\\,\\text{N}$.` });
        } else if (m === 3) {
          const v0 = 12 + (qk % 29);
          const stopD = (v0 * v0) / (2 * mu * g);
          const { options, correctAnswer } = buildNumericOptions(stopD, [(v0 * v0) / (2 * g), stopD * 0.5, stopD * 2, v0 / (mu * g)], 2, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Skid Stopping Distance', difficulty: 'advanced', stem: `A car locks brakes at $${v0}\\,\\text{m s}^{-1}$ on dry asphalt ($\\mu_k=${mu.toFixed(3)}$). Calculate its skid distance.`, options, correctAnswer, explanation: `$\\frac{1}{2}mv_0^2 = \\mu_k m g d \\Rightarrow d = \\frac{v_0^2}{2\\mu_k g} = ${fmt(stopD, 2)}\\,\\text{m}$.` });
        } else {
          const fMin = (mu * mass * g) / Math.hypot(1, mu);
          q = makeCourseNum(ctx, { subtopic: 'Optimal Pull Force (Calculus Min)', difficulty: 'expert', stem: `Compute the **minimum angled pulling force** to initiate sliding of a $${mass}\\,\\text{kg}$ block on level ground ($\\mu_s=${mu.toFixed(3)}$) in $\\text{N}$ (2 d.p., number only).`, correctAnswer: fmt(fMin, 2), explanation: `$F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1+\\mu_s^2}} = ${fmt(fMin, 2)}\\,\\text{N}$.` });
        }
        break;
      }
      case 11: { // Circular Motion
        const r = 4 + (k % 45) * 1.5;
        const v = 8 + (k % 22);
        const mass = 2 + (k % 15);
        if (m === 0) {
          const fc = (mass * v * v) / r;
          const { options, correctAnswer } = buildNumericOptions(fc, [(mass * v) / r, fc * 2, fc * 0.5, mass * g], 2, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Centripetal Force', difficulty: 'intermediate', stem: `A $${mass}\\,\\text{kg}$ body moves around a circle of radius $${fmt(r, 1)}\\,\\text{m}$ at $${v}\\,\\text{m s}^{-1}$. Find the centripetal force required.`, options, correctAnswer, explanation: `$F_c = \\frac{mv^2}{r} = ${fmt(fc, 2)}\\,\\text{N}$.` });
        } else if (m === 1) {
          const bank = Math.atan((v * v) / (r * g)) * (180 / Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Frictionless Banked Curve Angle', difficulty: 'expert', stem: `Find the ideal banking angle (degrees, 1 d.p., number only) for a curve of radius $${fmt(r, 1)}\\,\\text{m}$ designed for speed $${v}\\,\\text{m s}^{-1}$ with zero friction.`, correctAnswer: fmt(bank, 1), explanation: `$\\tan\\theta = \\frac{v^2}{rg} \\Rightarrow \\theta = ${fmt(bank, 1)}^\\circ$.`, formula: '\\tan\\theta = \\frac{v^2}{rg}' });
        } else if (m === 2) {
          const vMinLoop = Math.sqrt(g * r);
          const { options, correctAnswer } = buildNumericOptions(vMinLoop, [Math.sqrt(2 * g * r), Math.sqrt(5 * g * r), g * r, vMinLoop * 0.5], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Vertical Loop Minimum Top Speed', difficulty: 'advanced', stem: `Calculate the **minimum speed at the top** of a vertical loop of radius $${fmt(r, 1)}\\,\\text{m}$ so the rider stays on the track.`, options, correctAnswer, explanation: `At $N=0$, $mg = mv^2/r \\Rightarrow v_{\\min} = \\sqrt{gr} = ${fmt(vMinLoop, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 3) {
          const mu = 0.25 + (k % 10) * 0.05;
          const vMax = Math.sqrt(mu * r * g);
          const { options, correctAnswer } = buildNumericOptions(vMax, [Math.sqrt(r * g), vMax * 2, vMax * 0.5, mu * r * g], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Max Safe Speed on Flat Curve', difficulty: 'advanced', stem: `A car rounds a flat curve of radius $${fmt(r, 1)}\\,\\text{m}$ with tyre static friction $\\mu_s=${fmt(mu, 2)}$. Find its maximum safe speed.`, options, correctAnswer, explanation: `$v_{\\max} = \\sqrt{\\mu_s rg} = ${fmt(vMax, 2)}\\,\\text{m s}^{-1}$.` });
        } else {
          const ac = (v * v) / r;
          q = makeCourseNum(ctx, { subtopic: 'Centripetal Acceleration', difficulty: 'intermediate', stem: `Compute the centripetal acceleration of a particle orbiting at $v=${v}\\,\\text{m s}^{-1}$ and $r=${fmt(r, 1)}\\,\\text{m}$ ($\\text{m s}^{-2}$, 2 d.p., number only).`, correctAnswer: fmt(ac, 2), explanation: `$a_c = v^2/r = ${fmt(ac, 2)}\\,\\text{m s}^{-2}$.` });
        }
        break;
      }
      case 12: { // Work, Energy and Power
        const F = 50 + (k % 40) * 10;
        const d = 6 + (k % 25);
        const th = 15 + (k % 60);
        const t = 4 + (k % 12);
        if (m === 0) {
          const W = F * d * Math.cos(th * Math.PI / 180);
          const { options, correctAnswer } = buildNumericOptions(W, [F * d, F * d * Math.sin(th * Math.PI / 180), W * 2, W * 0.5], 1, 'J', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Work by Angled Force', difficulty: 'intermediate', stem: `A constant force of $${F}\\,\\text{N}$ acts at $${th}^\\circ$ to the displacement over $${d}\\,\\text{m}$. Calculate the work done.`, options, correctAnswer, explanation: `$W = Fd\\cos\\theta = ${fmt(W, 1)}\\,\\text{J}$.` });
        } else if (m === 1) {
          const mass = 120 + (k % 20) * 40;
          const v = 12 + (k % 20);
          const P = (mass * v * 0.8) / 1000;
          q = makeCourseNum(ctx, { subtopic: 'Instantaneous Power (P = Fv)', difficulty: 'intermediate', stem: `An engine exerts a constant forward thrust of $${mass}\\,\\text{N}$ at a steady speed of $${v}\\,\\text{m s}^{-1}$. Compute its power output in **watts** (integer only; note $0.8\\,\\text{eff}$ reference ${fmt(P, 2)} kW).`, correctAnswer: String(mass * v), explanation: `$P = Fv = ${mass}\\times${v} = ${mass * v}\\,\\text{W}$.` });
        } else if (m === 2) {
          const kSp = 200 + (k % 20) * 35;
          const x = 0.08 + (k % 12) * 0.025;
          const Ue = 0.5 * kSp * x * x;
          const { options, correctAnswer } = buildNumericOptions(Ue, [kSp * x * x, kSp * x, Ue * 2, Ue * 0.5], 3, 'J', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Elastic Spring Work', difficulty: 'advanced', stem: `Calculate the work required to stretch a linear spring ($k=${kSp}\\,\\text{N m}^{-1}$) by $${fmt(x, 3)}\\,\\text{m}$ from equilibrium.`, options, correctAnswer, explanation: `$W = \\frac{1}{2}kx^2 = ${fmt(Ue, 3)}\\,\\text{J}$.` });
        } else if (m === 3) {
          const W = F * d;
          const P = W / t;
          const { options, correctAnswer } = buildNumericOptions(P, [W * t, P * 2, P * 0.5, F / t], 2, 'W', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Average Power', difficulty: 'intermediate', stem: `A crane does $${W}\\,\\text{J}$ of useful work in $${t}\\,\\text{s}$. Calculate its average power.`, options, correctAnswer, explanation: `$P = W/t = ${W}/${t} = ${fmt(P, 2)}\\,\\text{W}$.` });
        } else {
          const mKg = 4 + (k % 15);
          const v1 = 3 + (k % 6);
          const v2 = v1 + 5 + (k % 8);
          q = makeCourseNum(ctx, { subtopic: 'Work–Energy Theorem', difficulty: 'advanced', stem: `Compute the net work done (in $\\text{J}$, 1 d.p., number only) accelerating a $${mKg}\\,\\text{kg}$ mass from $${v1}\\,\\text{m s}^{-1}$ to $${v2}\\,\\text{m s}^{-1}$.`, correctAnswer: fmt(0.5 * mKg * (v2 * v2 - v1 * v1), 1), explanation: `$W_{\\text{net}} = \\Delta KE = \\frac{1}{2}(${mKg})(${v2}^2-${v1}^2) = ${fmt(0.5 * mKg * (v2 * v2 - v1 * v1), 1)}\\,\\text{J}$.` });
        }
        break;
      }
      case 13: { // Conservation of Energy
        const h = 4 + (k % 25) * 1.5;
        const mass = 2 + (k % 12);
        const kSp = 180 + (k % 18) * 40;
        if (m === 0) {
          const v = Math.sqrt(2 * g * h);
          const { options, correctAnswer } = buildNumericOptions(v, [Math.sqrt(g * h), 2 * g * h, v * 0.5, v * 1.4], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Frictionless Coaster Speed', difficulty: 'intermediate', stem: `A roller-coaster car starts from rest at height $${fmt(h, 1)}\\,\\text{m}$ on a frictionless track. Find its speed at the bottom.`, options, correctAnswer, explanation: `$mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh} = ${fmt(v, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 1) {
          const v = 5 + (k % 14);
          const xMax = Math.sqrt((mass * v * v) / kSp);
          q = makeCourseNum(ctx, { subtopic: 'Horizontal Spring Compression', difficulty: 'advanced', stem: `A $${mass}\\,\\text{kg}$ block travelling at $${v}\\,\\text{m s}^{-1}$ hits a horizontal spring ($k=${kSp}\\,\\text{N m}^{-1}$) on a smooth table. Compute maximum compression in $\\text{m}$ (3 d.p., number only).`, correctAnswer: fmt(xMax, 3), explanation: `$\\frac{1}{2}mv^2 = \\frac{1}{2}kx^2 \\Rightarrow x = v\\sqrt{m/k} = ${fmt(xMax, 3)}\\,\\text{m}$.` });
        } else if (m === 2) {
          const h2 = h * 0.65;
          const v2 = Math.sqrt(2 * g * (h - h2));
          const { options, correctAnswer } = buildNumericOptions(v2, [Math.sqrt(2 * g * h2), Math.sqrt(2 * g * h), v2 * 0.5, v2 + 3], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Partial Drop Energy Balance', difficulty: 'advanced', stem: `A pendulum bob released from rest at height $${fmt(h, 1)}\\,\\text{m}$ swings through height $${fmt(h2, 2)}\\,\\text{m}$. Find its speed there.`, options, correctAnswer, explanation: `$v = \\sqrt{2g(h_1-h_2)} = ${fmt(v2, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 3) {
          const vBot = Math.sqrt(2 * g * h) * 0.8;
          const loss = mass * g * h - 0.5 * mass * vBot * vBot;
          const { options, correctAnswer } = buildNumericOptions(loss, [mass * g * h, 0.5 * mass * vBot * vBot, loss * 0.5, loss * 1.5], 1, 'J', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Thermal Loss via Non-Conservative Work', difficulty: 'expert', stem: `A $${mass}\\,\\text{kg}$ parcel slides down from $${fmt(h, 1)}\\,\\text{m}$ arriving at $${fmt(vBot, 2)}\\,\\text{m s}^{-1}$. How much mechanical energy is dissipated by friction?`, options, correctAnswer, explanation: `$E_{\\text{loss}} = mgh - \\frac{1}{2}mv^2 = ${fmt(loss, 1)}\\,\\text{J}$.` });
        } else {
          const v0 = 10 + (k % 24);
          q = makeCourseNum(ctx, { subtopic: 'Maximum Rise from KE → GPE', difficulty: 'intermediate', stem: `A ball launches upward at $${v0}\\,\\text{m s}^{-1}$ (ignore air drag). Compute its peak height in $\\text{m}$ (2 d.p., number only).`, correctAnswer: fmt((v0 * v0) / (2 * g), 2), explanation: `$h = v_0^2/(2g) = ${fmt((v0 * v0) / (2 * g), 2)}\\,\\text{m}$.` });
        }
        break;
      }
      case 14: { // Linear Momentum
        const qk = Math.floor(k / 5);
        const m1 = 1 + (qk % 13);
        const v = 10 + (Math.floor(qk / 3) % 31);
        const dt = 0.02 + (Math.floor(qk / 5) % 17) * 0.012;
        if (m === 0) {
          const fAvg = (2 * m1 * v) / dt;
          const { options, correctAnswer } = buildNumericOptions(fAvg, [(m1 * v) / dt, fAvg * 0.5, fAvg * 2, m1 * v], 1, 'N', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Rebound Impulse Force Trap', difficulty: 'expert', stem: `A $${m1}\\,\\text{kg}$ ball strikes a rigid wall perpendicularly at $${v}\\,\\text{m s}^{-1}$ and **rebounds** at the same speed after $${fmt(dt, 3)}\\,\\text{s}$ contact. Find average force.`, options, correctAnswer, explanation: `Momentum flips sign: $\\Delta p = 2mv = ${2 * m1 * v}\\,\\text{kg m s}^{-1}$. So $F_{\\text{avg}} = 2mv/\\Delta t = ${fmt(fAvg, 1)}\\,\\text{N}$.` });
        } else if (m === 1) {
          const mGun = 3 + (qk % 7);
          const mBul = 0.01 + (Math.floor(qk / 7) % 11) * 0.004;
          const vBul = 320 + (Math.floor(qk / 3) % 23) * 18;
          const vRec = (mBul * vBul) / mGun;
          q = makeCourseNum(ctx, { subtopic: 'Gun Recoil Velocity', difficulty: 'intermediate', stem: `A $${mGun}\\,\\text{kg}$ rifle fires a $${fmt(mBul, 3)}\\,\\text{kg}$ projectile at $${vBul}\\,\\text{m s}^{-1}$. Compute the recoil speed magnitude in $\\text{m s}^{-1}$ (2 d.p., number only).`, correctAnswer: fmt(vRec, 2), explanation: `$v_{\\text{recoil}} = m_b v_b / m_r = ${fmt(vRec, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const J = m1 * v;
          const { options, correctAnswer } = buildNumericOptions(J, [0.5 * m1 * v * v, J * 2, J * 0.5, m1 / v], 1, 'N·s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Momentum / Impulse Magnitude', difficulty: 'intermediate', stem: `Compute the impulse needed to stop a $${m1}\\,\\text{kg}$ puck sliding at $${v}\\,\\text{m s}^{-1}$.`, options, correctAnswer, explanation: `$J = |\\Delta p| = mv = ${fmt(J, 1)}\\,\\text{N s}$.` });
        } else if (m === 3) {
          const ke = 0.5 * m1 * v * v;
          const p = Math.sqrt(2 * m1 * ke);
          const { options, correctAnswer } = buildNumericOptions(p, [m1 * ke, Math.sqrt(m1 * ke), p * 2, p * 0.5], 2, 'kg·m/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Momentum–Kinetic Energy Link', difficulty: 'advanced', stem: `A $${m1}\\,\\text{kg}$ particle possesses kinetic energy $${fmt(ke, 1)}\\,\\text{J}$. Calculate its linear momentum magnitude.`, options, correctAnswer, explanation: `$p = \\sqrt{2m\\,KE} = ${fmt(p, 2)}\\,\\text{kg m s}^{-1}$.`, formula: 'p = \\sqrt{2m\\,KE}' });
        } else {
          const fConst = 40 + (qk % 37) * 5;
          q = makeCourseNum(ctx, { subtopic: 'Impulse from Constant Force', difficulty: 'intermediate', stem: `A $${fConst}\\,\\text{N}$ thrust acts for $${fmt(dt * 10, 2)}\\,\\text{s}$. Enter the total impulse in $\\text{N}\\cdot\\text{s}$ (2 d.p., number only).`, correctAnswer: fmt(fConst * dt * 10, 2), explanation: `$J = F\\Delta t = ${fmt(fConst * dt * 10, 2)}\\,\\text{N s}$.` });
        }
        break;
      }
      case 15: { // Collisions
        const m1 = 2 + (k % 8);
        const m2 = 3 + (Math.floor(k / 2) % 9);
        const u1 = 6 + (k % 15);
        const u2 = 0;
        if (m === 0) {
          const vf = (m1 * u1 + m2 * u2) / (m1 + m2);
          const keLoss = 0.5 * m1 * u1 * u1 - 0.5 * (m1 + m2) * vf * vf;
          const { options, correctAnswer } = buildNumericOptions(keLoss, [0.5 * m1 * u1 * u1, 0.5 * (m1 + m2) * vf * vf, keLoss * 0.5, keLoss * 1.4], 2, 'J', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Inelastic Collision KE Loss', difficulty: 'expert', stem: `A $${m1}\\,\\text{kg}$ glider at $${u1}\\,\\text{m s}^{-1}$ sticks to a stationary $${m2}\\,\\text{kg}$ glider. Calculate the **kinetic energy dissipated**.`, options, correctAnswer, explanation: `$v_f = ${fmt(vf, 2)}\\,\\text{m s}^{-1}$. $\\Delta KE_{\\text{lost}} = KE_i - KE_f = ${fmt(keLoss, 2)}\\,\\text{J}$.` });
        } else if (m === 1) {
          const v1f = ((m1 - m2) * u1) / (m1 + m2);
          q = makeCourseNum(ctx, { subtopic: '1D Elastic Collision (v₁f)', difficulty: 'expert', stem: `In a head-on **elastic** collision, $m_1=${m1}\\,\\text{kg}$ moving at $${u1}\\,\\text{m s}^{-1}$ hits stationary $m_2=${m2}\\,\\text{kg}$. Find $v_{1f}$ (include sign; 2 d.p., number only).`, correctAnswer: fmt(v1f, 2), explanation: `$v_{1f} = \\frac{m_1-m_2}{m_1+m_2}u_1 = ${fmt(v1f, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const v2f = (2 * m1 * u1) / (m1 + m2);
          const { options, correctAnswer } = buildNumericOptions(v2f, [u1, (m1 * u1) / (m1 + m2), v2f * 0.5, v2f * 1.3], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: '1D Elastic Collision (v₂f)', difficulty: 'advanced', stem: `In a head-on elastic collision, $m_1=${m1}\\,\\text{kg}$ at $${u1}\\,\\text{m s}^{-1}$ strikes stationary $m_2=${m2}\\,\\text{kg}$. Find $v_{2f}$.`, options, correctAnswer, explanation: `$v_{2f} = \\frac{2m_1}{m_1+m_2}u_1 = ${fmt(v2f, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 3) {
          const e = Number((0.4 + (k % 10) * 0.05).toFixed(2));
          const hDrop = 2 + (k % 10) * 0.5;
          const hReb = e * e * hDrop;
          const { options, correctAnswer } = buildNumericOptions(hReb, [e * hDrop, Math.sqrt(e) * hDrop, hReb * 2, hDrop - hReb], 2, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Coefficient of Restitution Bounce', difficulty: 'advanced', stem: `A ball dropped from $${fmt(hDrop, 1)}\\,\\text{m}$ bounces with coefficient of restitution $e = ${e.toFixed(2)}$. Find its first rebound height.`, options, correctAnswer, explanation: `$h_1 = e^2 h_0 = (${e.toFixed(2)})^2(${fmt(hDrop, 1)}) = ${fmt(hReb, 2)}\\,\\text{m}$.`, formula: 'e = \\sqrt{h_1/h_0}' });
        } else {
          const vf = (m1 * u1) / (m1 + m2);
          q = makeCourseNum(ctx, { subtopic: 'Completely Inelastic Final Speed', difficulty: 'intermediate', stem: `A $${m1}\\,\\text{kg}$ cart at $${u1}\\,\\text{m s}^{-1}$ couples with a stationary $${m2}\\,\\text{kg}$ cart. Enter their shared speed in $\\text{m s}^{-1}$ (2 d.p., number only).`, correctAnswer: fmt(vf, 2), explanation: `$v_f = \\frac{m_1 u_1}{m_1+m_2} = ${fmt(vf, 2)}\\,\\text{m s}^{-1}$.` });
        }
        break;
      }
      case 16: { // Centre of Mass
        const m1 = 2 + (k % 8);
        const m2 = 3 + (Math.floor(k / 2) % 7);
        const m3 = 1 + (Math.floor(k / 3) % 6);
        const x1 = -2 + (k % 5);
        const x2 = 2 + (k % 6);
        const x3 = 5 + (k % 7);
        const xcm = (m1 * x1 + m2 * x2 + m3 * x3) / (m1 + m2 + m3);
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(xcm, [(x1 + x2 + x3) / 3, xcm + 1.1, xcm * 0.5, xcm * 1.4], 2, 'm', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Discrete 1D Centre of Mass', difficulty: 'intermediate', stem: `Masses $${m1}, ${m2}, ${m3}\\,\\text{kg}$ sit at $x=${x1}, ${x2}, ${x3}\\,\\text{m}$. Calculate $x_{\\text{cm}}$.`, options, correctAnswer, explanation: `$x_{\\text{cm}} = \\frac{\\sum m_i x_i}{\\sum m_i} = ${fmt(xcm, 2)}\\,\\text{m}$.` });
        } else if (m === 1) {
          const v1 = 2 + (k % 8);
          const v2 = -1 + (k % 6);
          const vcm = (m1 * v1 + m2 * v2) / (m1 + m2);
          q = makeCourseNum(ctx, { subtopic: 'Velocity of Centre of Mass', difficulty: 'advanced', stem: `Masses $${m1}\\,\\text{kg}$ ($v_1=${v1}\\,\\text{m/s}$) and $${m2}\\,\\text{kg}$ ($v_2=${v2}\\,\\text{m/s}$) move along the $x$-axis. Compute $v_{\\text{cm}}$ (2 d.p., number only).`, correctAnswer: fmt(vcm, 2), explanation: `$v_{\\text{cm}} = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2} = ${fmt(vcm, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const d = 1.5 + (k % 10) * 0.4;
          const r1 = (m2 * d) / (m1 + m2);
          const { options, correctAnswer } = buildNumericOptions(r1, [d / 2, (m1 * d) / (m1 + m2), r1 * 2, d], 2, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Two-Body CoM Offset', difficulty: 'intermediate', stem: `Masses $m_1=${m1}\\,\\text{kg}$ and $m_2=${m2}\\,\\text{kg}$ are separated by $${fmt(d, 1)}\\,\\text{m}$. How far is the CoM from $m_1$?`, options, correctAnswer, explanation: `$r_1 = \\frac{m_2 d}{m_1+m_2} = ${fmt(r1, 2)}\\,\\text{m}$.` });
        } else if (m === 3) {
          const facts = [
            { s: 'Internal explosion forces can alter the velocity of a projectile’s centre of mass.', t: false, w: 'By Newton’s Third Law, internal forces cancel in pairs, leaving $v_{\\text{cm}}$ unchanged.' },
            { s: 'The centre of mass of a hollow uniform ring lies outside the physical material of the ring.', t: true, w: 'By symmetry, CoM sits at the empty geometric centre.' },
            { s: 'For a uniform solid hemisphere, the centre of mass sits at $3R/8$ above the flat base.', t: true, w: 'Standard integration gives $z_{\\text{cm}} = 3R/8$.' },
            { s: 'Centre of mass and centre of gravity always coincide even inside a strongly non-uniform gravitational field.', t: false, w: 'They coincide only when $g$ is uniform across the entire body.' },
          ];
          const f = pick(facts, k);
          q = makeCourseTF(ctx, { subtopic: 'Centre of Mass Theorems', difficulty: 'expert', stem: `True or False (Concept #${k + 1}): ${f.s}`, isTrue: f.t, explanation: f.w });
        } else {
          const y1 = 1 + (k % 5);
          const y2 = 4 + (k % 6);
          q = makeCourseNum(ctx, { subtopic: '2D CoM y-Coordinate', difficulty: 'intermediate', stem: `Two point masses $${m1}\\,\\text{kg}$ at $(0,${y1})$ and $${m2}\\,\\text{kg}$ at $(3,${y2})$ form a system. Compute $y_{\\text{cm}}$ in $\\text{m}$ (2 d.p., number only).`, correctAnswer: fmt((m1 * y1 + m2 * y2) / (m1 + m2), 2), explanation: `$y_{\\text{cm}} = \\frac{${m1}(${y1})+${m2}(${y2})}{${m1 + m2}} = ${fmt((m1 * y1 + m2 * y2) / (m1 + m2), 2)}\\,\\text{m}$.` });
        }
        break;
      }
      case 17: { // Rotational Motion
        const qk = Math.floor(k / 5);
        const I = 1.5 + (qk % 19) * 0.35;
        const w = 4 + (Math.floor(qk / 3) % 23);
        const alpha = 1.2 + (Math.floor(qk / 5) % 13) * 0.4;
        const t = 3 + (Math.floor(qk / 7) % 11);
        if (m === 0) {
          const tau = I * alpha;
          const { options, correctAnswer } = buildNumericOptions(tau, [I / alpha, tau * 2, tau * 0.5, I + alpha], 2, 'N·m', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Newton’s Second Law for Rotation', difficulty: 'intermediate', stem: `A rotor of inertia $I=${fmt(I, 2)}\\,\\text{kg m}^2$ accelerates angularly at $\\alpha=${fmt(alpha, 2)}\\,\\text{rad s}^{-2}$. Find net torque.`, options, correctAnswer, explanation: `$\\tau = I\\alpha = ${fmt(tau, 2)}\\,\\text{N m}$.` });
        } else if (m === 1) {
          const keRot = 0.5 * I * w * w;
          q = makeCourseNum(ctx, { subtopic: 'Rotational Kinetic Energy', difficulty: 'intermediate', stem: `Compute the rotational kinetic energy (J, 1 d.p., number only) of a flywheel ($I=${fmt(I, 2)}\\,\\text{kg m}^2$) spinning at $\\omega=${w}\\,\\text{rad s}^{-1}$.`, correctAnswer: fmt(keRot, 1), explanation: `$KE_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = ${fmt(keRot, 1)}\\,\\text{J}$.` });
        } else if (m === 2) {
          const th = w * t + 0.5 * alpha * t * t;
          const { options, correctAnswer } = buildNumericOptions(th, [w * t, alpha * t * t, th * 2, th * 0.5], 2, 'rad', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Angular Kinematics', difficulty: 'advanced', stem: `Starting at $\\omega_0=${w}\\,\\text{rad s}^{-1}$ with $\\alpha=${fmt(alpha, 2)}\\,\\text{rad s}^{-2}$, find angular displacement after $t=${t}\\,\\text{s}$.`, options, correctAnswer, explanation: `$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2 = ${fmt(th, 2)}\\,\\text{rad}$.` });
        } else if (m === 3) {
          const h = Number((2.5 + (qk % 55) * 0.4).toFixed(1));
          const vSphere = Math.sqrt((10 / 7) * g * h);
          const { options, correctAnswer } = buildNumericOptions(vSphere, [Math.sqrt(2 * g * h), Math.sqrt(g * h), Math.sqrt((4 / 3) * g * h), vSphere * 0.6], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Rolling Solid Sphere Speed', difficulty: 'expert', stem: `A uniform **solid sphere** ($I=\\frac{2}{5}MR^2$) rolls without slipping down height $${fmt(h, 1)}\\,\\text{m}$ from rest. Find its bottom linear speed.`, options, correctAnswer, explanation: `$mgh = \\frac{7}{10}mv^2 \\Rightarrow v = \\sqrt{\\frac{10}{7}gh} = ${fmt(vSphere, 2)}\\,\\text{m s}^{-1}$.` });
        } else {
          const L = I * w;
          q = makeCourseNum(ctx, { subtopic: 'Angular Momentum Conservation', difficulty: 'advanced', stem: `Compute angular momentum $L = I\\omega$ (kg·m²/s, 1 d.p., number only) for $I=${fmt(I, 2)}\\,\\text{kg m}^2$ and $\\omega=${w}\\,\\text{rad s}^{-1}$.`, correctAnswer: fmt(L, 1), explanation: `$L = I\\omega = ${fmt(L, 1)}\\,\\text{kg m}^2\\text{s}^{-1}$.` });
        }
        break;
      }
      case 18: { // Moment of Inertia
        const mass = 2 + (k % 12);
        const R = 0.2 + (k % 14) * 0.08;
        const shapes = [
          { name: 'thin hollow hoop', f: 1.0, lbl: 'MR^2' },
          { name: 'uniform solid disc/cylinder', f: 0.5, lbl: '\\tfrac{1}{2}MR^2' },
          { name: 'uniform solid sphere', f: 0.4, lbl: '\\tfrac{2}{5}MR^2' },
          { name: 'thin hollow spherical shell', f: 2 / 3, lbl: '\\tfrac{2}{3}MR^2' },
        ];
        if (m === 0) {
          const sh = pick(shapes, k);
          const I = sh.f * mass * R * R;
          const { options, correctAnswer } = buildNumericOptions(I, [mass * R * R, 0.5 * mass * R * R, I * 2, I * 0.4], 3, 'kg·m²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Standard Moments of Inertia', difficulty: 'intermediate', stem: `Calculate $I_{\\text{cm}}$ for a **${sh.name}** ($${sh.lbl}$) of mass $${mass}\\,\\text{kg}$ and radius $${fmt(R, 2)}\\,\\text{m}$.`, options, correctAnswer, explanation: `$I = ${fmt(sh.f, 3)} \\times ${mass} \\times (${fmt(R, 2)})^2 = ${fmt(I, 3)}\\,\\text{kg m}^2$.` });
        } else if (m === 1) {
          const d = Number((R * 0.8).toFixed(2));
          const Ipar = 0.5 * mass * R * R + mass * d * d;
          q = makeCourseNum(ctx, { subtopic: 'Parallel-Axis Theorem (Disc)', difficulty: 'expert', stem: `A uniform disc ($M=${mass}\\,\\text{kg}, R=${fmt(R, 2)}\\,\\text{m}$) spins about an axis parallel to its centre axis offset by $d=${d.toFixed(2)}\\,\\text{m}$. Compute $I$ ($\\text{kg m}^2$, 3 d.p., number only).`, correctAnswer: fmt(Ipar, 3), explanation: `$I = I_{\\text{cm}} + Md^2 = \\frac{1}{2}MR^2 + Md^2 = ${fmt(Ipar, 3)}\\,\\text{kg m}^2$.`, formula: 'I = I_{\\text{cm}} + Md^2' });
        } else if (m === 2) {
          const Lrod = 0.8 + (k % 15) * 0.15;
          const Iend = (1 / 3) * mass * Lrod * Lrod;
          const { options, correctAnswer } = buildNumericOptions(Iend, [(1 / 12) * mass * Lrod * Lrod, mass * Lrod * Lrod, 0.5 * mass * Lrod * Lrod, Iend * 2], 3, 'kg·m²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Uniform Rod About One End', difficulty: 'advanced', stem: `Calculate $I$ for a uniform slender rod ($M=${mass}\\,\\text{kg}, L=${fmt(Lrod, 2)}\\,\\text{m}$) pivoted at **one end**.`, options, correctAnswer, explanation: `$I_{\\text{end}} = \\frac{1}{12}ML^2 + M(L/2)^2 = \\frac{1}{3}ML^2 = ${fmt(Iend, 3)}\\,\\text{kg m}^2$.` });
        } else if (m === 3) {
          const kGyr = R * Math.sqrt(0.4);
          const { options, correctAnswer } = buildNumericOptions(kGyr, [R, R * 0.4, R * Math.sqrt(0.5), R * 2], 3, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Radius of Gyration', difficulty: 'expert', stem: `Compute the radius of gyration $k = \\sqrt{I/M}$ of a uniform **solid sphere** of radius $${fmt(R, 2)}\\,\\text{m}$.`, options, correctAnswer, explanation: `$k = \\sqrt{\\frac{2}{5}R^2} = R\\sqrt{0.4} = ${fmt(kGyr, 3)}\\,\\text{m}$.` });
        } else {
          const I = 0.5 * mass * R * R;
          q = makeCourseNum(ctx, { subtopic: 'Perpendicular-Axis Theorem (Disc)', difficulty: 'expert', stem: `A uniform disc ($M=${mass}\\,\\text{kg}, R=${fmt(R, 2)}\\,\\text{m}$) has $I_z = \\frac{1}{2}MR^2$. Compute its moment of inertia about a **diameter** $I_x$ (kg·m², 3 d.p., number only).`, correctAnswer: fmt(I / 2, 3), explanation: `By Perpendicular-Axis Theorem: $I_x + I_y = I_z \\Rightarrow I_x = \\frac{1}{2}I_z = \\frac{1}{4}MR^2 = ${fmt(I / 2, 3)}\\,\\text{kg m}^2$.` });
        }
        break;
      }
      case 19: { // Simple Harmonic Motion
        const qk = Math.floor(k / 5);
        const kSp = 40 + (qk % 29) * 14;
        const mass = 0.4 + (Math.floor(qk / 3) % 19) * 0.2;
        const A = 0.05 + (Math.floor(qk / 5) % 17) * 0.02;
        const omega = Math.sqrt(kSp / mass);
        if (m === 0) {
          const T = (2 * Math.PI) / omega;
          const { options, correctAnswer } = buildNumericOptions(T, [1 / T, omega, T * 2, T * 0.5], 3, 's', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Mass–Spring Period', difficulty: 'intermediate', stem: `A $${fmt(mass, 1)}\\,\\text{kg}$ mass oscillates on a spring ($k=${kSp}\\,\\text{N m}^{-1}$). Find its SHM period $T$.`, options, correctAnswer, explanation: `$T = 2\\pi\\sqrt{m/k} = ${fmt(T, 3)}\\,\\text{s}$.` });
        } else if (m === 1) {
          const vMax = omega * A;
          q = makeCourseNum(ctx, { subtopic: 'Maximum SHM Speed', difficulty: 'advanced', stem: `Given $\\omega=${fmt(omega, 2)}\\,\\text{rad s}^{-1}$ and amplitude $A=${fmt(A, 2)}\\,\\text{m}$, calculate $v_{\\max}$ in $\\text{m s}^{-1}$ (2 d.p., number only).`, correctAnswer: fmt(vMax, 2), explanation: `$v_{\\max} = \\omega A = ${fmt(vMax, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const L = 0.35 + (qk % 55) * 0.06;
          const Tp = 2 * Math.PI * Math.sqrt(L / g);
          const { options, correctAnswer } = buildNumericOptions(Tp, [Tp * 0.5, Tp * 2, Math.sqrt(L / g), Tp + 0.5], 3, 's', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Simple Pendulum Period', difficulty: 'intermediate', stem: `Calculate the small-angle period of a simple pendulum of length $${fmt(L, 2)}\\,\\text{m}$.`, options, correctAnswer, explanation: `$T = 2\\pi\\sqrt{L/g} = ${fmt(Tp, 3)}\\,\\text{s}$.` });
        } else if (m === 3) {
          const aMax = omega * omega * A;
          const { options, correctAnswer } = buildNumericOptions(aMax, [omega * A, aMax * 0.5, aMax * 2, g], 2, 'm/s²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Maximum SHM Acceleration', difficulty: 'advanced', stem: `Find $a_{\\max}$ for an oscillator with $\\omega=${fmt(omega, 2)}\\,\\text{rad s}^{-1}$ and $A=${fmt(A, 2)}\\,\\text{m}$.`, options, correctAnswer, explanation: `$a_{\\max} = \\omega^2 A = ${fmt(aMax, 2)}\\,\\text{m s}^{-2}$.` });
        } else {
          const E = 0.5 * kSp * A * A;
          q = makeCourseNum(ctx, { subtopic: 'Total Mechanical Energy in SHM', difficulty: 'advanced', stem: `Compute total oscillator energy $E = \\frac{1}{2}kA^2$ (J, 3 d.p., number only) for $k=${kSp}\\,\\text{N m}^{-1}$ and $A=${fmt(A, 2)}\\,\\text{m}$.`, correctAnswer: fmt(E, 3), explanation: `$E = 0.5(${kSp})(${fmt(A, 2)})^2 = ${fmt(E, 3)}\\,\\text{J}$.` });
        }
        break;
      }
      case 20: { // Gravitation
        const qk = Math.floor(k / 5);
        const M = 5.972e24;
        const Re = 6.371e6;
        const altKm = 250 + (qk % 67) * 145;
        const rOrb = Re + altKm * 1000;
        if (m === 0) {
          const vOrb = Math.sqrt((G * M) / rOrb);
          const { options, correctAnswer } = buildNumericOptions(vOrb / 1000, [(vOrb * Math.SQRT2) / 1000, (vOrb / 1000) * 0.5, (vOrb / 1000) * 1.3, 11.2], 2, 'km/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Circular Orbital Speed', difficulty: 'expert', stem: `A satellite orbits Earth ($M_E=5.972\\times 10^{24}\\,\\text{kg}$, $R_E=6371\\,\\text{km}$) at altitude $${altKm}\\,\\text{km}$. Calculate its orbital speed.`, options, correctAnswer, explanation: `$v = \\sqrt{\\frac{GM_E}{R_E+h}} = ${fmt(vOrb / 1000, 2)}\\,\\text{km s}^{-1}$.` });
        } else if (m === 1) {
          const gAlt = g * Math.pow(Re / rOrb, 2);
          q = makeCourseNum(ctx, { subtopic: 'Altitude Variation of g', difficulty: 'advanced', stem: `Compute Earth’s gravitational acceleration $g(h)$ at altitude $${altKm}\\,\\text{km}$ ($\\text{m s}^{-2}$, 2 d.p., number only).`, correctAnswer: fmt(gAlt, 2), explanation: `$g(h) = g_0\\left(\\frac{R_E}{R_E+h}\\right)^2 = ${fmt(gAlt, 2)}\\,\\text{m s}^{-2}$.` });
        } else if (m === 2) {
          const rAU = 0.5 + (qk % 59) * 0.18;
          const Tyr = Math.pow(rAU, 1.5);
          const { options, correctAnswer } = buildNumericOptions(Tyr, [rAU * rAU, Math.pow(rAU, 2 / 3), Tyr * 2, Tyr * 0.5], 2, 'yr', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Kepler's Third Law", difficulty: 'advanced', stem: `An asteroid orbits the Sun with semi-major axis $${fmt(rAU, 2)}\\,\\text{AU}$. Find its orbital period in Earth years.`, options, correctAnswer, explanation: `$T = a^{3/2} = (${fmt(rAU, 2)})^{1.5} = ${fmt(Tyr, 2)}\\,\\text{yr}$.`, formula: 'T^2 = a^3\\;(\\text{yr, AU})' });
        } else if (m === 3) {
          const vEsc = Math.sqrt((2 * G * M) / rOrb) / 1000;
          const { options, correctAnswer } = buildNumericOptions(vEsc, [vEsc / Math.SQRT2, vEsc * Math.SQRT2, 11.19, vEsc * 0.6], 2, 'km/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Escape Velocity at Altitude', difficulty: 'expert', stem: `Determine the escape speed from a circular orbit at altitude $${altKm}\\,\\text{km}$ above Earth’s surface.`, options, correctAnswer, explanation: `$v_{\\text{esc}} = \\sqrt{\\frac{2GM_E}{R_E+h}} = ${fmt(vEsc, 2)}\\,\\text{km s}^{-1}$.` });
        } else {
          const Tmin = (2 * Math.PI * Math.sqrt(Math.pow(rOrb, 3) / (G * M))) / 60;
          q = makeCourseNum(ctx, { subtopic: 'Orbital Period', difficulty: 'expert', stem: `Calculate the orbital period (minutes, 1 d.p., number only) of a satellite $${altKm}\\,\\text{km}$ above Earth.`, correctAnswer: fmt(Tmin, 1), explanation: `$T = 2\\pi\\sqrt{r^3/(GM_E)} = ${fmt(Tmin, 1)}\\,\\text{min}$.` });
        }
        break;
      }
      case 21: { // Elasticity
        const qk = Math.floor(k / 5);
        const F = 500 + (qk % 37) * 140;
        const L = 1.5 + (Math.floor(qk / 3) % 17) * 0.3;
        const A = (1.5 + (Math.floor(qk / 5) % 13) * 0.35) * 1e-6; // m2
        const E = 2.0e11; // steel Pa
        const dL = (F * L) / (A * E);
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(dL * 1000, [dL * 100, dL * 1000 * 2, dL * 500, dL * 1000 + 1.5], 2, 'mm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Young's Modulus Extension", difficulty: 'advanced', stem: `A steel wire ($E=200\\,\\text{GPa}$, $L=${fmt(L, 2)}\\,\\text{m}$, $A=${fmt(A * 1e6, 2)}\\,\\text{mm}^2$) bears a tensile load of $${F}\\,\\text{N}$. Compute its extension in $\\text{mm}$.`, options, correctAnswer, explanation: `$\\Delta L = \\frac{FL}{AE} = ${fmt(dL * 1000, 2)}\\,\\text{mm}$.`, formula: '\\Delta L = \\frac{FL}{AE}' });
        } else if (m === 1) {
          const stressMPa = F / A / 1e6;
          q = makeCourseNum(ctx, { subtopic: 'Engineering Tensile Stress', difficulty: 'intermediate', stem: `Calculate the tensile stress in $\\text{MPa}$ (1 d.p., number only) for force $${F}\\,\\text{N}$ over area $${fmt(A * 1e6, 2)}\\,\\text{mm}^2$.`, correctAnswer: fmt(stressMPa, 1), explanation: `$\\sigma = F/A = ${fmt(stressMPa, 1)}\\,\\text{MPa}$.` });
        } else if (m === 2) {
          const uDensity = 0.5 * (F / A) * (dL / L);
          const { options, correctAnswer } = buildNumericOptions(uDensity / 1000, [uDensity / 500, uDensity / 2000, uDensity / 100, uDensity / 1000 + 25], 2, 'kJ/m³', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Elastic Strain Energy Density', difficulty: 'expert', stem: `Compute the elastic strain energy per unit volume $u = \\frac{1}{2}\\sigma\\varepsilon$ in a steel wire ($E=200\\,\\text{GPa}$) under stress $${fmt(F / A / 1e6, 1)}\\,\\text{MPa}$.`, options, correctAnswer, explanation: `$u = \\frac{\\sigma^2}{2E} = ${fmt(uDensity / 1000, 2)}\\,\\text{kJ m}^{-3}$.` });
        } else if (m === 3) {
          const eStore = 0.5 * F * dL;
          const { options, correctAnswer } = buildNumericOptions(eStore, [F * dL, eStore * 0.5, eStore * 2, F / dL], 3, 'J', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Stored Strain Energy', difficulty: 'advanced', stem: `A wire extends $${fmt(dL * 1000, 2)}\\,\\text{mm}$ elastically under tensile load $${F}\\,\\text{N}$. Calculate stored energy.`, options, correctAnswer, explanation: `$U = \\frac{1}{2}F\\Delta L = ${fmt(eStore, 3)}\\,\\text{J}$.` });
        } else {
          const strain = dL / L;
          q = makeCourseNum(ctx, { subtopic: 'Dimensionless Strain', difficulty: 'intermediate', stem: `A $${fmt(L, 2)}\\,\\text{m}$ rod stretches by $${fmt(dL * 1000, 2)}\\,\\text{mm}$. Enter the longitudinal strain in microstrain ($\\times 10^{-6}$, 1 d.p., number only).`, correctAnswer: fmt(strain * 1e6, 1), explanation: `$\\varepsilon = \\Delta L/L = ${fmt(strain * 1e6, 1)}\\,\\mu\\varepsilon$.` });
        }
        break;
      }
      default:
        q = makeCourseNum(ctx, { subtopic: 'Mechanics', difficulty: 'intermediate', stem: `Compute $9.81\\times${k + 1}$`, correctAnswer: fmt(9.81 * (k + 1), 2), explanation: 'Direct product.' });
    }

    addUniqueQ(ctx, out, q);
    k++;
  }
  return out;
}

let cached: Question[] | null = null;
export function getPhy101QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('phy-101', 'phy101', 20260401, TOPICS, buildTopic);
  return cached;
}
