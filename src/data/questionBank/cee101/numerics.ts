import type { Question } from '../../../types/academic';
import {
  buildNumericOptions,
  fmt,
  makeCourseMcq,
  makeCourseNum,
  type CourseCtx,
} from '../shared';

function pickDifficulty(k: number): 'intermediate' | 'advanced' | 'expert' {
  const m = k % 5;
  if (m === 0) return 'expert';
  if (m === 1 || m === 3) return 'advanced';
  return 'intermediate';
}

function maybeMcqOrNum(
  ctx: CourseCtx,
  k: number,
  params: {
    subtopic: string;
    stem: string;
    value: number;
    unit: string;
    decimals: number;
    explanation: string;
    formula: string;
    minVal?: number;
  }
): Question {
  const diff = pickDifficulty(k);
  const ansNum = Number(params.value.toFixed(params.decimals));
  const ansText = params.decimals === 0 ? `${Math.round(ansNum)}` : fmt(ansNum, params.decimals);
  if (k % 2 === 0) {
    const distractors = [
      ansNum * 1.15,
      ansNum * 0.85,
      ansNum * 1.32,
      ansNum * 0.72,
    ];
    const { options, correctAnswer } = buildNumericOptions(
      ansNum,
      distractors,
      params.decimals,
      params.unit,
      ctx.rng,
      (params.minVal ?? 0) < 0
    );
    return makeCourseMcq(ctx, {
      subtopic: params.subtopic,
      difficulty: diff,
      stem: params.stem,
      options,
      correctAnswer,
      explanation: params.explanation,
      workedSolution: params.explanation,
      formula: params.formula,
    });
  }
  return makeCourseNum(ctx, {
    subtopic: params.subtopic,
    difficulty: diff,
    stem: params.unit ? `${params.stem} (Give your answer in ${params.unit}.)` : params.stem,
    correctAnswer: ansText,
    explanation: params.explanation,
    workedSolution: params.explanation,
    formula: params.formula,
  });
}

