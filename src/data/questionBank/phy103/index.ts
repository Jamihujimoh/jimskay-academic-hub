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
  { id: 'phy103-t01', title: 'Temperature and Heat' },
  { id: 'phy103-t02', title: 'Thermal Expansion' },
  { id: 'phy103-t03', title: 'Heat Capacity and Specific Heat Capacity' },
  { id: 'phy103-t04', title: 'Calorimetry' },
  { id: 'phy103-t05', title: 'Change of State and Latent Heat' },
  { id: 'phy103-t06', title: 'Heat Transfer' },
  { id: 'phy103-t07', title: 'Kinetic Theory of Gases' },
  { id: 'phy103-t08', title: 'Gas Laws' },
  { id: 'phy103-t09', title: 'Thermodynamics' },
  { id: 'phy103-t10', title: 'First Law of Thermodynamics' },
  { id: 'phy103-t11', title: 'Second Law of Thermodynamics' },
  { id: 'phy103-t12', title: 'Entropy' },
  { id: 'phy103-t13', title: 'Simple Harmonic Motion' },
  { id: 'phy103-t14', title: 'Wave Motion' },
  { id: 'phy103-t15', title: 'Properties of Waves' },
  { id: 'phy103-t16', title: 'Sound Waves' },
  { id: 'phy103-t17', title: 'Reflection and Refraction of Waves' },
  { id: 'phy103-t18', title: 'Superposition of Waves' },
  { id: 'phy103-t19', title: 'Stationary Waves' },
  { id: 'phy103-t20', title: 'Doppler Effect' },
];

function buildTopic(ctx: CourseCtx, target: number, tIdx: number): Question[] {
  const out: Question[] = [];
  const R = 8.314;
  const SIGMA = 5.670374e-8;
  let k = 0;

  while (out.length < target && k < target * 10) {
    const m = k % 5;
    let q: Question;

    switch (tIdx) {
      case 0: { // Temperature and Heat
        const tc = -20 + (k % 80) * 2.5;
        if (m === 0) {
          const tf = (tc * 9) / 5 + 32;
          const { options, correctAnswer } = buildNumericOptions(tf, [(tc * 5) / 9 + 32, tc + 32, tf + 18, tf - 14], 1, '°F', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Celsius to Fahrenheit', difficulty: 'intermediate', stem: `Convert $${fmt(tc, 1)}^\\circ\\text{C}$ to degrees Fahrenheit.`, options, correctAnswer, explanation: `$T_F = \\frac{9}{5}T_C + 32 = ${fmt(tf, 1)}^\\circ\\text{F}$.` });
        } else if (m === 1) {
          const tk = tc + 273.15;
          q = makeCourseNum(ctx, { subtopic: 'Kelvin Thermodynamic Scale', difficulty: 'intermediate', stem: `Express $${fmt(tc, 1)}^\\circ\\text{C}$ on the absolute Kelvin scale (2 d.p., number only).`, correctAnswer: fmt(tk, 2), explanation: `$T_K = T_C + 273.15 = ${fmt(tk, 2)}\\,\\text{K}$.` });
        } else if (m === 2) {
          const r0 = 100 + (k % 20) * 2;
          const r100 = r0 + 38.5;
          const rx = r0 + 5 + (k % 30) * 1.4;
          const tCalc = ((rx - r0) / (r100 - r0)) * 100;
          const { options, correctAnswer } = buildNumericOptions(tCalc, [tCalc + 10, tCalc * 0.85, (rx / r100) * 100, tCalc - 7], 1, '°C', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Platinum Resistance Thermometer', difficulty: 'advanced', stem: `A platinum thermometer reads $${r0}\\,\\Omega$ at $0^\\circ\\text{C}$, $${fmt(r100, 1)}\\,\\Omega$ at $100^\\circ\\text{C}$, and $${fmt(rx, 1)}\\,\\Omega$ in a furnace. Determine the temperature.`, options, correctAnswer, explanation: `$\\theta = \\frac{R_\\theta - R_0}{R_{100}-R_0}\\times 100^\\circ\\text{C} = ${fmt(tCalc, 1)}^\\circ\\text{C}$.` });
        } else if (m === 3) {
          const facts = [
            { s: 'A temperature interval $\\Delta T$ of $15^\\circ\\text{C}$ equals exactly $15\\,\\text{K}$ AND $27^\\circ\\text{F}$.', t: true, w: 'Kelvin and Celsius share step size ($1:1$), while $\\Delta T_F = \\frac{9}{5}\\Delta T_C = 27^\\circ\\text{F}$.' },
            { s: 'Two bodies in thermal equilibrium with a third body must have equal internal energy.', t: false, w: 'The Zeroth Law guarantees equal **temperature**, not equal internal energy (which depends on mass and heat capacity).' },
            { s: 'At $-40^\\circ\\text{C}$, the Celsius and Fahrenheit scales read the exact same numerical value.', t: true, w: '$\\frac{9}{5}(-40)+32 = -40^\\circ\\text{F}$.' },
            { s: 'Heat is a state function stored inside a thermodynamic system.', t: false, w: 'Heat ($Q$) is energy in transit across a boundary — a path function.' },
          ];
          const f = pick(facts, k);
          q = makeCourseTF(ctx, { subtopic: 'Zeroth Law & Thermometry', difficulty: 'advanced', stem: `True or False (Check #${k + 1}): ${f.s}`, isTrue: f.t, explanation: f.w });
        } else {
          const dtC = 10 + (k % 50) * 1.5;
          q = makeCourseNum(ctx, { subtopic: 'Temperature Interval Conversion', difficulty: 'intermediate', stem: `A furnace cools by $\\Delta T = ${fmt(dtC, 1)}^\\circ\\text{C}$. Enter this temperature drop in $\\Delta T_F$ ($^\\circ\\text{F}$, 1 d.p., number only).`, correctAnswer: fmt(dtC * 1.8, 1), explanation: `$\\Delta T_F = 1.8\\,\\Delta T_C = ${fmt(dtC * 1.8, 1)}^\\circ\\text{F}$.` });
        }
        break;
      }
      case 1: { // Thermal Expansion
        const L0 = 1.2 + (k % 30) * 0.4;
        const alpha = (11 + (k % 12)) * 1e-6;
        const dT = 25 + (k % 35) * 3;
        if (m === 0) {
          const dL = L0 * alpha * dT;
          const { options, correctAnswer } = buildNumericOptions(dL * 1000, [dL * 100, dL * 2000, dL * 500, dL * 1000 + 1.2], 2, 'mm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Linear Thermal Expansion', difficulty: 'intermediate', stem: `A metal rail ($L_0=${fmt(L0, 1)}\\,\\text{m}$, $\\alpha=${fmt(alpha * 1e6, 0)}\\times 10^{-6}\\,\\text{K}^{-1}$) warms by $\\Delta T = ${dT}\\,\\text{K}$. Find its elongation $\\Delta L$.`, options, correctAnswer, explanation: `$\\Delta L = \\alpha L_0 \\Delta T = ${fmt(dL * 1000, 2)}\\,\\text{mm}$.` });
        } else if (m === 1) {
          const E = 200e9;
          const sigMPa = (E * alpha * dT) / 1e6;
          q = makeCourseNum(ctx, { subtopic: 'Thermal Stress in Constrained Rod', difficulty: 'expert', stem: `A rigidly clamped steel bar ($E=200\\,\\text{GPa}$, $\\alpha=${fmt(alpha * 1e6, 0)}\\times 10^{-6}\\,\\text{K}^{-1}$) cools by $${dT}\\,\\text{K}$. Compute the induced thermal stress in $\\text{MPa}$ (1 d.p., number only).`, correctAnswer: fmt(sigMPa, 1), explanation: `$\\sigma = E\\alpha\\Delta T = ${fmt(sigMPa, 1)}\\,\\text{MPa}$.`, formula: '\\sigma = E\\alpha\\Delta T' });
        } else if (m === 2) {
          const V0 = 1.5 + (k % 15) * 0.25; // L
          const gLiq = 9.5e-4;
          const dV = V0 * (gLiq - 3 * alpha) * dT * 1000; // mL apparent
          const { options, correctAnswer } = buildNumericOptions(dV, [V0 * gLiq * dT * 1000, dV * 0.5, dV * 1.4, V0 * 3 * alpha * dT * 1000], 2, 'mL', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Apparent Liquid Overflow', difficulty: 'expert', stem: `A $${fmt(V0, 2)}\\,\\text{L}$ flask ($\\alpha=${fmt(alpha * 1e6, 0)}\\times 10^{-6}\\,\\text{K}^{-1}$) filled with liquid ($\\gamma=9.5\\times 10^{-4}\\,\\text{K}^{-1}$) is heated by $${dT}\\,\\text{K}$. How much liquid **overflows**?`, options, correctAnswer, explanation: `$\\gamma_{\\text{app}} = \\gamma_{\\text{liq}} - 3\\alpha_{\\text{flask}} \\Rightarrow \\Delta V_{\\text{app}} = ${fmt(dV, 2)}\\,\\text{mL}$.` });
        } else if (m === 3) {
          const A0 = 0.5 + (k % 14) * 0.12;
          const dA = A0 * (2 * alpha) * dT * 1e4; // cm2
          const { options, correctAnswer } = buildNumericOptions(dA, [dA * 0.5, dA * 1.5, dA * 2, dA + 2], 2, 'cm²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Superficial (Area) Expansion', difficulty: 'intermediate', stem: `A plate ($A_0=${fmt(A0, 2)}\\,\\text{m}^2$, $\\alpha=${fmt(alpha * 1e6, 0)}\\times 10^{-6}\\,\\text{K}^{-1}$) is heated by $${dT}\\,\\text{K}$. Calculate area increase in $\\text{cm}^2$.`, options, correctAnswer, explanation: `$\\beta = 2\\alpha \\Rightarrow \\Delta A = 2\\alpha A_0\\Delta T = ${fmt(dA, 2)}\\,\\text{cm}^2$.` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Volumetric Coefficient γ = 3α', difficulty: 'intermediate', stem: `An isotropic solid has $\\alpha=${fmt(alpha * 1e6, 1)}\\times 10^{-6}\\,\\text{K}^{-1}$. Enter its volume expansion coefficient $\\gamma$ in units of $10^{-6}\\,\\text{K}^{-1}$ (1 d.p., number only).`, correctAnswer: fmt(3 * alpha * 1e6, 1), explanation: `$\\gamma = 3\\alpha = ${fmt(3 * alpha * 1e6, 1)}\\times 10^{-6}\\,\\text{K}^{-1}$.` });
        }
        break;
      }
      case 2: { // Heat Capacity and Specific Heat Capacity
        const qk = Math.floor(k / 5);
        const mass = 0.5 + (qk % 23) * 0.25;
        const c = 380 + (Math.floor(qk / 3) % 17) * 240;
        const dT = 15 + (Math.floor(qk / 5) % 37) * 2;
        if (m === 0) {
          const Q = mass * c * dT / 1000;
          const { options, correctAnswer } = buildNumericOptions(Q, [Q * 1000, Q * 0.5, Q * 2, c * dT / 1000], 2, 'kJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Sensible Heat Equation', difficulty: 'intermediate', stem: `How much heat raises $${fmt(mass, 2)}\\,\\text{kg}$ of material ($c=${c}\\,\\text{J kg}^{-1}\\text{K}^{-1}$) by $${dT}\\,\\text{K}$?`, options, correctAnswer, explanation: `$Q = mc\\Delta T = ${fmt(Q, 2)}\\,\\text{kJ}$.` });
        } else if (m === 1) {
          const P = 800 + (qk % 19) * 140;
          const tSec = (mass * c * dT) / P;
          q = makeCourseNum(ctx, { subtopic: 'Electrical Heating Time', difficulty: 'advanced', stem: `A $${P}\\,\\text{W}$ heater ($100\\%$ efficient) heats $${fmt(mass, 2)}\\,\\text{kg}$ of fluid ($c=${c}\\,\\text{J kg}^{-1}\\text{K}^{-1}$) by $${dT}\\,\\text{K}$. Find time in $\\text{s}$ (1 d.p., number only).`, correctAnswer: fmt(tSec, 1), explanation: `$t = \\frac{mc\\Delta T}{P} = ${fmt(tSec, 1)}\\,\\text{s}$.` });
        } else if (m === 2) {
          const Ctot = mass * c;
          const { options, correctAnswer } = buildNumericOptions(Ctot, [c, Ctot * 2, Ctot * 0.5, Ctot + 200], 1, 'J/K', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Total Heat Capacity C = mc', difficulty: 'intermediate', stem: `Calculate the total heat capacity $C$ of a $${fmt(mass, 2)}\\,\\text{kg}$ component with $c=${c}\\,\\text{J kg}^{-1}\\text{K}^{-1}$.`, options, correctAnswer, explanation: `$C = mc = ${fmt(Ctot, 1)}\\,\\text{J K}^{-1}$.` });
        } else if (m === 3) {
          const mC = 0.08 + (qk % 19) * 0.025; // kg/s
          const Pflow = mC * 4186 * dT / 1000;
          const { options, correctAnswer } = buildNumericOptions(Pflow, [Pflow * 2, Pflow * 0.5, Pflow + 5, 4.186 * dT], 2, 'kW', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Continuous-Flow Calorimeter Power', difficulty: 'expert', stem: `Water ($c=4186\\,\\text{J kg}^{-1}\\text{K}^{-1}$) flows steadily at $${fmt(mC, 3)}\\,\\text{kg s}^{-1}$ and warms by $${dT}\\,\\text{K}$. Find required thermal power.`, options, correctAnswer, explanation: `$\\dot{Q} = \\dot{m}c\\Delta T = ${fmt(Pflow, 2)}\\,\\text{kW}$.` });
        } else {
          const mW = mass;
          const eqW = (mW * c) / 4186;
          q = makeCourseNum(ctx, { subtopic: 'Water Equivalent of Calorimeter', difficulty: 'advanced', stem: `Compute the water equivalent (kg, 3 d.p., number only) of a calorimeter of mass $${fmt(mW, 2)}\\,\\text{kg}$ and specific heat $${c}\\,\\text{J kg}^{-1}\\text{K}^{-1}$ ($c_w=4186$).`, correctAnswer: fmt(eqW, 3), explanation: `$w = mc/c_w = ${fmt(eqW, 3)}\\,\\text{kg}$.` });
        }
        break;
      }
      case 3: { // Calorimetry (Method of Mixtures)
        const qk = Math.floor(k / 5);
        const m1 = 0.25 + (qk % 17) * 0.07;
        const t1 = 75 + (Math.floor(qk / 3) % 29) * 3;
        const m2 = 0.35 + (Math.floor(qk / 5) % 13) * 0.08;
        const t2 = 15 + (Math.floor(qk / 7) % 19);
        const c1 = 385 + (qk % 11) * 85; // metal
        const c2 = 4186; // water
        const tEq = (m1 * c1 * t1 + m2 * c2 * t2) / (m1 * c1 + m2 * c2);
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(tEq, [(t1 + t2) / 2, tEq + 4.5, tEq - 3.8, tEq * 1.2], 2, '°C', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Method of Mixtures Equilibrium T', difficulty: 'advanced', stem: `A $${fmt(m1, 2)}\\,\\text{kg}$ metal block ($c=${c1}\\,\\text{J kg}^{-1}\\text{K}^{-1}$) at $${t1}^\\circ\\text{C}$ drops into $${fmt(m2, 2)}\\,\\text{kg}$ of water at $${t2}^\\circ\\text{C}$. Find final equilibrium temperature.`, options, correctAnswer, explanation: `$T_f = \\frac{m_1c_1T_1+m_2c_2T_2}{m_1c_1+m_2c_2} = ${fmt(tEq, 2)}^\\circ\\text{C}$.` });
        } else if (m === 1) {
          const cCalc = (m2 * c2 * (tEq - t2)) / (m1 * (t1 - tEq));
          q = makeCourseNum(ctx, { subtopic: 'Unknown Specific Heat Assay', difficulty: 'expert', stem: `When $${fmt(m1, 2)}\\,\\text{kg}$ of an alloy at $${t1}^\\circ\\text{C}$ equilibrates with $${fmt(m2, 2)}\\,\\text{kg}$ of water at $${t2}^\\circ\\text{C}$ to reach $${fmt(tEq, 2)}^\\circ\\text{C}$, compute $c_{\\text{alloy}}$ in $\\text{J kg}^{-1}\\text{K}^{-1}$ (nearest whole number).`, correctAnswer: String(Math.round(cCalc)), explanation: `$c = \\frac{m_w c_w(T_f-T_w)}{m_m(T_m-T_f)} \\approx ${Math.round(cCalc)}\\,\\text{J kg}^{-1}\\text{K}^{-1}$.` });
        } else if (m === 2) {
          const tHotWater = 55 + (Math.floor(qk / 3) % 14) * 3;
          const tMix = (m1 * tHotWater + m2 * t2) / (m1 + m2);
          const { options, correctAnswer } = buildNumericOptions(tMix, [(tHotWater + t2) / 2, tMix + 6, tMix - 5, tMix * 0.85], 2, '°C', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Mixing Equal-Phase Water Masses', difficulty: 'intermediate', stem: `$${fmt(m1, 2)}\\,\\text{kg}$ of water at $${tHotWater}^\\circ\\text{C}$ mixes with $${fmt(m2, 2)}\\,\\text{kg}$ of water at $${t2}^\\circ\\text{C}$. Compute final temperature.`, options, correctAnswer, explanation: `Equal $c$ cancels: $T_f = \\frac{m_1T_1+m_2T_2}{m_1+m_2} = ${fmt(tMix, 2)}^\\circ\\text{C}$.` });
        } else if (m === 3) {
          const Qlost = m1 * c1 * (t1 - tEq) / 1000;
          const { options, correctAnswer } = buildNumericOptions(Qlost, [Qlost * 2, Qlost * 0.5, Qlost * 1000, Qlost + 2], 2, 'kJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Energy Transferred Before Equilibrium', difficulty: 'advanced', stem: `In a metal–water quench ($m=${fmt(m1, 2)}\\,\\text{kg}$, $c=${c1}\\,\\text{J kg}^{-1}\\text{K}^{-1}$, $T_i=${t1}^\\circ\\text{C}$, $T_f=${fmt(tEq, 2)}^\\circ\\text{C}$), find heat lost by the block.`, options, correctAnswer, explanation: `$Q = mc(T_i - T_f) = ${fmt(Qlost, 2)}\\,\\text{kJ}$.` });
        } else {
          const Ccal = 120 + (qk % 23) * 18;
          const tEqC = (m1 * c1 * t1 + (m2 * c2 + Ccal) * t2) / (m1 * c1 + m2 * c2 + Ccal);
          q = makeCourseNum(ctx, { subtopic: 'Calorimeter Heat Capacity Included', difficulty: 'expert', stem: `A $${fmt(m1, 2)}\\,\\text{kg}$ block ($c=${c1}\\,\\text{J kg}^{-1}\\text{K}^{-1}$) at $${t1}^\\circ\\text{C}$ drops into $${fmt(m2, 2)}\\,\\text{kg}$ of water inside a calorimeter ($C_{\\text{cal}}=${Ccal}\\,\\text{J K}^{-1}$) at $${t2}^\\circ\\text{C}$. Compute $T_f$ ($^\\circ\\text{C}$, 2 d.p., number only).`, correctAnswer: fmt(tEqC, 2), explanation: `$T_f = \\frac{m_1c_1T_1+(m_2c_2+C_{\\text{cal}})T_2}{m_1c_1+m_2c_2+C_{\\text{cal}}} = ${fmt(tEqC, 2)}^\\circ\\text{C}$.` });
        }
        break;
      }
      case 4: { // Change of State and Latent Heat
        const qk = Math.floor(k / 5);
        const mIce = 0.2 + (qk % 73) * 0.035;
        const Lf = 334000;
        const Lv = 2260000;
        const cw = 4186;
        if (m === 0) {
          const Q = (mIce * (Lf + cw * 100 + Lv)) / 1e6;
          const { options, correctAnswer } = buildNumericOptions(Q, [(mIce * (Lf + Lv)) / 1e6, (mIce * Lv) / 1e6, Q * 0.5, Q * 1.4], 3, 'MJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Full Ice-to-Steam Energy Budget', difficulty: 'expert', stem: `Calculate total heat required to convert $${fmt(mIce, 3)}\\,\\text{kg}$ of ice at $0^\\circ\\text{C}$ completely into steam at $100^\\circ\\text{C}$ ($L_f=334\\,\\text{kJ/kg}, L_v=2260\\,\\text{kJ/kg}, c_w=4.186\\,\\text{kJ kg}^{-1}\\text{K}^{-1}$).`, options, correctAnswer, explanation: `$Q = m(L_f + c_w\\cdot 100 + L_v) = ${fmt(Q, 3)}\\,\\text{MJ}$.` });
        } else if (m === 1) {
          const mSt = 0.02 + (qk % 67) * 0.008;
          const Qrel = (mSt * Lv) / 1000;
          q = makeCourseNum(ctx, { subtopic: 'Steam Condensation Heat Release', difficulty: 'intermediate', stem: `How much heat in **kJ** (1 d.p., number only) is released when $${fmt(mSt, 3)}\\,\\text{kg}$ of steam condenses at $100^\\circ\\text{C}$?`, correctAnswer: fmt(Qrel, 1), explanation: `$Q = mL_v = ${fmt(Qrel, 1)}\\,\\text{kJ}$.` });
        } else if (m === 2) {
          const mHot = 0.8 + (qk % 23) * 0.12;
          const tHot = 35 + (Math.floor(qk / 5) % 47);
          const qAvail = mHot * cw * tHot;
          const melted = qAvail / Lf;
          const { options, correctAnswer } = buildNumericOptions(melted, [qAvail / Lv, melted * 2, melted * 0.5, mHot], 3, 'kg', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Max Ice Melted by Warm Water', difficulty: 'advanced', stem: `How much ice at $0^\\circ\\text{C}$ can $${fmt(mHot, 2)}\\,\\text{kg}$ of water at $${tHot}^\\circ\\text{C}$ melt before cooling to $0^\\circ\\text{C}$?`, options, correctAnswer, explanation: `$m_{\\text{ice}} = \\frac{m_w c_w T_w}{L_f} = ${fmt(melted, 3)}\\,\\text{kg}$.` });
        } else if (m === 3) {
          const subT = 5 + (Math.floor(qk / 7) % 25);
          const Q = (mIce * (2100 * subT + Lf)) / 1000;
          const { options, correctAnswer } = buildNumericOptions(Q, [(mIce * Lf) / 1000, (mIce * 2100 * subT) / 1000, Q * 1.5, Q * 0.5], 2, 'kJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Sub-Zero Ice Warming + Melting', difficulty: 'advanced', stem: `Calculate heat to turn $${fmt(mIce, 3)}\\,\\text{kg}$ of ice at $-${subT}^\\circ\\text{C}$ ($c_{\\text{ice}}=2100\\,\\text{J kg}^{-1}\\text{K}^{-1}$) into water at $0^\\circ\\text{C}$.`, options, correctAnswer, explanation: `$Q = m(c_{\\text{ice}}\\cdot ${subT} + L_f) = ${fmt(Q, 2)}\\,\\text{kJ}$.` });
        } else {
          q = makeCourseNum(ctx, { subtopic: 'Fusion Latent Heat', difficulty: 'intermediate', stem: `Compute energy (kJ, 1 d.p., number only) needed to melt $${fmt(mIce, 3)}\\,\\text{kg}$ of ice at $0^\\circ\\text{C}$.`, correctAnswer: fmt((mIce * Lf) / 1000, 1), explanation: `$Q = mL_f = ${fmt((mIce * Lf) / 1000, 1)}\\,\\text{kJ}$.` });
        }
        break;
      }
      case 5: { // Heat Transfer (Fourier, Stefan-Boltzmann, Wien)
        const kCond = 0.8 + (k % 12) * 0.4;
        const A = 1.2 + (k % 15) * 0.3;
        const dT = 18 + (k % 30) * 2.5;
        const L = 0.02 + (k % 10) * 0.015;
        if (m === 0) {
          const P = (kCond * A * dT) / L;
          const { options, correctAnswer } = buildNumericOptions(P, [P * 0.5, P * 2, kCond * A * dT, P * 10], 1, 'W', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Fourier's Conduction Law", difficulty: 'intermediate', stem: `A wall ($k=${fmt(kCond, 1)}\\,\\text{W m}^{-1}\\text{K}^{-1}$, $A=${fmt(A, 1)}\\,\\text{m}^2$, thickness $${fmt(L * 100, 1)}\\,\\text{cm}$) spans $\\Delta T=${fmt(dT, 1)}\\,\\text{K}$. Find heat conduction rate.`, options, correctAnswer, explanation: `$\\dot{Q} = \\frac{kA\\Delta T}{L} = ${fmt(P, 1)}\\,\\text{W}$.` });
        } else if (m === 1) {
          const T = 400 + (k % 25) * 45;
          const e = 0.65 + (k % 7) * 0.05;
          const Ar = 0.15 + (k % 10) * 0.08;
          const Prad = e * SIGMA * Ar * Math.pow(T, 4);
          q = makeCourseNum(ctx, { subtopic: 'Stefan–Boltzmann Radiation', difficulty: 'expert', stem: `A hot surface ($e=${fmt(e, 2)}$, $A=${fmt(Ar, 2)}\\,\\text{m}^2$, $T=${T}\\,\\text{K}$) radiates into space. Compute emitted power in $\\text{W}$ (1 d.p., number only).`, correctAnswer: fmt(Prad, 1), explanation: `$P = e\\sigma A T^4 = ${fmt(Prad, 1)}\\,\\text{W}$.`, formula: 'P = e\\sigma A T^4' });
        } else if (m === 2) {
          const T = 2500 + (k % 30) * 180;
          const lamNm = (2.8978e-3 / T) * 1e9;
          const { options, correctAnswer } = buildNumericOptions(lamNm, [lamNm * 2, lamNm * 0.5, lamNm + 120, lamNm - 90], 1, 'nm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Wien's Displacement Law", difficulty: 'advanced', stem: `A star behaves as a blackbody at $T=${T}\\,\\text{K}$. Calculate its peak emission wavelength $\\lambda_{\\max}$ ($b=2.898\\times 10^{-3}\\,\\text{m K}$).`, options, correctAnswer, explanation: `$\\lambda_{\\max} = b/T = ${fmt(lamNm, 1)}\\,\\text{nm}$.` });
        } else if (m === 3) {
          const ratio = Math.pow(1 + (k % 4) * 0.5, 4);
          const { options, correctAnswer } = buildNumericOptions(ratio, [1 + (k % 4) * 0.5, Math.pow(1 + (k % 4) * 0.5, 2), ratio * 2, ratio * 0.5], 2, '×', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'T⁴ Scaling of Radiated Power', difficulty: 'intermediate', stem: `If a blackbody’s absolute temperature increases by factor $${fmt(1 + (k % 4) * 0.5, 1)}$ (Trial #${k + 1}), its total radiated power multiplies by:`, options, correctAnswer, explanation: `$P \\propto T^4 \\Rightarrow$ factor is $(${fmt(1 + (k % 4) * 0.5, 1)})^4 = ${fmt(ratio, 2)}\\times$.` });
        } else {
          const Rth = L / (kCond * A);
          q = makeCourseNum(ctx, { subtopic: 'Thermal Resistance', difficulty: 'advanced', stem: `Calculate the conductive thermal resistance $R_{\\text{th}} = L/(kA)$ (K/W, 4 d.p., number only) for $L=${fmt(L, 3)}\\,\\text{m}$, $k=${fmt(kCond, 1)}$, $A=${fmt(A, 1)}\\,\\text{m}^2$.`, correctAnswer: fmt(Rth, 4), explanation: `$R_{\\text{th}} = ${fmt(Rth, 4)}\\,\\text{K W}^{-1}$.` });
        }
        break;
      }
      case 6: { // Kinetic Theory of Gases
        const qk = Math.floor(k / 5);
        const M = 0.004 + (qk % 17) * 0.003; // kg/mol
        const T = 250 + (qk % 71) * 9;
        const vrms = Math.sqrt((3 * R * T) / M);
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(vrms, [Math.sqrt((2 * R * T) / M), Math.sqrt((R * T) / M), vrms * 0.5, vrms * 1.4], 1, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'RMS Molecular Speed', difficulty: 'advanced', stem: `Calculate $v_{\\text{rms}}$ of gas molecules ($M=${fmt(M * 1000, 0)}\\,\\text{g mol}^{-1}$) at $T=${T}\\,\\text{K}$.`, options, correctAnswer, explanation: `$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = ${fmt(vrms, 1)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 1) {
          const keAvg = 1.5 * 1.38065e-23 * T;
          const ans = `$${fmtSci(keAvg, 2)}\\,\\text{J}$`;
          q = makeCourseMcq(ctx, { subtopic: 'Mean Translational KE per Molecule', difficulty: 'advanced', stem: `Compute average translational kinetic energy per molecule at $T=${T}\\,\\text{K}$ ($k_B=1.381\\times 10^{-23}\\,\\text{J K}^{-1}$).`, options: buildOptions(ans, [`$${fmtSci(keAvg * 2 / 3, 2)}\\,\\text{J}$`, `$${fmtSci(keAvg * 5 / 3, 2)}\\,\\text{J}$`, `$${fmtSci(keAvg * 2, 2)}\\,\\text{J}$`], ctx.rng), correctAnswer: ans, explanation: `$\\langle KE\\rangle = \\frac{3}{2}k_B T = ${fmtSci(keAvg, 2)}\\,\\text{J}$ (independent of molar mass!).` });
        } else if (m === 2) {
          const f = pick([3, 5, 6], qk);
          const uMol = (f / 2) * R * T / 1000;
          q = makeCourseNum(ctx, { subtopic: 'Equipartition Molar Internal Energy', difficulty: 'expert', stem: `An ideal gas has $f=${f}$ active degrees of freedom. Compute its molar internal energy $U_m = \\frac{f}{2}RT$ at $${T}\\,\\text{K}$ in $\\text{kJ mol}^{-1}$ (2 d.p., number only).`, correctAnswer: fmt(uMol, 2), explanation: `$U_m = \\frac{${f}}{2}(8.314)(${T})/1000 = ${fmt(uMol, 2)}\\,\\text{kJ mol}^{-1}$.` });
        } else if (m === 3) {
          const vmp = Math.sqrt((2 * R * T) / M);
          const { options, correctAnswer } = buildNumericOptions(vmp, [vrms, vmp * 1.22, vmp * 0.65, vmp + 100], 1, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Most Probable Speed', difficulty: 'expert', stem: `Calculate the Maxwell–Boltzmann most probable speed $v_{\\text{mp}}$ for $M=${fmt(M * 1000, 0)}\\,\\text{g mol}^{-1}$ at $${T}\\,\\text{K}$.`, options, correctAnswer, explanation: `$v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}} = ${fmt(vmp, 1)}\\,\\text{m s}^{-1}$.` });
        } else {
          const nMol = 1 + (qk % 29) * 0.5;
          const f = pick([3, 5, 6], qk);
          const gamma = 1 + 2 / f;
          q = makeCourseNum(ctx, { subtopic: 'Adiabatic Index & Heat Capacity', difficulty: 'intermediate', stem: `For $${fmt(nMol, 1)}\\,\\text{mol}$ of an ideal gas with $f=${f}$ active degrees of freedom, compute its total constant-volume heat capacity $n C_v$ in $\\text{J K}^{-1}$ (2 d.p., number only; $\\gamma = ${fmt(gamma, 3)}$).`, correctAnswer: fmt(nMol * (f / 2) * R, 2), explanation: `$C_v = \\frac{f}{2}R \\Rightarrow nC_v = ${fmt(nMol * (f / 2) * R, 2)}\\,\\text{J K}^{-1}$.` });
        }
        break;
      }
      case 7: { // Gas Laws
        const n = 1.2 + (k % 15) * 0.4;
        const T = 260 + (k % 28) * 14;
        const V = (5 + (k % 20) * 1.5) / 1000; // m3
        if (m === 0) {
          const P = (n * R * T) / V / 1000; // kPa
          const { options, correctAnswer } = buildNumericOptions(P, [P / 1000, P * 2, P * 0.5, P + 50], 1, 'kPa', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Ideal Gas Equation (SI)', difficulty: 'intermediate', stem: `Compute the pressure of $${fmt(n, 1)}\\,\\text{mol}$ of ideal gas occupying $${fmt(V * 1000, 1)}\\,\\text{L}$ at $${T}\\,\\text{K}$.`, options, correctAnswer, explanation: `$P = nRT/V = ${fmt(P, 1)}\\,\\text{kPa}$.` });
        } else if (m === 1) {
          const p1 = 100 + (k % 20) * 15;
          const v1 = 4 + (k % 10);
          const v2 = v1 * (1.2 + (k % 5) * 0.3);
          const t2 = T + 45;
          const p2 = (p1 * v1 * t2) / (T * v2);
          q = makeCourseNum(ctx, { subtopic: 'Combined Gas Law', difficulty: 'advanced', stem: `A fixed gas moves from $(${p1}\\,\\text{kPa}, ${v1}\\,\\text{L}, ${T}\\,\\text{K})$ to $(P_2, ${fmt(v2, 2)}\\,\\text{L}, ${t2}\\,\\text{K})$. Find $P_2$ in $\\text{kPa}$ (1 d.p., number only).`, correctAnswer: fmt(p2, 1), explanation: `$P_2 = P_1(V_1/V_2)(T_2/T_1) = ${fmt(p2, 1)}\\,\\text{kPa}$.` });
        } else if (m === 2) {
          const p1 = 120 + (k % 15) * 20;
          const v1 = 3 + (k % 8);
          const v2 = 5 + (k % 12);
          const p2 = (p1 * v1) / v2;
          const { options, correctAnswer } = buildNumericOptions(p2, [(p1 * v2) / v1, p1, p2 * 0.5, p2 * 1.5], 1, 'kPa', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Boyle's Law Isothermal Compression", difficulty: 'intermediate', stem: `At constant $T$, gas at $${p1}\\,\\text{kPa}$ and $${v1}\\,\\text{L}$ changes volume to $${v2}\\,\\text{L}$. Find new pressure.`, options, correctAnswer, explanation: `$P_2 = P_1 V_1 / V_2 = ${fmt(p2, 1)}\\,\\text{kPa}$.` });
        } else if (m === 3) {
          const p1 = 150 + (k % 20) * 10;
          const r = 1.5 + (k % 6) * 0.4;
          const p2 = p1 * Math.pow(r, 1.4);
          const { options, correctAnswer } = buildNumericOptions(p2, [p1 * r, p2 * 1.4, p2 * 0.6, p1 * Math.pow(r, 1.67)], 1, 'kPa', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Adiabatic Compression (γ=1.4)', difficulty: 'expert', stem: `Diatomic ideal gas ($\\gamma=1.4$) at $${p1}\\,\\text{kPa}$ is compressed adiabatically to $1/${fmt(r, 1)}$ of its volume. Find final pressure.`, options, correctAnswer, explanation: `$P_2 = P_1(V_1/V_2)^\\gamma = ${p1}(${fmt(r, 1)})^{1.4} = ${fmt(p2, 1)}\\,\\text{kPa}$.` });
        } else {
          const v1 = 2 + (k % 12);
          const t2 = T + 30 + (k % 50);
          q = makeCourseNum(ctx, { subtopic: "Charles's Law Isobaric Expansion", difficulty: 'intermediate', stem: `At constant pressure, $${v1}\\,\\text{L}$ of gas at $${T}\\,\\text{K}$ is heated to $${t2}\\,\\text{K}$. Find new volume in $\\text{L}$ (2 d.p., number only).`, correctAnswer: fmt(v1 * (t2 / T), 2), explanation: `$V_2 = V_1(T_2/T_1) = ${fmt(v1 * (t2 / T), 2)}\\,\\text{L}$.` });
        }
        break;
      }
      case 8: { // Thermodynamics (Work done in processes)
        const qk = Math.floor(k / 5);
        const n = 1.0 + (qk % 13) * 0.3;
        const T = 290 + (Math.floor(qk / 3) % 29) * 14;
        const ratio = 1.5 + (Math.floor(qk / 5) % 17) * 0.25;
        if (m === 0) {
          const W = n * R * T * Math.log(ratio) / 1000;
          const { options, correctAnswer } = buildNumericOptions(W, [W / Math.LN10, W * 2, W * 0.5, n * R * T / 1000], 2, 'kJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Isothermal Expansion Work', difficulty: 'advanced', stem: `$${fmt(n, 2)}\\,\\text{mol}$ of ideal gas expands isothermally at $${T}\\,\\text{K}$ by volume ratio $V_2/V_1=${fmt(ratio, 2)}$. Calculate work done by the gas.`, options, correctAnswer, explanation: `$W = nRT\\ln(V_2/V_1) = ${fmt(W, 2)}\\,\\text{kJ}$.`, formula: 'W = nRT\\ln(V_2/V_1)' });
        } else if (m === 1) {
          const P = 120 + (qk % 23) * 15; // kPa
          const dV = 0.02 + (Math.floor(qk / 7) % 17) * 0.012; // m3
          q = makeCourseNum(ctx, { subtopic: 'Isobaric Expansion Work', difficulty: 'intermediate', stem: `Gas expands isobarically at $${P}\\,\\text{kPa}$ by $\\Delta V = ${fmt(dV, 3)}\\,\\text{m}^3$. Compute work done in $\\text{kJ}$ (2 d.p., number only).`, correctAnswer: fmt(P * dV, 2), explanation: `$W = P\\Delta V = ${fmt(P * dV, 2)}\\,\\text{kJ}$.` });
        } else if (m === 2) {
          const ans = 'Zero (0 J), because dV = 0';
          q = makeCourseMcq(ctx, { subtopic: 'Isochoric Work Trap', difficulty: 'intermediate', stem: `A rigid steel cylinder ($V$ constant) containing $${fmt(n, 2)}\\,\\text{mol}$ of gas is heated from $${T}\\,\\text{K}$ to $${T + 120}\\,\\text{K}$. How much boundary work is done?`, options: buildOptions(ans, [`$${fmt(n * R * 120 / 1000, 2)}\\,\\text{kJ}$`, `$${fmt(1.5 * n * R * 120 / 1000, 2)}\\,\\text{kJ}$`, `$${fmt(2.5 * n * R * 120 / 1000, 2)}\\,\\text{kJ}$`], ctx.rng), correctAnswer: ans, explanation: `Isochoric process has $\\Delta V = 0 \\Rightarrow W = \\int P\\,dV = 0$.` });
        } else if (m === 3) {
          const pA = 100 + (qk % 19) * 15;
          const pB = pA + 80 + (Math.floor(qk / 3) % 11) * 20;
          const vA = 0.02 + (Math.floor(qk / 7) % 9) * 0.01;
          const vB = vA + 0.04;
          const Wcyc = (pB - pA) * (vB - vA);
          const { options, correctAnswer } = buildNumericOptions(Wcyc, [Wcyc * 0.5, Wcyc * 2, pB * vB, Wcyc + 2], 2, 'kJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Cyclic PV Indicator Diagram Area', difficulty: 'expert', stem: `A clockwise rectangular cycle spans $P \\in [${pA}, ${pB}]\\,\\text{kPa}$ and $V \\in [${fmt(vA, 2)}, ${fmt(vB, 2)}]\\,\\text{m}^3$. Calculate net work output per cycle.`, options, correctAnswer, explanation: `Enclosed rectangle area $= \\Delta P\\cdot\\Delta V = ${fmt(Wcyc, 2)}\\,\\text{kJ}$.` });
        } else {
          const dT = 20 + (qk % 71);
          q = makeCourseNum(ctx, { subtopic: 'Mayer Relation (Cp - Cv = R)', difficulty: 'intermediate', stem: `If a gas has $C_v = 20.8\\,\\text{J mol}^{-1}\\text{K}^{-1}$, compute $C_p \\Delta T$ for $1\\,\\text{mol}$ warmed by $${dT}\\,\\text{K}$ (J, 1 d.p., number only).`, correctAnswer: fmt((20.8 + R) * dT, 1), explanation: `$C_p = C_v + R = 29.114\\,\\text{J mol}^{-1}\\text{K}^{-1}$; multiply by $${dT}\\,\\text{K}$.` });
        }
        break;
      }
      case 9: { // First Law of Thermodynamics
        const qk = Math.floor(k / 5);
        const Q = 400 + (qk % 67) * 25;
        const W = 150 + (Math.floor(qk / 3) % 53) * 18;
        if (m === 0) {
          const dU = Q - W;
          const { options, correctAnswer } = buildNumericOptions(dU, [Q + W, W - Q, -dU, dU + 100], 0, 'J', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'First Law Energy Conservation', difficulty: 'intermediate', stem: `A gas absorbs $${Q}\\,\\text{J}$ of heat while doing $${W}\\,\\text{J}$ of expansion work on the surroundings. Calculate $\\Delta U$.`, options, correctAnswer, explanation: `$\\Delta U = Q - W = ${Q} - ${W} = ${dU}\\,\\text{J}$.` });
        } else if (m === 1) {
          const dU = -W;
          q = makeCourseNum(ctx, { subtopic: 'Adiabatic Process Sign Convention', difficulty: 'advanced', stem: `During an adiabatic expansion ($Q=0$), a gas does $${W}\\,\\text{J}$ of work. Enter $\\Delta U$ in $\\text{J}$ (include sign, integer only).`, correctAnswer: String(dU), explanation: `$\\Delta U = 0 - W = -${W}\\,\\text{J}$ (gas cools).` });
        } else if (m === 2) {
          const Wcyc = 150 + (qk % 61) * 15;
          const { options, correctAnswer } = buildNumericOptions(Wcyc, [0, -Wcyc, Wcyc * 2, Wcyc * 0.5], 0, 'J', ctx.rng, true);
          q = makeCourseMcq(ctx, { subtopic: 'Complete Cyclic First Law', difficulty: 'intermediate', stem: `After completing a closed thermodynamic cycle, a gas performs $${Wcyc}\\,\\text{J}$ of net work. What is net heat absorbed $Q_{\\text{net}}$?`, options, correctAnswer, explanation: `Over a cycle $\\Delta U = 0 \\Rightarrow Q_{\\text{net}} = W_{\\text{net}} = ${Wcyc}\\,\\text{J}$.` });
        } else if (m === 3) {
          const n = 1.5 + (qk % 13) * 0.25;
          const dT = 20 + (Math.floor(qk / 5) % 41);
          const dU = 1.5 * n * R * dT;
          const { options, correctAnswer } = buildNumericOptions(dU / 1000, [(2.5 * n * R * dT) / 1000, (n * R * dT) / 1000, dU / 500, dU / 2000], 2, 'kJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Monatomic ΔU Independent of Path', difficulty: 'expert', stem: `A monatomic ideal gas ($${fmt(n, 2)}\\,\\text{mol}$) heats by $\\Delta T=${dT}\\,\\text{K}$ along an arbitrary polytropic path. Calculate $\\Delta U$.`, options, correctAnswer, explanation: `Internal energy is a state function: $\\Delta U = nC_v\\Delta T = \\frac{3}{2}nR\\Delta T = ${fmt(dU / 1000, 2)}\\,\\text{kJ}$.` });
        } else {
          const dU = Q - (-W);
          q = makeCourseNum(ctx, { subtopic: 'Compression Work Sign Trap', difficulty: 'advanced', stem: `A system **absorbs** $${Q}\\,\\text{J}$ of heat while $${W}\\,\\text{J}$ of work is done **ON** the system. Compute $\\Delta U$ in $\\text{J}$ (integer only).`, correctAnswer: String(dU), explanation: `Work done ON gas means $W_{\\text{by}} = -${W}\\,\\text{J}$. So $\\Delta U = Q - (-W) = ${dU}\\,\\text{J}$.` });
        }
        break;
      }
      case 10: { // Second Law of Thermodynamics
        const Tc = 250 + (k % 18) * 15;
        const Th = Tc + 180 + (k % 25) * 20;
        const eta = (1 - Tc / Th) * 100;
        if (m === 0) {
          const { options, correctAnswer } = buildNumericOptions(eta, [(Tc / Th) * 100, eta * 0.5, Math.min(99, eta + 15), (1 - (Tc - 273) / (Th - 273)) * 100], 1, '%', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Carnot Engine Efficiency', difficulty: 'intermediate', stem: `A Carnot heat engine operates between $${Th}\\,\\text{K}$ and $${Tc}\\,\\text{K}$. Calculate its maximum possible thermal efficiency.`, options, correctAnswer, explanation: `$\\eta = \\left(1 - \\frac{T_c}{T_h}\\right)\\times 100\\% = ${fmt(eta, 1)}\\%$.` });
        } else if (m === 1) {
          const copRef = Tc / (Th - Tc);
          q = makeCourseNum(ctx, { subtopic: 'Carnot Refrigerator COP', difficulty: 'expert', stem: `Calculate the ideal **COP** of a Carnot refrigerator operating between $T_c=${Tc}\\,\\text{K}$ and $T_h=${Th}\\,\\text{K}$ (2 d.p., number only).`, correctAnswer: fmt(copRef, 2), explanation: `$\\text{COP}_{\\text{ref}} = \\frac{T_c}{T_h - T_c} = ${fmt(copRef, 2)}$.` });
        } else if (m === 2) {
          const copHP = Th / (Th - Tc);
          const { options, correctAnswer } = buildNumericOptions(copHP, [Tc / (Th - Tc), copHP + 2, copHP * 0.5, Th / Tc], 2, '', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Carnot Heat Pump COP', difficulty: 'expert', stem: `Calculate the maximum coefficient of performance of a **heat pump** warming a room at $${Th}\\,\\text{K}$ from outdoors at $${Tc}\\,\\text{K}$.`, options, correctAnswer, explanation: `$\\text{COP}_{\\text{HP}} = \\frac{T_h}{T_h - T_c} = ${fmt(copHP, 2)}$ (equals $\\text{COP}_{\\text{ref}}+1$).` });
        } else if (m === 3) {
          const Qh = 800 + (k % 20) * 100;
          const Wout = Qh * (eta / 100);
          const { options, correctAnswer } = buildNumericOptions(Wout, [Qh - Wout, Qh, Wout * 0.5, Wout * 1.4], 1, 'kJ', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Carnot Work Output', difficulty: 'advanced', stem: `A Carnot engine ($T_h=${Th}\\,\\text{K}, T_c=${Tc}\\,\\text{K}$) absorbs $${Qh}\\,\\text{kJ}$ from the hot reservoir. Find maximum work output.`, options, correctAnswer, explanation: `$W = \\eta Q_h = ${fmt(Wout, 1)}\\,\\text{kJ}$.` });
        } else {
          const Qh = 600 + (k % 15) * 80;
          q = makeCourseNum(ctx, { subtopic: 'Rejected Heat Qc', difficulty: 'intermediate', stem: `A Carnot engine receives $${Qh}\\,\\text{kJ}$ at $${Th}\\,\\text{K}$ and rejects $Q_c$ at $${Tc}\\,\\text{K}$. Enter $Q_c$ in $\\text{kJ}$ (1 d.p., number only).`, correctAnswer: fmt(Qh * (Tc / Th), 1), explanation: `$Q_c = Q_h(T_c/T_h) = ${fmt(Qh * (Tc / Th), 1)}\\,\\text{kJ}$.` });
        }
        break;
      }
      case 11: { // Entropy
        const qk = Math.floor(k / 5);
        const T1 = 270 + (qk % 29) * 11;
        const T2 = T1 + 80 + (Math.floor(qk / 3) % 23) * 9;
        const Q = 450 + (Math.floor(qk / 5) % 37) * 40;
        if (m === 0) {
          const dS = Q / T1;
          const { options, correctAnswer } = buildNumericOptions(dS, [Q / T2, Q * T1, dS * 2, dS * 0.5], 2, 'J/K', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Isothermal Entropy Change', difficulty: 'intermediate', stem: `Compute $\\Delta S$ when $${Q}\\,\\text{J}$ of heat enters a large reservoir isothermally at $${T1}\\,\\text{K}$.`, options, correctAnswer, explanation: `$\\Delta S = Q_{\\text{rev}}/T = ${fmt(dS, 2)}\\,\\text{J K}^{-1}$.` });
        } else if (m === 1) {
          const dSuniv = Q * (1 / T1 - 1 / T2);
          q = makeCourseNum(ctx, { subtopic: 'Total Universe Entropy Generation', difficulty: 'expert', stem: `$${Q}\\,\\text{J}$ conducts irreversibly from a reservoir at $${T2}\\,\\text{K}$ to one at $${T1}\\,\\text{K}$. Compute $\\Delta S_{\\text{univ}}$ in $\\text{J K}^{-1}$ (3 d.p., number only).`, correctAnswer: fmt(dSuniv, 3), explanation: `$\\Delta S_{\\text{univ}} = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right) = ${fmt(dSuniv, 3)}\\,\\text{J K}^{-1} > 0$.` });
        } else if (m === 2) {
          const n = 1 + (qk % 13) * 0.4;
          const ratio = 1.6 + (Math.floor(qk / 7) % 17) * 0.35;
          const dS = n * R * Math.log(ratio);
          const { options, correctAnswer } = buildNumericOptions(dS, [dS / Math.LN10, -dS, dS * 2, n * R * ratio], 2, 'J/K', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Free / Isothermal Expansion Entropy', difficulty: 'advanced', stem: `$${fmt(n, 1)}\\,\\text{mol}$ of ideal gas expands to $${fmt(ratio, 2)}$ times its initial volume at constant $T$. Calculate $\\Delta S$.`, options, correctAnswer, explanation: `$\\Delta S = nR\\ln(V_2/V_1) = ${fmt(dS, 2)}\\,\\text{J K}^{-1}$.` });
        } else if (m === 3) {
          const mIce = 0.25 + (qk % 67) * 0.04;
          const dS = (mIce * 334000) / 273.15;
          const { options, correctAnswer } = buildNumericOptions(dS, [dS * 0.5, dS * 2, mIce * 334, dS + 100], 1, 'J/K', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Entropy of Fusion', difficulty: 'advanced', stem: `Calculate $\\Delta S$ when $${fmt(mIce, 2)}\\,\\text{kg}$ of ice melts reversibly at $0^\\circ\\text{C}$ ($L_f=334\\,\\text{kJ kg}^{-1}$).`, options, correctAnswer, explanation: `$\\Delta S = \\frac{mL_f}{273.15} = ${fmt(dS, 1)}\\,\\text{J K}^{-1}$.` });
        } else {
          const mW = 0.5 + (qk % 19) * 0.2;
          q = makeCourseNum(ctx, { subtopic: 'Sensible Heating Entropy', difficulty: 'expert', stem: `Calculate $\\Delta S$ (J/K, 1 d.p., number only) when $${fmt(mW, 1)}\\,\\text{kg}$ of water ($c=4186$) warms reversibly from $${T1}\\,\\text{K}$ to $${T2}\\,\\text{K}$.`, correctAnswer: fmt(mW * 4186 * Math.log(T2 / T1), 1), explanation: `$\\Delta S = mc\\ln(T_2/T_1) = ${fmt(mW * 4186 * Math.log(T2 / T1), 1)}\\,\\text{J K}^{-1}$.` });
        }
        break;
      }
      case 12: { // Simple Harmonic Motion (PHY 103 perspective: energy partition, phase)
        const A = 0.06 + (k % 14) * 0.015;
        const w = 3 + (k % 12) * 0.8;
        if (m === 0) {
          const frac = Number((0.2 + (k % 7) * 0.1).toFixed(2));
          const keFrac = (1 - frac * frac) * 100;
          const { options, correctAnswer } = buildNumericOptions(keFrac, [frac * frac * 100, (1 - frac) * 100, 50, keFrac * 0.5], 1, '%', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Energy Partition in SHM', difficulty: 'advanced', stem: `At displacement $x = ${frac.toFixed(2)}A$, what **percentage** of a harmonic oscillator’s total energy is kinetic?`, options, correctAnswer, explanation: `$KE/E = 1 - (x/A)^2 = 1 - (${frac.toFixed(2)})^2 = ${fmt(keFrac, 1)}\\%$.` });
        } else if (m === 1) {
          const vX = w * Math.sqrt(A * A - (0.5 * A) ** 2);
          q = makeCourseNum(ctx, { subtopic: 'Speed at Displacement x = A/2', difficulty: 'advanced', stem: `An SHM oscillator has $A=${fmt(A, 3)}\\,\\text{m}$ and $\\omega=${fmt(w, 1)}\\,\\text{rad s}^{-1}$. Compute its speed at $x = A/2$ ($\\text{m s}^{-1}$, 3 d.p., number only).`, correctAnswer: fmt(vX, 3), explanation: `$v = \\omega\\sqrt{A^2 - x^2} = \\frac{\\sqrt{3}}{2}\\omega A = ${fmt(vX, 3)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const freq = w / (2 * Math.PI);
          const { options, correctAnswer } = buildNumericOptions(freq, [w, 2 * Math.PI / w, freq * 2, freq * 0.5], 3, 'Hz', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Angular to Linear Frequency', difficulty: 'intermediate', stem: `Given $x(t) = ${fmt(A, 3)}\\cos(${fmt(w, 1)}t)$, determine the oscillation frequency $f$.`, options, correctAnswer, explanation: `$f = \\omega/(2\\pi) = ${fmt(freq, 3)}\\,\\text{Hz}$.` });
        } else if (m === 3) {
          const ans = '$x = \\pm A / \\sqrt{2}$';
          q = makeCourseMcq(ctx, { subtopic: 'Equal KE and PE Position', difficulty: 'intermediate', stem: `At what displacement $|x|$ does kinetic energy equal potential energy in SHM (Case #${k + 1}, $A=${fmt(A, 3)}\\,\\text{m}$)?`, options: buildOptions(ans, ['$x = \\pm A/2$', '$x = \\pm A/4$', '$x = \\pm 0.866A$'], ctx.rng), correctAnswer: ans, explanation: `$\\frac{1}{2}kx^2 = \\frac{1}{4}kA^2 \\Rightarrow |x| = A/\\sqrt{2} = ${fmt(A / Math.SQRT2, 3)}\\,\\text{m}$.` });
        } else {
          const f0 = 200 + (k % 25) * 18;
          q = makeCourseNum(ctx, { subtopic: 'Resonance Peak Condition', difficulty: 'intermediate', stem: `An undamped system has natural frequency $${f0}\\,\\text{Hz}$ (Trial #${k + 1}). At what driving frequency (Hz, integer) does maximum amplitude resonance occur?`, correctAnswer: String(f0), explanation: `Maximum energy transfer (resonance) occurs when $f_{\\text{drive}} = f_0 = ${f0}\\,\\text{Hz}$.` });
        }
        break;
      }
      case 13: { // Wave Motion
        const qk = Math.floor(k / 5);
        const Tten = 40 + (qk % 23) * 11;
        const mu = 0.002 + (Math.floor(qk / 3) % 17) * 0.0012;
        const kw = 1.5 + (Math.floor(qk / 5) % 13) * 0.45;
        const om = 20 + (Math.floor(qk / 7) % 19) * 7;
        if (m === 0) {
          const v = Math.sqrt(Tten / mu);
          const { options, correctAnswer } = buildNumericOptions(v, [Tten / mu, v * 0.5, v * 2, Math.sqrt(mu / Tten)], 1, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Transverse Wave Speed on String', difficulty: 'advanced', stem: `A wire of linear mass density $${fmt(mu * 1000, 1)}\\,\\text{g m}^{-1}$ carries tension $${Tten}\\,\\text{N}$. Calculate transverse wave speed.`, options, correctAnswer, explanation: `$v = \\sqrt{T/\\mu} = ${fmt(v, 1)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 1) {
          const v = om / kw;
          q = makeCourseNum(ctx, { subtopic: 'Wave Equation Speed (ω/k)', difficulty: 'intermediate', stem: `A progressive wave satisfies $y(x,t) = 0.04\\sin(${fmt(kw, 2)}x - ${om}t)$ (SI). Compute its wave speed in $\\text{m s}^{-1}$ (2 d.p., number only).`, correctAnswer: fmt(v, 2), explanation: `$v = \\omega/k = ${om}/${fmt(kw, 2)} = ${fmt(v, 2)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const lam = (2 * Math.PI) / kw;
          const { options, correctAnswer } = buildNumericOptions(lam, [kw / (2 * Math.PI), lam * 0.5, lam * 2, 1 / kw], 2, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Wavelength from Wave Number', difficulty: 'intermediate', stem: `From $y = A\\sin(${fmt(kw, 2)}x - ${om}t)$, determine the wavelength $\\lambda$.`, options, correctAnswer, explanation: `$\\lambda = 2\\pi/k = ${fmt(lam, 2)}\\,\\text{m}$.` });
        } else if (m === 3) {
          const vPmax = 0.04 * om;
          const { options, correctAnswer } = buildNumericOptions(vPmax, [om / kw, vPmax * 0.5, vPmax * 2, om], 2, 'm/s', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Max Transverse Particle Speed', difficulty: 'expert', stem: `For $y = 0.04\\sin(${fmt(kw, 2)}x - ${om}t)$, calculate **maximum particle speed** (distinct from wave speed!).`, options, correctAnswer, explanation: `$v_{y,\\max} = A\\omega = 0.04(${om}) = ${fmt(vPmax, 2)}\\,\\text{m s}^{-1}$.` });
        } else {
          const omF = 18 + (qk % 67) * 5;
          const f = omF / (2 * Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Wave Frequency', difficulty: 'intermediate', stem: `Compute wave frequency $f$ (Hz, 2 d.p., number only) for $\\omega = ${omF}\\,\\text{rad s}^{-1}$.`, correctAnswer: fmt(f, 2), explanation: `$f = \\omega/(2\\pi) = ${fmt(f, 2)}\\,\\text{Hz}$.` });
        }
        break;
      }
      case 14: { // Properties of Waves (Inverse square, Malus, Intensity ∝ A²)
        const I0 = 12 + (k % 25) * 4;
        const r1 = 2 + (k % 10);
        const r2 = r1 * (1.5 + (k % 5) * 0.5);
        const ang = 15 + (k % 65);
        if (m === 0) {
          const I2 = I0 * (r1 / r2) ** 2;
          const { options, correctAnswer } = buildNumericOptions(I2, [I0 * (r1 / r2), I0 * (r2 / r1) ** 2, I2 * 0.5, I2 * 2], 2, 'W/m²', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Inverse-Square Intensity Law', difficulty: 'intermediate', stem: `A spherical wave has intensity $${I0}\\,\\text{W m}^{-2}$ at $r_1=${r1}\\,\\text{m}$. Find intensity at $r_2=${fmt(r2, 1)}\\,\\text{m}$.`, options, correctAnswer, explanation: `$I_2 = I_1(r_1/r_2)^2 = ${fmt(I2, 2)}\\,\\text{W m}^{-2}$.` });
        } else if (m === 1) {
          const Itr = I0 * Math.cos(ang * Math.PI / 180) ** 2;
          q = makeCourseNum(ctx, { subtopic: "Malus's Law Polarization", difficulty: 'advanced', stem: `Polarized light ($I_0=${I0}\\,\\text{W m}^{-2}$) strikes an analyzer rotated $${ang}^\\circ$ from its axis. Compute transmitted intensity in $\\text{W m}^{-2}$ (2 d.p., number only).`, correctAnswer: fmt(Itr, 2), explanation: `$I = I_0\\cos^2\\theta = ${fmt(Itr, 2)}\\,\\text{W m}^{-2}$.` });
        } else if (m === 2) {
          const aFac = 2 + (k % 5);
          const { options, correctAnswer } = buildNumericOptions(aFac * aFac, [aFac, aFac * 2, aFac * aFac * 2, aFac * 3], 0, '×', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Intensity–Amplitude Square Law', difficulty: 'intermediate', stem: `If wave amplitude multiplies by $${aFac}$ at fixed frequency (Case #${k + 1}), its intensity multiplies by:`, options, correctAnswer, explanation: `$I \\propto A^2 \\Rightarrow ${aFac}^2 = ${aFac * aFac}\\times$.` });
        } else if (m === 3) {
          const dPhi = (2 * Math.PI * (0.1 + (k % 12) * 0.08));
          const { options, correctAnswer } = buildNumericOptions(dPhi, [dPhi / 2, dPhi * 2, dPhi / Math.PI, dPhi + 1], 2, 'rad', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Phase–Path Difference Relation', difficulty: 'advanced', stem: `Two points along a wave are separated by $${fmt(0.1 + (k % 12) * 0.08, 2)}\\lambda$. Find their phase difference in radians.`, options, correctAnswer, explanation: `$\\Delta\\phi = 2\\pi(\\Delta x/\\lambda) = ${fmt(dPhi, 2)}\\,\\text{rad}$.` });
        } else {
          const Iun = I0 * 0.5 * Math.cos(ang * Math.PI / 180) ** 2;
          q = makeCourseNum(ctx, { subtopic: 'Unpolarized Light Through Two Polaroids', difficulty: 'expert', stem: `**Unpolarized** light ($I_0=${I0}\\,\\text{W m}^{-2}$) traverses two polaroids tilted $${ang}^\\circ$ apart. Compute final intensity ($\\text{W m}^{-2}$, 2 d.p., number only).`, correctAnswer: fmt(Iun, 2), explanation: `First polaroid halves intensity to $I_0/2$; second applies $\\cos^2\\theta$: $I = 0.5 I_0\\cos^2(${ang}^\\circ) = ${fmt(Iun, 2)}\\,\\text{W m}^{-2}$.` });
        }
        break;
      }
      case 15: { // Sound Waves
        const I = Math.pow(10, -8 + (k % 10) * 0.65);
        const f1 = 240 + (k % 30) * 6;
        const f2 = f1 + 2 + (k % 8);
        const tc = 5 + (k % 35);
        if (m === 0) {
          const beta = 10 * Math.log10(I / 1e-12);
          const { options, correctAnswer } = buildNumericOptions(beta, [beta + 10, beta - 10, beta * 0.5, 20 * Math.log10(I / 1e-12)], 1, 'dB', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Sound Intensity Level (dB)', difficulty: 'advanced', stem: `Calculate the sound level $\\beta$ in decibels for intensity $I = ${fmtSci(I, 2)}\\,\\text{W m}^{-2}$ ($I_0 = 10^{-12}\\,\\text{W m}^{-2}$).`, options, correctAnswer, explanation: `$\\beta = 10\\log_{10}(I/I_0) = ${fmt(beta, 1)}\\,\\text{dB}$.` });
        } else if (m === 1) {
          const vAir = 331.3 + 0.606 * tc;
          q = makeCourseNum(ctx, { subtopic: 'Speed of Sound vs Temperature', difficulty: 'intermediate', stem: `Estimate the speed of sound in dry air at $${tc}^\\circ\\text{C}$ using $v = 331.3 + 0.606T_C$ (m/s, 1 d.p., number only).`, correctAnswer: fmt(vAir, 1), explanation: `$v = 331.3 + 0.606(${tc}) = ${fmt(vAir, 1)}\\,\\text{m s}^{-1}$.` });
        } else if (m === 2) {
          const fb = Math.abs(f2 - f1);
          const { options, correctAnswer } = buildNumericOptions(fb, [f1 + f2, (f1 + f2) / 2, fb * 2, fb + 3], 0, 'Hz', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Acoustic Beat Frequency', difficulty: 'intermediate', stem: `Tuning forks of $${f1}\\,\\text{Hz}$ and $${f2}\\,\\text{Hz}$ sound together. What beat frequency is heard?`, options, correctAnswer, explanation: `$f_{\\text{beat}} = |f_2 - f_1| = ${fb}\\,\\text{Hz}$.` });
        } else if (m === 3) {
          const dB = 10 + (k % 5) * 10;
          const mult = Math.pow(10, dB / 10);
          const { options, correctAnswer } = buildNumericOptions(mult, [dB, Math.pow(2, dB / 10), mult * 10, mult / 10], 0, '×', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Decibel Logarithmic Scaling', difficulty: 'advanced', stem: `A sound level rises by **+${dB} dB** (Scenario #${k + 1}). By what factor does its acoustic **intensity** multiply?`, options, correctAnswer, explanation: `$I_2/I_1 = 10^{\\Delta\\beta/10} = 10^{${dB / 10}} = ${mult}\\times$.` });
        } else {
          const lam = 343 / f1;
          q = makeCourseNum(ctx, { subtopic: 'Sound Wavelength in Air', difficulty: 'intermediate', stem: `Compute wavelength (m, 3 d.p., number only) of a $${f1}\\,\\text{Hz}$ note in air ($v=343\\,\\text{m s}^{-1}$).`, correctAnswer: fmt(lam, 3), explanation: `$\\lambda = v/f = 343/${f1} = ${fmt(lam, 3)}\\,\\text{m}$.` });
        }
        break;
      }
      case 16: { // Reflection and Refraction of Waves
        const qk = Math.floor(k / 5);
        const n1 = 1.28 + (qk % 67) * 0.01;
        const n2 = 1.0;
        const th1 = 15 + (Math.floor(qk / 3) % 47);
        if (m === 0) {
          const th2 = Math.asin(Math.sin(th1 * Math.PI / 180) / n1) * (180 / Math.PI);
          const { options, correctAnswer } = buildNumericOptions(th2, [th1, th1 * n1, th2 * 1.4, th2 * 0.6], 1, '°', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Snell's Law Refraction", difficulty: 'intermediate', stem: `Light passes from air ($n=1.00$) into glass ($n=${fmt(n1, 2)}$) at incidence angle $${th1}^\\circ$. Find the refracted angle.`, options, correctAnswer, explanation: `$\\sin\\theta_2 = \\sin(${th1}^\\circ)/${fmt(n1, 2)} \\Rightarrow \\theta_2 = ${fmt(th2, 1)}^\\circ$.` });
        } else if (m === 1) {
          const thC = Math.asin(n2 / n1) * (180 / Math.PI);
          q = makeCourseNum(ctx, { subtopic: 'Critical Angle (TIR)', difficulty: 'advanced', stem: `Compute the critical angle for total internal reflection from medium $n=${fmt(n1, 2)}$ into air ($n=1.00$) in degrees (1 d.p., number only).`, correctAnswer: fmt(thC, 1), explanation: `$\\theta_c = \\arcsin(1/${fmt(n1, 2)}) = ${fmt(thC, 1)}^\\circ$.` });
        } else if (m === 2) {
          const dReal = 1.8 + (qk % 23) * 0.25;
          const dApp = dReal / n1;
          const { options, correctAnswer } = buildNumericOptions(dApp, [dReal * n1, dReal, dApp * 0.5, dApp + 0.6], 2, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Apparent Depth', difficulty: 'intermediate', stem: `A pool of real depth $${fmt(dReal, 2)}\\,\\text{m}$ holds fluid of refractive index $n=${fmt(n1, 2)}$. Find apparent depth viewed normally.`, options, correctAnswer, explanation: `$d_{\\text{app}} = d/n = ${fmt(dApp, 2)}\\,\\text{m}$.` });
        } else if (m === 3) {
          const thB = Math.atan(n1) * (180 / Math.PI);
          const { options, correctAnswer } = buildNumericOptions(thB, [Math.asin(1 / n1) * (180 / Math.PI), 90 - thB, thB * 0.5, 45], 1, '°', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Brewster's Polarizing Angle", difficulty: 'expert', stem: `Calculate Brewster’s angle $\\theta_B$ for air-to-dielectric reflection with $n=${fmt(n1, 2)}$.`, options, correctAnswer, explanation: `$\\tan\\theta_B = n_2/n_1 \\Rightarrow \\theta_B = \\arctan(${fmt(n1, 2)}) = ${fmt(thB, 1)}^\\circ$.` });
        } else {
          const vMed = 3.0e8 / n1;
          q = makeCourseNum(ctx, { subtopic: 'Light Speed in Medium', difficulty: 'intermediate', stem: `Compute the speed of light inside glass ($n=${fmt(n1, 2)}$) in units of $10^8\\,\\text{m s}^{-1}$ (3 d.p., number only).`, correctAnswer: fmt(vMed / 1e8, 3), explanation: `$v = c/n = 3.00/${fmt(n1, 2)} = ${fmt(vMed / 1e8, 3)}\\times 10^8\\,\\text{m s}^{-1}$.` });
        }
        break;
      }
      case 17: { // Superposition of Waves (Young's double slit, interference)
        const qk = Math.floor(k / 5);
        const lam = (440 + (qk % 29) * 11) * 1e-9;
        const D = 1.2 + (Math.floor(qk / 3) % 17) * 0.2;
        const dSlit = (0.2 + (Math.floor(qk / 5) % 13) * 0.06) * 1e-3;
        if (m === 0) {
          const fringeMm = ((lam * D) / dSlit) * 1000;
          const { options, correctAnswer } = buildNumericOptions(fringeMm, [fringeMm * 2, fringeMm * 0.5, fringeMm + 1.5, fringeMm * 0.25], 2, 'mm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: "Young's Double-Slit Fringe Spacing", difficulty: 'advanced', stem: `Light of $\\lambda=${fmt(lam * 1e9, 0)}\\,\\text{nm}$ illuminates slits separated by $${fmt(dSlit * 1000, 2)}\\,\\text{mm}$, screen at $D=${fmt(D, 2)}\\,\\text{m}$. Find bright fringe spacing.`, options, correctAnswer, explanation: `$\\Delta y = \\frac{\\lambda D}{d} = ${fmt(fringeMm, 2)}\\,\\text{mm}$.` });
        } else if (m === 1) {
          const order = 1 + (qk % 7);
          const yM = (order * lam * D) / dSlit * 1000;
          q = makeCourseNum(ctx, { subtopic: 'm-th Bright Fringe Position', difficulty: 'advanced', stem: `In Young’s experiment ($\\lambda=${fmt(lam * 1e9, 0)}\\,\\text{nm}$, $d=${fmt(dSlit * 1000, 2)}\\,\\text{mm}$, $D=${fmt(D, 2)}\\,\\text{m}$), enter distance to the **${order}th-order bright fringe** in $\\text{mm}$ (2 d.p., number only).`, correctAnswer: fmt(yM, 2), explanation: `$y_m = m\\lambda D/d = ${fmt(yM, 2)}\\,\\text{mm}$.` });
        } else if (m === 2) {
          const phi = (20 + (qk % 137)) * Math.PI / 180;
          const a1 = 4 + (Math.floor(qk / 7) % 11);
          const aRes = Math.sqrt(a1 * a1 + a1 * a1 + 2 * a1 * a1 * Math.cos(phi));
          const { options, correctAnswer } = buildNumericOptions(aRes, [2 * a1, a1, aRes * 0.5, aRes + 2], 2, 'cm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Phasor Resultant Amplitude', difficulty: 'expert', stem: `Two coherent waves each of amplitude $${a1}\\,\\text{cm}$ meet with phase difference $${fmt(phi * 180 / Math.PI, 0)}^\\circ$. Find resultant amplitude.`, options, correctAnswer, explanation: `$A_R = 2A\\cos(\\phi/2) = ${fmt(aRes, 2)}\\,\\text{cm}$.` });
        } else if (m === 3) {
          const oddIdx = 2 * (qk % 60) + 1;
          const ans = 'Destructive interference (minimum / dark fringe)';
          q = makeCourseMcq(ctx, { subtopic: 'Path-Difference Criterion', difficulty: 'intermediate', stem: `Two coherent waves arrive with path difference $\\Delta x = \\frac{${oddIdx}}{2}\\lambda$. What occurs?`, options: buildOptions(ans, ['Constructive interference (maximum / bright fringe)', 'Total polarization', 'Doppler frequency shift'], ctx.rng), correctAnswer: ans, explanation: `Odd half-wavelength path differences produce $\\pi$-out-of-phase cancellation.` });
        } else {
          const idx = qk % 6;
          const yDark = ((idx + 0.5) * lam * D) / dSlit * 1000;
          q = makeCourseNum(ctx, { subtopic: 'Dark Fringe Position', difficulty: 'expert', stem: `Locate the **${idx + 1}${idx === 0 ? 'st' : idx === 1 ? 'nd' : idx === 2 ? 'rd' : 'th'} dark fringe** ($m=${idx}+0.5$) for $\\lambda=${fmt(lam * 1e9, 0)}\\,\\text{nm}, d=${fmt(dSlit * 1000, 2)}\\,\\text{mm}, D=${fmt(D, 2)}\\,\\text{m}$ in $\\text{mm}$ (2 d.p., number only).`, correctAnswer: fmt(yDark, 2), explanation: `$y = (m+\\tfrac{1}{2})\\lambda D/d = ${fmt(yDark, 2)}\\,\\text{mm}$.` });
        }
        break;
      }
      case 18: { // Stationary Waves
        const L = 0.4 + (k % 20) * 0.08;
        const vS = 343;
        const n = 1 + (k % 5);
        if (m === 0) {
          const fOpen = (n * vS) / (2 * L);
          const { options, correctAnswer } = buildNumericOptions(fOpen, [fOpen / 2, fOpen * 2, fOpen + 40, vS / (4 * L)], 1, 'Hz', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Open Organ Pipe Harmonics', difficulty: 'intermediate', stem: `An **open-both-ends** pipe of length $${fmt(L, 2)}\\,\\text{m}$ resonates at its **${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'} harmonic** ($v=343\\,\\text{m s}^{-1}$). Find the frequency.`, options, correctAnswer, explanation: `$f_n = \\frac{nv}{2L} = ${fmt(fOpen, 1)}\\,\\text{Hz}$.` });
        } else if (m === 1) {
          const oddN = 2 * (k % 4) + 1;
          const fCl = (oddN * vS) / (4 * L);
          q = makeCourseNum(ctx, { subtopic: 'Closed Organ Pipe (Odd Harmonics Only)', difficulty: 'expert', stem: `A **closed-at-one-end** pipe ($L=${fmt(L, 2)}\\,\\text{m}$) resonates at harmonic $n=${oddN}$ ($v=343\\,\\text{m s}^{-1}$). Enter frequency in $\\text{Hz}$ (1 d.p., number only).`, correctAnswer: fmt(fCl, 1), explanation: `$f_n = \\frac{nv}{4L} = ${fmt(fCl, 1)}\\,\\text{Hz}$ (only odd $n$ exist).` });
        } else if (m === 2) {
          const lamN = (2 * L) / n;
          const { options, correctAnswer } = buildNumericOptions(lamN, [lamN / 2, lamN * 2, L, lamN * 1.5], 3, 'm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'String Standing Wavelength', difficulty: 'intermediate', stem: `A string fixed at both ends ($L=${fmt(L, 2)}\\,\\text{m}$) vibrates in **$n=${n}$ loops**. Calculate the wavelength.`, options, correctAnswer, explanation: `$\\lambda_n = 2L/n = ${fmt(lamN, 3)}\\,\\text{m}$.` });
        } else if (m === 3) {
          const ans = String(n + 1);
          q = makeCourseMcq(ctx, { subtopic: 'Nodes vs Antinodes Count', difficulty: 'intermediate', stem: `A standing wave on a fixed string exhibits **${n} antinodes** (Mode #${k + 1}). How many **nodes** are present (including endpoints)?`, options: buildOptions(ans, [String(n), String(n - 1), String(n + 2)], ctx.rng), correctAnswer: ans, explanation: `A fixed-end string with $n$ loops always has $n$ antinodes and $n+1$ nodes.` });
        } else {
          const nodeDist = L / n;
          q = makeCourseNum(ctx, { subtopic: 'Adjacent Node Separation', difficulty: 'intermediate', stem: `For a string ($L=${fmt(L, 2)}\\,\\text{m}$) vibrating in $n=${n}$ loops, compute the spacing between adjacent nodes ($\\text{m}$, 3 d.p., number only).`, correctAnswer: fmt(nodeDist, 3), explanation: `Adjacent nodes are $\\lambda/2 = L/n = ${fmt(nodeDist, 3)}\\,\\text{m}$ apart.` });
        }
        break;
      }
      case 19: { // Doppler Effect
        const qk = Math.floor(k / 5);
        const vS = 343;
        const f0 = 320 + (qk % 29) * 24;
        const vs = 12 + (Math.floor(qk / 3) % 23) * 2.5;
        const vo = 8 + (Math.floor(qk / 5) % 19) * 2;
        if (m === 0) {
          const fApp = f0 * (vS / (vS - vs));
          const { options, correctAnswer } = buildNumericOptions(fApp, [f0 * (vS / (vS + vs)), f0 * ((vS + vs) / vS), f0, fApp + 45], 1, 'Hz', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Approaching Sound Source', difficulty: 'intermediate', stem: `A siren emits $${f0}\\,\\text{Hz}$ while racing **toward** a stationary listener at $${fmt(vs, 1)}\\,\\text{m s}^{-1}$ ($v=343\\,\\text{m s}^{-1}$). Find perceived frequency.`, options, correctAnswer, explanation: `$f' = f_0\\frac{v}{v-v_s} = ${fmt(fApp, 1)}\\,\\text{Hz}$.` });
        } else if (m === 1) {
          const fRec = f0 * (vS / (vS + vs));
          q = makeCourseNum(ctx, { subtopic: 'Receding Sound Source', difficulty: 'intermediate', stem: `A train whistle ($${f0}\\,\\text{Hz}$) moves **away** at $${fmt(vs, 1)}\\,\\text{m s}^{-1}$ ($v=343\\,\\text{m s}^{-1}$). Enter observed frequency in $\\text{Hz}$ (1 d.p., number only).`, correctAnswer: fmt(fRec, 1), explanation: `$f' = f_0\\frac{v}{v+v_s} = ${fmt(fRec, 1)}\\,\\text{Hz}$.` });
        } else if (m === 2) {
          const fBoth = f0 * ((vS + vo) / (vS - vs));
          const { options, correctAnswer } = buildNumericOptions(fBoth, [f0 * ((vS - vo) / (vS + vs)), f0 * ((vS + vo) / vS), f0 * (vS / (vS - vs)), fBoth - 35], 1, 'Hz', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Source & Observer Both Approaching', difficulty: 'expert', stem: `A $${f0}\\,\\text{Hz}$ source ($v_s=${fmt(vs, 1)}\\,\\text{m s}^{-1}$) and observer ($v_o=${vo}\\,\\text{m s}^{-1}$) approach each other head-on. Compute observed frequency.`, options, correctAnswer, explanation: `$f' = f_0\\frac{v+v_o}{v-v_s} = ${fmt(fBoth, 1)}\\,\\text{Hz}$.` });
        } else if (m === 3) {
          const vStar = 15 + (qk % 67) * 11; // km/s
          const dLam = 656.3 * (vStar / 300000);
          const { options, correctAnswer } = buildNumericOptions(dLam, [dLam * 2, dLam * 0.5, dLam * 10, 656.3], 4, 'nm', ctx.rng);
          q = makeCourseMcq(ctx, { subtopic: 'Relativistic/Classical Redshift', difficulty: 'expert', stem: `A galaxy recedes at $${vStar}\\,\\text{km s}^{-1}$ ($c=3\\times 10^5\\,\\text{km s}^{-1}$). Find the redshift $\\Delta\\lambda$ of H-$\\alpha$ ($\\lambda_0=656.3\\,\\text{nm}$).`, options, correctAnswer, explanation: `$\\Delta\\lambda \\approx \\lambda_0(v/c) = ${fmt(dLam, 4)}\\,\\text{nm}$.` });
        } else {
          const fShift = Math.abs(f0 * (vS / (vS - vs)) - f0 * (vS / (vS + vs)));
          q = makeCourseNum(ctx, { subtopic: 'Pass-By Total Frequency Drop', difficulty: 'advanced', stem: `Compute the total pitch drop (Hz, 1 d.p., number only) heard as a $${f0}\\,\\text{Hz}$ car passes at $${fmt(vs, 1)}\\,\\text{m s}^{-1}$ ($v=343\\,\\text{m s}^{-1}$).`, correctAnswer: fmt(fShift, 1), explanation: `$\\Delta f = f_{\\text{app}} - f_{\\text{rec}} = ${fmt(fShift, 1)}\\,\\text{Hz}$.` });
        }
        break;
      }
      default:
        q = makeCourseNum(ctx, { subtopic: 'Thermal Physics', difficulty: 'intermediate', stem: `Convert $${k}^\\circ\\text{C}$ to K`, correctAnswer: fmt(k + 273.15, 2), explanation: 'Add 273.15.' });
    }

    addUniqueQ(ctx, out, q);
    k++;
  }
  return out;
}

let cached: Question[] | null = null;
export function getPhy103QuestionBank(): Question[] {
  if (!cached) cached = buildCourseBank('phy-103', 'phy103', 20260501, TOPICS, buildTopic);
  return cached;
}