export function buildCee101Numeric(ctx: CourseCtx, topicId: string, k: number): Question {
  const a = (k % 19) + 1;
  const b = ((Math.floor(k / 3) * 7) % 17) + 1;
  const c = ((Math.floor(k / 5) * 11) % 13) + 1;

  switch (topicId) {
    case 'cee101-t01': {
      // Factor of safety capacity/demand
      const demand = 120 + a * 15 + b * 3;
      const fosTarget = 1.5 + (c % 8) * 0.15;
      const cap = demand * fosTarget;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Engineering Safety Factor',
        stem: `A public footbridge element faces a maximum credible load demand of ${demand} kN. If its verified structural capacity is ${fmt(cap, 1)} kN, compute its Factor of Safety (FoS).`,
        value: cap / demand,
        unit: '',
        decimals: 2,
        explanation: `FoS = Capacity / Demand = ${fmt(cap, 1)} / ${demand} = ${fmt(cap / demand, 2)}.`,
        formula: 'FoS = Capacity / Demand',
        minVal: 0.5,
      });
    }
    case 'cee101-t02': {
      // Interface structural load -> footing area
      const load = 450 + a * 45 + b * 12;
      const qAllow = 120 + (c % 10) * 15;
      const area = load / qAllow;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Structural–Geotechnical Interface',
        stem: `A structural engineer transmits an unfactored column load of ${load} kN to a geotechnical engineer who specifies an allowable soil bearing capacity of ${qAllow} kN/m². Compute the minimum required square pad footing plan area.`,
        value: area,
        unit: 'm²',
        decimals: 2,
        explanation: `A = P / q_allowable = ${load} / ${qAllow} = ${fmt(area, 2)} m².`,
        formula: 'A = P / q_a',
        minVal: 0.5,
      });
    }
    case 'cee101-t03': {
      const mode = k % 3;
      if (mode === 0) {
        // w/c ratio & water mass
        const cement = 300 + a * 10 + (b % 5) * 5;
        const wc = 0.4 + (c % 9) * 0.02;
        const water = cement * wc;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Concrete Mix Design (w/c)',
          stem: `A designed structural concrete mix uses ${cement} kg/m³ of Portland cement with a target water–cement ratio (w/c) of ${fmt(wc, 2)}. Calculate the required mass of potable mixing water per m³.`,
          value: water,
          unit: 'kg',
          decimals: 1,
          explanation: `m_water = (w/c) × m_cement = ${fmt(wc, 2)} × ${cement} = ${fmt(water, 1)} kg (≈ ${fmt(water, 1)} L).`,
          formula: 'w/c = m_water / m_cement',
          minVal: 50,
        });
      }
      if (mode === 1) {
        // Characteristic strength f_ck = f_m - 1.64 sigma
        const fm = 32 + a * 1.2 + (b % 4) * 0.5;
        const sigma = 2.5 + (c % 7) * 0.4;
        const fck = fm - 1.64 * sigma;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Concrete Quality Control',
          stem: `A concrete batching plant records a mean 28-day cube strength of ${fmt(fm, 1)} MPa with a standard deviation of ${fmt(sigma, 1)} MPa. Estimate the characteristic strength fck (5% defect margin).`,
          value: fck,
          unit: 'MPa',
          decimals: 2,
          explanation: `f_ck = f_m − 1.64σ = ${fmt(fm, 1)} − 1.64(${fmt(sigma, 1)}) = ${fmt(fck, 2)} MPa.`,
          formula: 'f_ck = f_m - 1.64σ',
          minVal: 10,
        });
      }
      // Bulk density
      const vol = 0.003375; // 150 mm cube
      const mass = 7.6 + (a % 12) * 0.08 + (b % 5) * 0.02;
      const rho = mass / vol;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Material Density',
        stem: `A hardened 150 mm standard concrete test cube (volume = 0.003375 m³) weighs ${fmt(mass, 2)} kg prior to crushing. Calculate its bulk density.`,
        value: rho,
        unit: 'kg/m³',
        decimals: 0,
        explanation: `ρ = m / V = ${fmt(mass, 2)} / 0.003375 = ${fmt(rho, 0)} kg/m³.`,
        formula: 'ρ = m / V',
        minVal: 1500,
      });
    }
    case 'cee101-t04': {
      const mode = k % 2;
      if (mode === 0) {
        // Blondel stair rule: 2R + G
        const riser = 148 + (a % 16) * 2;
        const going = 245 + (b % 15) * 4;
        const val = 2 * riser + going;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Staircase Ergonomics',
          stem: `A public staircase (Case ${k + 1}) is detailed with riser height R = ${riser} mm and tread (going) G = ${going} mm. Evaluate Blondel’s comfort parameter (2R + G).`,
          value: val,
          unit: 'mm',
          decimals: 0,
          explanation: `2R + G = 2(${riser}) + ${going} = ${val} mm (ideal range 550–650 mm).`,
          formula: '2R + G ≈ 600 mm',
          minVal: 400,
        });
      }
      const risers = 14 + (a % 13);
      const rH = 150 + (b % 10) * 3;
      const floorH = risers * rH;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Staircase Geometry',
        stem: `A single straight staircase (Ref #${k + 1}) spans a floor-to-floor height of ${floorH} mm using uniform risers of ${rH} mm each. How many horizontal treads (goings) are needed in that continuous flight?`,
        value: risers - 1,
        unit: 'treads',
        decimals: 0,
        explanation: `Number of risers N_R = ${floorH} / ${rH} = ${risers}. In a continuous flight, treads N_G = N_R − 1 = ${risers - 1}.`,
        formula: 'N_G = (H / R) − 1',
        minVal: 5,
      });
    }
    case 'cee101-t05': {
      const mode = k % 4;
      if (mode === 0) {
        // Slope correction Cs = -h^2 / (2L)
        const L = 30 + (a % 5) * 10;
        const h = 1.2 + (b % 10) * 0.25;
        const D = L - (h * h) / (2 * L);
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Distance Measurement & Slope Correction',
          stem: `A steel tape measures a slope length L = ${L} m across ground with an elevation difference h = ${fmt(h, 2)} m. Using the slope correction Cs = −h²/(2L), determine the corrected horizontal distance.`,
          value: D,
          unit: 'm',
          decimals: 3,
          explanation: `Cs = −(${fmt(h, 2)})² / (2 × ${L}) = −${fmt((h * h) / (2 * L), 3)} m. Horizontal D = ${L} − ${fmt((h * h) / (2 * L), 3)} = ${fmt(D, 3)} m.`,
          formula: 'D = L − h²/(2L)',
          minVal: 10,
        });
      }
      if (mode === 1) {
        // HI levelling
        const rlA = 100 + a * 0.5 + b * 0.1;
        const bs = 1.1 + (b % 9) * 0.12;
        const fs = 1.8 + (c % 9) * 0.15;
        const rlB = rlA + bs - fs;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Differential Levelling',
          stem: `From a benchmark at point A with RL = ${fmt(rlA, 2)} m, a surveyor records BS = ${fmt(bs, 2)} m and FS = ${fmt(fs, 2)} m at turning point B. Calculate the Reduced Level (RL) of B.`,
          value: rlB,
          unit: 'm',
          decimals: 2,
          explanation: `HI = RL_A + BS = ${fmt(rlA + bs, 2)} m; RL_B = HI − FS = ${fmt(rlA + bs, 2)} − ${fmt(fs, 2)} = ${fmt(rlB, 2)} m.`,
          formula: 'RL_B = RL_A + BS − FS',
          minVal: 80,
        });
      }
      if (mode === 2) {
        // Curvature + refraction c = -0.0673 d^2
        const dKm = 0.5 + (a % 12) * 0.25 + (b % 3) * 0.05;
        const corr = 0.0673 * dKm * dKm;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Levelling Errors',
          stem: `Compute the magnitude of the combined Earth curvature and atmospheric refraction correction (0.0673 d²) for a single unbalanced sight distance of ${fmt(dKm, 2)} km.`,
          value: corr,
          unit: 'm',
          decimals: 3,
          explanation: `|c_cr| = 0.0673 × (${fmt(dKm, 2)})² = ${fmt(corr, 3)} m.`,
          formula: 'c_cr = -0.0673 d²',
          minVal: 0,
        });
      }
      // Interior angle sum of closed polygon
      const sides = 4 + (a % 10);
      const sumDeg = (2 * sides - 4) * 90;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Traverse Angular Check',
        stem: `What is the theoretical sum of all interior horizontal angles for a closed ${sides}-sided polygon traverse?`,
        value: sumDeg,
        unit: '°',
        decimals: 0,
        explanation: `Σθ = (2n − 4) × 90° = (2×${sides} − 4) × 90° = ${sumDeg}°.`,
        formula: 'Σθ = (2n − 4) × 90°',
        minVal: 180,
      });
    }
    case 'cee101-t06': {
      const mode = k % 3;
      if (mode === 0) {
        // Axial elongation ΔL = FL / (AE)
        const FkN = 80 + a * 12 + b * 4;
        const Lmm = 1500 + (b % 8) * 350;
        const Amm2 = 400 + (c % 9) * 80;
        const E = 200000; // MPa = N/mm^2
        const dL = (FkN * 1000 * Lmm) / (Amm2 * E);
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Stress, Strain & Elongation',
          stem: `A steel tension rod (E = 200 GPa) of length ${fmt(Lmm / 1000, 2)} m and cross-sectional area ${Amm2} mm² carries an axial pull of ${FkN} kN. Calculate its elastic elongation.`,
          value: dL,
          unit: 'mm',
          decimals: 2,
          explanation: `ΔL = FL / (AE) = (${FkN * 1000} N × ${Lmm} mm) / (${Amm2} mm² × 200,000 N/mm²) = ${fmt(dL, 2)} mm.`,
          formula: 'ΔL = FL / (AE)',
          minVal: 0.1,
        });
      }
      if (mode === 1) {
        // Dynamic wind pressure qb = 0.613 v^2 (Pa)
        const v = 18 + a + (b % 8);
        const qb = 0.613 * v * v;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Wind Loads',
          stem: `During a severe storm, peak design wind speed reaches ${v} m/s. Using q = 0.613 v² (air density ≈ 1.226 kg/m³), find the basic dynamic wind pressure.`,
          value: qb,
          unit: 'Pa',
          decimals: 0,
          explanation: `q_b = 0.613 × ${v}² = ${fmt(qb, 0)} Pa.`,
          formula: 'q_b = ½ρv² ≈ 0.613 v²',
          minVal: 50,
        });
      }
      // Simply supported beam reaction
      const span = 6 + (a % 8);
      const P = 30 + b * 6;
      const distA = 1 + (c % (span - 1));
      const rB = (P * distA) / span;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Equilibrium & Beam Reactions',
        stem: `A simply supported beam AB of span ${span} m carries a point load of ${P} kN located ${distA} m from support A. Find the vertical reaction at support B (ΣM_A = 0).`,
        value: rB,
        unit: 'kN',
        decimals: 2,
        explanation: `Taking moments about A: R_B × ${span} = ${P} × ${distA} ⇒ R_B = ${fmt(rB, 2)} kN.`,
        formula: 'R_B = P·a / L',
        minVal: 1,
      });
    }
    case 'cee101-t07': {
      const mode = k % 3;
      if (mode === 0) {
        // Phase identity Sr = w*Gs / e
        const e = 0.55 + (a % 10) * 0.04;
        const w = 0.14 + (b % 10) * 0.015;
        const Gs = 2.65 + (c % 3) * 0.03;
        const srPct = ((w * Gs) / e) * 100;
        const boundedSr = Math.min(100, srPct);
        if (srPct > 100) {
          const n = (e / (1 + e)) * 100;
          return maybeMcqOrNum(ctx, k, {
            subtopic: 'Soil Phase Relationships',
            stem: `A soil specimen has a void ratio e = ${fmt(e, 2)}. Compute its porosity n as a percentage.`,
            value: n,
            unit: '%',
            decimals: 1,
            explanation: `n = e / (1 + e) = ${fmt(e, 2)} / ${fmt(1 + e, 2)} = ${fmt(n, 1)}%.`,
            formula: 'n = e / (1 + e)',
            minVal: 10,
          });
        }
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Soil Phase Relationships',
          stem: `A soil sample has void ratio e = ${fmt(e, 2)}, water content w = ${fmt(w * 100, 1)}%, and specific gravity Gs = ${fmt(Gs, 2)}. Compute its degree of saturation Sr.`,
          value: boundedSr,
          unit: '%',
          decimals: 1,
          explanation: `S_r = (w × G_s) / e = (${fmt(w, 3)} × ${fmt(Gs, 2)}) / ${fmt(e, 2)} = ${fmt(boundedSr, 1)}%.`,
          formula: 'S_r · e = w · G_s',
          minVal: 5,
        });
      }
      if (mode === 1) {
        // Dry unit weight
        const gamma = 17.5 + (a % 10) * 0.35;
        const wPct = 10 + (b % 12) * 1.2;
        const gd = gamma / (1 + wPct / 100);
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Compaction & Unit Weight',
          stem: `A compacted embankment soil exhibits a bulk unit weight γ = ${fmt(gamma, 2)} kN/m³ at moisture content w = ${fmt(wPct, 1)}%. Determine its dry unit weight γd.`,
          value: gd,
          unit: 'kN/m³',
          decimals: 2,
          explanation: `γ_d = γ / (1 + w) = ${fmt(gamma, 2)} / (1 + ${fmt(wPct / 100, 3)}) = ${fmt(gd, 2)} kN/m³.`,
          formula: 'γ_d = γ / (1 + w)',
          minVal: 10,
        });
      }
      // Darcy's Law q = k i A (in L/s)
      const kCoeff = 0.0004 + (a % 8) * 0.00015;
      const dh = 1.2 + (b % 8) * 0.3;
      const L = 4 + (c % 6);
      const A = 1.5 + (b % 5) * 0.4;
      const qLs = kCoeff * (dh / L) * A * 1000;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Darcy’s Law of Permeability',
        stem: `Water seeps through a sand stratum (k = ${fmt(kCoeff, 5)} m/s, cross-sectional area A = ${fmt(A, 1)} m²) over length L = ${L} m under head loss Δh = ${fmt(dh, 1)} m. Compute seepage discharge in L/s.`,
        value: qLs,
        unit: 'L/s',
        decimals: 3,
        explanation: `i = Δh/L = ${fmt(dh / L, 3)}; q = k·i·A = ${fmt(kCoeff * (dh / L) * A, 6)} m³/s = ${fmt(qLs, 3)} L/s.`,
        formula: 'q = k (Δh / L) A',
        minVal: 0.01,
      });
    }
    case 'cee101-t08': {
      const mode = k % 3;
      if (mode === 0) {
        // Rational Method Q = 0.278 C I A
        const C = 0.35 + (a % 10) * 0.055;
        const I = 45 + b * 4;
        const A = 0.5 + (c % 10) * 0.35;
        const Q = 0.278 * C * I * A;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Stormwater Runoff (Rational Method)',
          stem: `Estimate the peak urban stormwater runoff for a catchment of area A = ${fmt(A, 2)} km², runoff coefficient C = ${fmt(C, 2)}, and design rainfall intensity I = ${I} mm/hr using Q = 0.278 CIA.`,
          value: Q,
          unit: 'm³/s',
          decimals: 2,
          explanation: `Q = 0.278 × ${fmt(C, 2)} × ${I} × ${fmt(A, 2)} = ${fmt(Q, 2)} m³/s.`,
          formula: 'Q = 0.278 C I A',
          minVal: 0.1,
        });
      }
      if (mode === 1) {
        // Hydrostatic dam thrust F = 0.5 gamma_w H^2 (per m width) in kN/m
        const H = 6 + (a % 15) + (b % 3) * 0.5;
        const F = 0.5 * 9.81 * H * H;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Dam Hydrostatic Thrust',
          stem: `A vertical upstream concrete dam face retains fresh water (γw = 9.81 kN/m³) to a depth of H = ${fmt(H, 1)} m. Calculate the hydrostatic thrust per metre width of dam wall.`,
          value: F,
          unit: 'kN/m',
          decimals: 1,
          explanation: `F = ½ γ_w H² = 0.5 × 9.81 × (${fmt(H, 1)})² = ${fmt(F, 1)} kN/m (acting at H/3 = ${fmt(H / 3, 2)} m above base).`,
          formula: 'F = ½ γ_w H²',
          minVal: 50,
        });
      }
      // Peak daily water demand (m^3/day)
      const pop = 15000 + a * 2500 + b * 500;
      const lpcd = 100 + (c % 8) * 15;
      const pf = 1.5;
      const qM3 = (pop * lpcd * pf) / 1000;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Water Supply Demand',
        stem: `A growing university town serves ${pop.toLocaleString()} residents at an average consumption of ${lpcd} L/capita/day. Applying a peak-day factor of 1.5, calculate the design peak daily water demand.`,
        value: qM3,
        unit: 'm³/day',
        decimals: 0,
        explanation: `Q_peak = (${pop} × ${lpcd} × 1.5) / 1000 = ${fmt(qM3, 0)} m³/day.`,
        formula: 'Q_peak = Pop × q × PF / 1000',
        minVal: 500,
      });
    }
    case 'cee101-t09': {
      const mode = k % 3;
      if (mode === 0) {
        // Traffic flow q = k * v
        const density = 18 + a * 2 + (b % 5);
        const speed = 35 + (c % 10) * 5;
        const flow = density * speed;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Traffic Flow Theory',
          stem: `Loop detectors on an arterial highway record a traffic density of ${density} veh/km moving at a space-mean speed of ${speed} km/h. Calculate the macroscopic traffic flow rate q.`,
          value: flow,
          unit: 'veh/h',
          decimals: 0,
          explanation: `q = k × v = ${density} × ${speed} = ${flow} veh/h.`,
          formula: 'q = k · v',
          minVal: 100,
        });
      }
      if (mode === 1) {
        // Stopping Sight Distance SSD = v*tr + v^2/(2gf)
        const Vkmh = 50 + (a % 8) * 10;
        const v = Vkmh / 3.6;
        const tr = 2.5;
        const f = 0.35;
        const ssd = v * tr + (v * v) / (2 * 9.81 * f);
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Road Geometric Design (SSD)',
          stem: `On a level highway with design speed V = ${Vkmh} km/h, driver perception-reaction time tr = 2.5 s, and longitudinal friction f = 0.35, calculate the Stopping Sight Distance (SSD).`,
          value: ssd,
          unit: 'm',
          decimals: 1,
          explanation: `v = ${Vkmh}/3.6 = ${fmt(v, 2)} m/s. SSD = v·t_r + v²/(2gf) = ${fmt(v * tr, 1)} + ${fmt((v * v) / (2 * 9.81 * f), 1)} = ${fmt(ssd, 1)} m.`,
          formula: 'SSD = v·t_r + v²/(2gf)',
          minVal: 20,
        });
      }
      // Superelevation e = V^2/(127R) - f
      const Vkmh = 60 + (a % 6) * 10;
      const R = 200 + b * 20;
      const f = 0.15;
      const eReq = Math.max(0.02, (Vkmh * Vkmh) / (127 * R) - f);
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Superelevation Design',
        stem: `A horizontal highway curve of radius R = ${R} m carries traffic at V = ${Vkmh} km/h with allowable transverse friction f = 0.15. Compute the theoretical required superelevation (decimal e = V²/127R − f).`,
        value: eReq,
        unit: '',
        decimals: 3,
        explanation: `e = ${Vkmh}² / (127 × ${R}) − 0.15 = ${fmt((Vkmh * Vkmh) / (127 * R), 3)} − 0.15 → ${fmt(eReq, 3)}.`,
        formula: 'e + f = V² / (127R)',
        minVal: 0,
      });
    }
    case 'cee101-t10': {
      const mode = k % 3;
      if (mode === 0) {
        // PERT expected time
        const to = 4 + (a % 6);
        const tm = to + 2 + (b % 5);
        const tp = tm + 3 + (c % 7);
        const te = (to + 4 * tm + tp) / 6;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'PERT Scheduling',
          stem: `A bridge foundation activity has optimistic duration t_o = ${to} weeks, most likely t_m = ${tm} weeks, and pessimistic t_p = ${tp} weeks. Compute the PERT expected duration t_e.`,
          value: te,
          unit: 'weeks',
          decimals: 2,
          explanation: `t_e = (t_o + 4t_m + t_p)/6 = (${to} + ${4 * tm} + ${tp})/6 = ${fmt(te, 2)} weeks.`,
          formula: 't_e = (t_o + 4t_m + t_p)/6',
          minVal: 1,
        });
      }
      if (mode === 1) {
        // EVM CPI
        const ev = 180 + a * 15 + b * 4;
        const ac = 170 + b * 18 + c * 6;
        const cpi = ev / ac;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Earned Value Management',
          stem: `At month 6 of a highway contract, Earned Value (EV) = ₦${ev}M and Actual Cost (AC) = ₦${ac}M. Compute the Cost Performance Index (CPI).`,
          value: cpi,
          unit: '',
          decimals: 2,
          explanation: `CPI = EV / AC = ${ev} / ${ac} = ${fmt(cpi, 2)} (${cpi < 1 ? 'over budget' : 'on/under budget'}).`,
          formula: 'CPI = EV / AC',
          minVal: 0.2,
        });
      }
      // Retention amount
      const cert = 50 + a * 10 + b * 2;
      const retPct = 5;
      const payable = cert * (1 - retPct / 100);
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Contract Valuation & Retention',
        stem: `An engineer certifies an interim construction valuation of ₦${cert}.0M subject to standard 5% retention. Calculate the net amount payable to the contractor.`,
        value: payable,
        unit: '₦M',
        decimals: 2,
        explanation: `Retention = 5% × ${cert} = ₦${fmt(cert * 0.05, 2)}M. Net payable = ${cert} − ${fmt(cert * 0.05, 2)} = ₦${fmt(payable, 2)}M.`,
        formula: 'Net = Valuation × (1 − Retention%)',
        minVal: 10,
      });
    }
    default: {
      // Topic 11: CPD hours, consultancy fee share, and supervised experience months
      const mode = k % 3;
      if (mode === 0) {
        const yrs = 2 + (a % 10);
        const cpdPerYr = 18 + (b % 12) * 3;
        const totalCpd = yrs * cpdPerYr;
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'COREN CPD Compliance',
          stem: `A registered civil engineer (Audit #${k + 1}) completes ${cpdPerYr} Continuing Professional Development (CPD) hours annually over ${yrs} renewal cycles. Compute the cumulative CPD hours logged.`,
          value: totalCpd,
          unit: 'hours',
          decimals: 0,
          explanation: `Total CPD = ${cpdPerYr} × ${yrs} = ${totalCpd} hours.`,
          formula: 'Total CPD = Annual Hours × Years',
          minVal: 10,
        });
      }
      if (mode === 1) {
        const projectM = 120 + a * 25 + b * 8;
        const feePct = 3 + (c % 6) * 0.5;
        const feeM = projectM * (feePct / 100);
        return maybeMcqOrNum(ctx, k, {
          subtopic: 'Consultancy Practice & Fees',
          stem: `A multidisciplinary consulting firm (Brief #${k + 1}) supervises a public infrastructure project valued at ₦${projectM}M at a standard engineering consultancy fee of ${fmt(feePct, 1)}%. Calculate the total consultancy fee.`,
          value: feeM,
          unit: '₦M',
          decimals: 2,
          explanation: `Fee = ${fmt(feePct, 1)}% × ₦${projectM}M = ₦${fmt(feeM, 2)}M.`,
          formula: 'Fee = Construction Cost × Fee%',
          minVal: 1,
        });
      }
      const monthsPerRole = 12 + (a % 9) * 2;
      const roles = 2 + (b % 3);
      const totalMonths = monthsPerRole * roles;
      return maybeMcqOrNum(ctx, k, {
        subtopic: 'Professional Pupillage Logbook',
        stem: `A graduate civil engineer logs ${monthsPerRole} months of supervised experience across each of ${roles} core rotations (design, site supervision, and materials lab) in dossier #${k + 1}. Calculate the total documented experience in months.`,
        value: totalMonths,
        unit: 'months',
        decimals: 0,
        explanation: `Total = ${monthsPerRole} × ${roles} = ${totalMonths} months (COREN requires at least 48 months / 4 years).`,
        formula: 'Total Months = Duration × Rotations',
        minVal: 12,
      });
    }
  }
}
