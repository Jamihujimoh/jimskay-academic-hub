/** Authentic chemical reference datasets powering CHM 101 5,000-question bank */

export interface ElementDatum {
  z: number;
  sym: string;
  name: string;
  ar: number;
  group: number;
  period: number;
  ie1: number; // kJ/mol
  en: number; // Pauling
  config: string;
  unpaired: number;
  block: 's' | 'p' | 'd';
}

export const ELEMENTS: ElementDatum[] = [
  { z: 3, sym: 'Li', name: 'lithium', ar: 6.94, group: 1, period: 2, ie1: 520, en: 0.98, config: '[\\ce{He}]2s^1', unpaired: 1, block: 's' },
  { z: 4, sym: 'Be', name: 'beryllium', ar: 9.01, group: 2, period: 2, ie1: 900, en: 1.57, config: '[\\ce{He}]2s^2', unpaired: 0, block: 's' },
  { z: 5, sym: 'B', name: 'boron', ar: 10.81, group: 13, period: 2, ie1: 801, en: 2.04, config: '[\\ce{He}]2s^2 2p^1', unpaired: 1, block: 'p' },
  { z: 6, sym: 'C', name: 'carbon', ar: 12.01, group: 14, period: 2, ie1: 1086, en: 2.55, config: '[\\ce{He}]2s^2 2p^2', unpaired: 2, block: 'p' },
  { z: 7, sym: 'N', name: 'nitrogen', ar: 14.01, group: 15, period: 2, ie1: 1402, en: 3.04, config: '[\\ce{He}]2s^2 2p^3', unpaired: 3, block: 'p' },
  { z: 8, sym: 'O', name: 'oxygen', ar: 16.00, group: 16, period: 2, ie1: 1314, en: 3.44, config: '[\\ce{He}]2s^2 2p^4', unpaired: 2, block: 'p' },
  { z: 9, sym: 'F', name: 'fluorine', ar: 19.00, group: 17, period: 2, ie1: 1681, en: 3.98, config: '[\\ce{He}]2s^2 2p^5', unpaired: 1, block: 'p' },
  { z: 11, sym: 'Na', name: 'sodium', ar: 22.99, group: 1, period: 3, ie1: 496, en: 0.93, config: '[\\ce{Ne}]3s^1', unpaired: 1, block: 's' },
  { z: 12, sym: 'Mg', name: 'magnesium', ar: 24.31, group: 2, period: 3, ie1: 738, en: 1.31, config: '[\\ce{Ne}]3s^2', unpaired: 0, block: 's' },
  { z: 13, sym: 'Al', name: 'aluminium', ar: 26.98, group: 13, period: 3, ie1: 578, en: 1.61, config: '[\\ce{Ne}]3s^2 3p^1', unpaired: 1, block: 'p' },
  { z: 14, sym: 'Si', name: 'silicon', ar: 28.09, group: 14, period: 3, ie1: 787, en: 1.90, config: '[\\ce{Ne}]3s^2 3p^2', unpaired: 2, block: 'p' },
  { z: 15, sym: 'P', name: 'phosphorus', ar: 30.97, group: 15, period: 3, ie1: 1012, en: 2.19, config: '[\\ce{Ne}]3s^2 3p^3', unpaired: 3, block: 'p' },
  { z: 16, sym: 'S', name: 'sulfur', ar: 32.06, group: 16, period: 3, ie1: 1000, en: 2.58, config: '[\\ce{Ne}]3s^2 3p^4', unpaired: 2, block: 'p' },
  { z: 17, sym: 'Cl', name: 'chlorine', ar: 35.45, group: 17, period: 3, ie1: 1251, en: 3.16, config: '[\\ce{Ne}]3s^2 3p^5', unpaired: 1, block: 'p' },
  { z: 19, sym: 'K', name: 'potassium', ar: 39.10, group: 1, period: 4, ie1: 419, en: 0.82, config: '[\\ce{Ar}]4s^1', unpaired: 1, block: 's' },
  { z: 20, sym: 'Ca', name: 'calcium', ar: 40.08, group: 2, period: 4, ie1: 590, en: 1.00, config: '[\\ce{Ar}]4s^2', unpaired: 0, block: 's' },
  { z: 22, sym: 'Ti', name: 'titanium', ar: 47.87, group: 4, period: 4, ie1: 659, en: 1.54, config: '[\\ce{Ar}]3d^2 4s^2', unpaired: 2, block: 'd' },
  { z: 23, sym: 'V', name: 'vanadium', ar: 50.94, group: 5, period: 4, ie1: 651, en: 1.63, config: '[\\ce{Ar}]3d^3 4s^2', unpaired: 3, block: 'd' },
  { z: 24, sym: 'Cr', name: 'chromium', ar: 52.00, group: 6, period: 4, ie1: 653, en: 1.66, config: '[\\ce{Ar}]3d^5 4s^1', unpaired: 6, block: 'd' },
  { z: 25, sym: 'Mn', name: 'manganese', ar: 54.94, group: 7, period: 4, ie1: 717, en: 1.55, config: '[\\ce{Ar}]3d^5 4s^2', unpaired: 5, block: 'd' },
  { z: 26, sym: 'Fe', name: 'iron', ar: 55.85, group: 8, period: 4, ie1: 762, en: 1.83, config: '[\\ce{Ar}]3d^6 4s^2', unpaired: 4, block: 'd' },
  { z: 27, sym: 'Co', name: 'cobalt', ar: 58.93, group: 9, period: 4, ie1: 760, en: 1.88, config: '[\\ce{Ar}]3d^7 4s^2', unpaired: 3, block: 'd' },
  { z: 28, sym: 'Ni', name: 'nickel', ar: 58.69, group: 10, period: 4, ie1: 737, en: 1.91, config: '[\\ce{Ar}]3d^8 4s^2', unpaired: 2, block: 'd' },
  { z: 29, sym: 'Cu', name: 'copper', ar: 63.55, group: 11, period: 4, ie1: 745, en: 1.90, config: '[\\ce{Ar}]3d^{10} 4s^1', unpaired: 1, block: 'd' },
  { z: 30, sym: 'Zn', name: 'zinc', ar: 65.38, group: 12, period: 4, ie1: 906, en: 1.65, config: '[\\ce{Ar}]3d^{10} 4s^2', unpaired: 0, block: 'd' },
  { z: 35, sym: 'Br', name: 'bromine', ar: 79.90, group: 17, period: 4, ie1: 1140, en: 2.96, config: '[\\ce{Ar}]3d^{10} 4s^2 4p^5', unpaired: 1, block: 'p' },
];

export const VSEPR_SPECIES = [
  { formula: '\\ce{BeCl2}', domains: 2, lp: 0, shape: 'Linear', hybrid: 'sp', angle: '180^\\circ', polar: false },
  { formula: '\\ce{CO2}', domains: 2, lp: 0, shape: 'Linear', hybrid: 'sp', angle: '180^\\circ', polar: false },
  { formula: '\\ce{BF3}', domains: 3, lp: 0, shape: 'Trigonal planar', hybrid: 'sp^2', angle: '120^\\circ', polar: false },
  { formula: '\\ce{SO2}', domains: 3, lp: 1, shape: 'Bent (V-shaped)', hybrid: 'sp^2', angle: '119^\\circ', polar: true },
  { formula: '\\ce{NO2^-}', domains: 3, lp: 1, shape: 'Bent (V-shaped)', hybrid: 'sp^2', angle: '115^\\circ', polar: true },
  { formula: '\\ce{CH4}', domains: 4, lp: 0, shape: 'Tetrahedral', hybrid: 'sp^3', angle: '109.5^\\circ', polar: false },
  { formula: '\\ce{NH3}', domains: 4, lp: 1, shape: 'Trigonal pyramidal', hybrid: 'sp^3', angle: '107^\\circ', polar: true },
  { formula: '\\ce{H2O}', domains: 4, lp: 2, shape: 'Bent (V-shaped)', hybrid: 'sp^3', angle: '104.5^\\circ', polar: true },
  { formula: '\\ce{PCl5}', domains: 5, lp: 0, shape: 'Trigonal bipyramidal', hybrid: 'sp^3d', angle: '90^\\circ / 120^\\circ', polar: false },
  { formula: '\\ce{SF4}', domains: 5, lp: 1, shape: 'See-saw', hybrid: 'sp^3d', angle: '<90^\\circ / <120^\\circ', polar: true },
  { formula: '\\ce{ClF3}', domains: 5, lp: 2, shape: 'T-shaped', hybrid: 'sp^3d', angle: '<90^\\circ', polar: true },
  { formula: '\\ce{XeF2}', domains: 5, lp: 3, shape: 'Linear', hybrid: 'sp^3d', angle: '180^\\circ', polar: false },
  { formula: '\\ce{SF6}', domains: 6, lp: 0, shape: 'Octahedral', hybrid: 'sp^3d^2', angle: '90^\\circ', polar: false },
  { formula: '\\ce{BrF5}', domains: 6, lp: 1, shape: 'Square pyramidal', hybrid: 'sp^3d^2', angle: '<90^\\circ', polar: true },
  { formula: '\\ce{XeF4}', domains: 6, lp: 2, shape: 'Square planar', hybrid: 'sp^3d^2', angle: '90^\\circ', polar: false },
  { formula: '\\ce{NH4^+}', domains: 4, lp: 0, shape: 'Tetrahedral', hybrid: 'sp^3', angle: '109.5^\\circ', polar: false },
  { formula: '\\ce{ICl4^-}', domains: 6, lp: 2, shape: 'Square planar', hybrid: 'sp^3d^2', angle: '90^\\circ', polar: false },
  { formula: '\\ce{SO3}', domains: 3, lp: 0, shape: 'Trigonal planar', hybrid: 'sp^2', angle: '120^\\circ', polar: false },
  { formula: '\\ce{PF5}', domains: 5, lp: 0, shape: 'Trigonal bipyramidal', hybrid: 'sp^3d', angle: '90^\\circ / 120^\\circ', polar: false },
  { formula: '\\ce{OF2}', domains: 4, lp: 2, shape: 'Bent (V-shaped)', hybrid: 'sp^3', angle: '103^\\circ', polar: true },
];

export const GASES = [
  { name: 'helium', formula: '\\ce{He}', m: 4.00, vdwa: 0.034, vdwb: 0.0237 },
  { name: 'hydrogen', formula: '\\ce{H2}', m: 2.02, vdwa: 0.244, vdwb: 0.0266 },
  { name: 'methane', formula: '\\ce{CH4}', m: 16.04, vdwa: 2.25, vdwb: 0.0428 },
  { name: 'ammonia', formula: '\\ce{NH3}', m: 17.03, vdwa: 4.17, vdwb: 0.0371 },
  { name: 'neon', formula: '\\ce{Ne}', m: 20.18, vdwa: 0.211, vdwb: 0.0171 },
  { name: 'nitrogen', formula: '\\ce{N2}', m: 28.01, vdwa: 1.39, vdwb: 0.0391 },
  { name: 'carbon monoxide', formula: '\\ce{CO}', m: 28.01, vdwa: 1.49, vdwb: 0.0399 },
  { name: 'oxygen', formula: '\\ce{O2}', m: 32.00, vdwa: 1.36, vdwb: 0.0318 },
  { name: 'hydrogen chloride', formula: '\\ce{HCl}', m: 36.46, vdwa: 3.67, vdwb: 0.0408 },
  { name: 'argon', formula: '\\ce{Ar}', m: 39.95, vdwa: 1.35, vdwb: 0.0322 },
  { name: 'carbon dioxide', formula: '\\ce{CO2}', m: 44.01, vdwa: 3.59, vdwb: 0.0427 },
  { name: 'propane', formula: '\\ce{C3H8}', m: 44.10, vdwa: 8.66, vdwb: 0.0845 },
  { name: 'sulfur dioxide', formula: '\\ce{SO2}', m: 64.07, vdwa: 6.71, vdwb: 0.0564 },
  { name: 'chlorine', formula: '\\ce{Cl2}', m: 70.91, vdwa: 6.49, vdwb: 0.0562 },
  { name: 'krypton', formula: '\\ce{Kr}', m: 83.80, vdwa: 2.32, vdwb: 0.0398 },
  { name: 'sulfur hexafluoride', formula: '\\ce{SF6}', m: 146.06, vdwa: 7.76, vdwb: 0.0879 },
];

export const WEAK_ACIDS = [
  { name: 'acetic acid', formula: '\\ce{CH3COOH}', ka: 1.8e-5, conj: '\\ce{CH3COO^-}' },
  { name: 'formic acid', formula: '\\ce{HCOOH}', ka: 1.8e-4, conj: '\\ce{HCOO^-}' },
  { name: 'hydrofluoric acid', formula: '\\ce{HF}', ka: 6.8e-4, conj: '\\ce{F^-}' },
  { name: 'nitrous acid', formula: '\\ce{HNO2}', ka: 4.5e-4, conj: '\\ce{NO2^-}' },
  { name: 'benzoic acid', formula: '\\ce{C6H5COOH}', ka: 6.3e-5, conj: '\\ce{C6H5COO^-}' },
  { name: 'propanoic acid', formula: '\\ce{CH3CH2COOH}', ka: 1.3e-5, conj: '\\ce{CH3CH2COO^-}' },
  { name: 'hypochlorous acid', formula: '\\ce{HClO}', ka: 3.0e-8, conj: '\\ce{ClO^-}' },
  { name: 'hydrocyanic acid', formula: '\\ce{HCN}', ka: 6.2e-10, conj: '\\ce{CN^-}' },
  { name: 'lactic acid', formula: '\\ce{CH3CH(OH)COOH}', ka: 1.4e-4, conj: '\\ce{CH3CH(OH)COO^-}' },
  { name: 'phenol', formula: '\\ce{C6H5OH}', ka: 1.0e-10, conj: '\\ce{C6H5O^-}' },
  { name: 'chlorous acid', formula: '\\ce{HClO2}', ka: 1.1e-2, conj: '\\ce{ClO2^-}' },
  { name: 'butanoic acid', formula: '\\ce{C3H7COOH}', ka: 1.5e-5, conj: '\\ce{C3H7COO^-}' },
];

export const REDOX_COUPLES = [
  { label: '\\ce{Li^+/Li}', ox: '\\ce{Li}', red: '\\ce{Li^+}', e0: -3.04, z: 1 },
  { label: '\\ce{K^+/K}', ox: '\\ce{K}', red: '\\ce{K^+}', e0: -2.93, z: 1 },
  { label: '\\ce{Mg^{2+}/Mg}', ox: '\\ce{Mg}', red: '\\ce{Mg^{2+}}', e0: -2.37, z: 2 },
  { label: '\\ce{Al^{3+}/Al}', ox: '\\ce{Al}', red: '\\ce{Al^{3+}}', e0: -1.66, z: 3 },
  { label: '\\ce{Zn^{2+}/Zn}', ox: '\\ce{Zn}', red: '\\ce{Zn^{2+}}', e0: -0.76, z: 2 },
  { label: '\\ce{Cr^{3+}/Cr}', ox: '\\ce{Cr}', red: '\\ce{Cr^{3+}}', e0: -0.74, z: 3 },
  { label: '\\ce{Fe^{2+}/Fe}', ox: '\\ce{Fe}', red: '\\ce{Fe^{2+}}', e0: -0.44, z: 2 },
  { label: '\\ce{Cd^{2+}/Cd}', ox: '\\ce{Cd}', red: '\\ce{Cd^{2+}}', e0: -0.40, z: 2 },
  { label: '\\ce{Ni^{2+}/Ni}', ox: '\\ce{Ni}', red: '\\ce{Ni^{2+}}', e0: -0.25, z: 2 },
  { label: '\\ce{Sn^{2+}/Sn}', ox: '\\ce{Sn}', red: '\\ce{Sn^{2+}}', e0: -0.14, z: 2 },
  { label: '\\ce{Pb^{2+}/Pb}', ox: '\\ce{Pb}', red: '\\ce{Pb^{2+}}', e0: -0.13, z: 2 },
  { label: '\\ce{H^+/H2}', ox: '\\ce{H2}', red: '\\ce{H^+}', e0: 0.00, z: 2 },
  { label: '\\ce{Cu^{2+}/Cu}', ox: '\\ce{Cu}', red: '\\ce{Cu^{2+}}', e0: 0.34, z: 2 },
  { label: '\\ce{Fe^{3+}/Fe^{2+}}', ox: '\\ce{Fe^{2+}}', red: '\\ce{Fe^{3+}}', e0: 0.77, z: 1 },
  { label: '\\ce{Ag^+/Ag}', ox: '\\ce{Ag}', red: '\\ce{Ag^+}', e0: 0.80, z: 1 },
  { label: '\\ce{Br2/Br^-}', ox: '\\ce{Br^-}', red: '\\ce{Br2}', e0: 1.07, z: 2 },
  { label: '\\ce{Cl2/Cl^-}', ox: '\\ce{Cl^-}', red: '\\ce{Cl2}', e0: 1.36, z: 2 },
  { label: '\\ce{Au^{3+}/Au}', ox: '\\ce{Au}', red: '\\ce{Au^{3+}}', e0: 1.50, z: 3 },
];

export const ELECTROLYSIS_METALS = [
  { sym: 'Ag', ion: '\\ce{Ag^+}', m: 107.87, z: 1 },
  { sym: 'Cu', ion: '\\ce{Cu^{2+}}', m: 63.55, z: 2 },
  { sym: 'Al', ion: '\\ce{Al^{3+}}', m: 26.98, z: 3 },
  { sym: 'Zn', ion: '\\ce{Zn^{2+}}', m: 65.38, z: 2 },
  { sym: 'Ni', ion: '\\ce{Ni^{2+}}', m: 58.69, z: 2 },
  { sym: 'Fe', ion: '\\ce{Fe^{2+}}', m: 55.85, z: 2 },
  { sym: 'Cr', ion: '\\ce{Cr^{3+}}', m: 52.00, z: 3 },
  { sym: 'Sn', ion: '\\ce{Sn^{2+}}', m: 118.71, z: 2 },
  { sym: 'Pb', ion: '\\ce{Pb^{2+}}', m: 207.20, z: 2 },
  { sym: 'Au', ion: '\\ce{Au^{3+}}', m: 196.97, z: 3 },
  { sym: 'Mg', ion: '\\ce{Mg^{2+}}', m: 24.31, z: 2 },
  { sym: 'Na', ion: '\\ce{Na^+}', m: 22.99, z: 1 },
];

export const RADIOISOTOPES = [
  { sym: '^{14}\\text{C}', z: 6, a: 14, halfLife: 5730, unit: 'yr', mode: 'beta-' },
  { sym: '^{131}\\text{I}', z: 53, a: 131, halfLife: 8.02, unit: 'd', mode: 'beta-' },
  { sym: '^{60}\\text{Co}', z: 27, a: 60, halfLife: 5.27, unit: 'yr', mode: 'beta-' },
  { sym: '^{90}\\text{Sr}', z: 38, a: 90, halfLife: 28.8, unit: 'yr', mode: 'beta-' },
  { sym: '^{226}\\text{Ra}', z: 88, a: 226, halfLife: 1600, unit: 'yr', mode: 'alpha' },
  { sym: '^{222}\\text{Rn}', z: 86, a: 222, halfLife: 3.82, unit: 'd', mode: 'alpha' },
  { sym: '^{210}\\text{Po}', z: 84, a: 210, halfLife: 138.4, unit: 'd', mode: 'alpha' },
  { sym: '^{238}\\text{U}', z: 92, a: 238, halfLife: 4.47e9, unit: 'yr', mode: 'alpha' },
  { sym: '^{234}\\text{Th}', z: 90, a: 234, halfLife: 24.1, unit: 'd', mode: 'beta-' },
  { sym: '^{32}\\text{P}', z: 15, a: 32, halfLife: 14.3, unit: 'd', mode: 'beta-' },
  { sym: '^{3}\\text{H}', z: 1, a: 3, halfLife: 12.3, unit: 'yr', mode: 'beta-' },
  { sym: '^{99m}\\text{Tc}', z: 43, a: 99, halfLife: 6.01, unit: 'h', mode: 'gamma' },
  { sym: '^{18}\\text{F}', z: 9, a: 18, halfLife: 1.83, unit: 'h', mode: 'beta+' },
  { sym: '^{24}\\text{Na}', z: 11, a: 24, halfLife: 15.0, unit: 'h', mode: 'beta-' },
  { sym: '^{137}\\text{Cs}', z: 55, a: 137, halfLife: 30.2, unit: 'yr', mode: 'beta-' },
];

export const THERMO_REACTIONS = [
  { eq: '\\ce{CaCO3(s) -> CaO(s) + CO2(g)}', dh: 178.3, ds: 160.5 },
  { eq: '\\ce{N2(g) + 3H2(g) -> 2NH3(g)}', dh: -92.4, ds: -198.8 },
  { eq: '\\ce{2SO2(g) + O2(g) -> 2SO3(g)}', dh: -197.8, ds: -187.9 },
  { eq: '\\ce{CH4(g) + H2O(g) -> CO(g) + 3H2(g)}', dh: 206.1, ds: 214.7 },
  { eq: '\\ce{2NO2(g) -> N2O4(g)}', dh: -57.2, ds: -175.8 },
  { eq: '\\ce{PCl5(g) -> PCl3(g) + Cl2(g)}', dh: 87.9, ds: 170.0 },
  { eq: '\\ce{NH4Cl(s) -> NH3(g) + HCl(g)}', dh: 176.0, ds: 284.8 },
  { eq: '\\ce{C(s) + CO2(g) -> 2CO(g)}', dh: 172.5, ds: 175.9 },
  { eq: '\\ce{2H2O2(l) -> 2H2O(l) + O2(g)}', dh: -196.1, ds: 125.7 },
  { eq: '\\ce{2KClO3(s) -> 2KCl(s) + 3O2(g)}', dh: -89.4, ds: 494.0 },
  { eq: '\\ce{C2H4(g) + H2(g) -> C2H6(g)}', dh: -136.9, ds: -120.7 },
  { eq: '\\ce{H2O(l) -> H2O(g)}', dh: 44.0, ds: 118.9 },
  { eq: '\\ce{N2(g) + O2(g) -> 2NO(g)}', dh: 180.6, ds: 24.8 },
  { eq: '\\ce{MgCO3(s) -> MgO(s) + CO2(g)}', dh: 117.3, ds: 175.0 },
  { eq: '\\ce{2CO(g) + O2(g) -> 2CO2(g)}', dh: -566.0, ds: -173.0 },
];

export const ELECTROLYTES = [
  { formula: '\\ce{C6H12O6}', name: 'glucose', i: 1, type: 'non-electrolyte' },
  { formula: '\\ce{CO(NH2)2}', name: 'urea', i: 1, type: 'non-electrolyte' },
  { formula: '\\ce{C12H22O11}', name: 'sucrose', i: 1, type: 'non-electrolyte' },
  { formula: '\\ce{NaCl}', name: 'sodium chloride', i: 2, type: '1:1 strong electrolyte' },
  { formula: '\\ce{KBr}', name: 'potassium bromide', i: 2, type: '1:1 strong electrolyte' },
  { formula: '\\ce{MgSO4}', name: 'magnesium sulfate', i: 2, type: '2:2 strong electrolyte' },
  { formula: '\\ce{CaCl2}', name: 'calcium chloride', i: 3, type: '1:2 strong electrolyte' },
  { formula: '\\ce{Na2SO4}', name: 'sodium sulfate', i: 3, type: '2:1 strong electrolyte' },
  { formula: '\\ce{K2CO3}', name: 'potassium carbonate', i: 3, type: '2:1 strong electrolyte' },
  { formula: '\\ce{AlCl3}', name: 'aluminium chloride', i: 4, type: '1:3 strong electrolyte' },
  { formula: '\\ce{Fe(NO3)3}', name: 'iron(III) nitrate', i: 4, type: '1:3 strong electrolyte' },
  { formula: '\\ce{Al2(SO4)3}', name: 'aluminium sulfate', i: 5, type: '2:3 strong electrolyte' },
];

export const SALTS_HYDROLYSIS = [
  { formula: '\\ce{NaCl}', parentAcid: 'strong (\\ce{HCl})', parentBase: 'strong (\\ce{NaOH})', phNature: 'Neutral (pH = 7)', reason: 'Neither \\ce{Na^+} nor \\ce{Cl^-} hydrolyses water.' },
  { formula: '\\ce{KNO3}', parentAcid: 'strong (\\ce{HNO3})', parentBase: 'strong (\\ce{KOH})', phNature: 'Neutral (pH = 7)', reason: 'Conjugates of strong acids/bases are negligible.' },
  { formula: '\\ce{NH4Cl}', parentAcid: 'strong (\\ce{HCl})', parentBase: 'weak (\\ce{NH3})', phNature: 'Acidic (pH < 7)', reason: '\\ce{NH4^+} donates a proton to water forming \\ce{H3O^+}.' },
  { formula: '\\ce{NH4NO3}', parentAcid: 'strong (\\ce{HNO3})', parentBase: 'weak (\\ce{NH3})', phNature: 'Acidic (pH < 7)', reason: '\\ce{NH4^+} undergoes cationic hydrolysis.' },
  { formula: '\\ce{CH3COONa}', parentAcid: 'weak (\\ce{CH3COOH})', parentBase: 'strong (\\ce{NaOH})', phNature: 'Basic (pH > 7)', reason: '\\ce{CH3COO^-} accepts a proton from water generating \\ce{OH^-}.' },
  { formula: '\\ce{Na2CO3}', parentAcid: 'weak (\\ce{H2CO3})', parentBase: 'strong (\\ce{NaOH})', phNature: 'Basic (pH > 7)', reason: '\\ce{CO3^{2-}} hydrolyses strongly to produce \\ce{OH^-}.' },
  { formula: '\\ce{KCN}', parentAcid: 'weak (\\ce{HCN})', parentBase: 'strong (\\ce{KOH})', phNature: 'Basic (pH > 7)', reason: '\\ce{CN^-} is a strong conjugate base.' },
  { formula: '\\ce{NaF}', parentAcid: 'weak (\\ce{HF})', parentBase: 'strong (\\ce{NaOH})', phNature: 'Basic (pH > 7)', reason: '\\ce{F^-} undergoes anionic hydrolysis.' },
  { formula: '\\ce{FeCl3}', parentAcid: 'strong (\\ce{HCl})', parentBase: 'weak (\\ce{Fe(OH)3})', phNature: 'Acidic (pH < 7)', reason: 'High charge density \\ce{[Fe(H2O)6]^{3+}} polarizes O–H bonds.' },
  { formula: '\\ce{Al2(SO4)3}', parentAcid: 'strong (\\ce{H2SO4})', parentBase: 'weak (\\ce{Al(OH)3})', phNature: 'Acidic (pH < 7)', reason: '\\ce{[Al(H2O)6]^{3+}} acts as a Brønsted acid in water.' },
  { formula: '\\ce{NaClO}', parentAcid: 'weak (\\ce{HClO})', parentBase: 'strong (\\ce{NaOH})', phNature: 'Basic (pH > 7)', reason: '\\ce{ClO^-} hydrolyses water forming \\ce{HClO + OH^-}.' },
  { formula: '\\ce{K2SO4}', parentAcid: 'strong (\\ce{H2SO4})', parentBase: 'strong (\\ce{KOH})', phNature: 'Neutral (pH = 7)', reason: 'Both ions come from strong parent electrolytes.' },
];

export const LAB_MIXTURES = [
  { desc: 'ethanol (b.p. 78 °C) and water (b.p. 100 °C)', method: 'Fractional distillation', why: 'Close boiling points ($\\Delta T_b = 22^\\circ\\text{C} < 25^\\circ\\text{C}$) require a fractionating column.' },
  { desc: 'kerosene and aqueous \\ce{NaCl} solution', method: 'Separating funnel', why: 'Immiscible liquids form two distinct density layers.' },
  { desc: 'iodine crystals mixed with dry sand', method: 'Sublimation', why: 'Solid iodine sublimes directly on gentle heating while sand stays behind.' },
  { desc: 'ammonium chloride mixed with sodium chloride', method: 'Sublimation', why: '\\ce{NH4Cl} decomposes/sublimes cleanly on heating and re-deposits on a cool surface.' },
  { desc: 'plant leaf chlorophyll pigments', method: 'Chromatography', why: 'Trace pigments separate by differential adsorption and solubility in a mobile phase.' },
  { desc: 'barium sulfate precipitate in water', method: 'Filtration', why: 'Insoluble solid particles remain trapped on filter paper.' },
  { desc: 'pure water from seawater (collecting the water)', method: 'Simple distillation', why: 'Non-volatile dissolved salts stay behind while water vaporizes and condenses.' },
  { desc: 'hydrated copper(II) sulfate crystals from hot saturated solution', method: 'Crystallisation', why: 'Slow cooling preserves water of crystallisation and yields purer crystals than dryness.' },
  { desc: 'liquid air into \\ce{N2} (−196 °C) and \\ce{O2} (−183 °C)', method: 'Fractional distillation', why: 'Very narrow boiling-point difference ($13^\\circ\\text{C}$) requires multistage fractionation.' },
  { desc: 'red blood cells from blood plasma', method: 'Centrifugation', why: 'High-speed rotation sediments dense fine suspended cells rapidly.' },
  { desc: 'acetone (b.p. 56 °C) and water (b.p. 100 °C)', method: 'Simple distillation', why: 'Wide boiling-point gap ($\\Delta T_b = 44^\\circ\\text{C}$) allows clean separation without tall trays.' },
  { desc: 'iron filings mixed with powdered sulfur', method: 'Magnetic separation', why: 'Ferromagnetic iron is pulled away cleanly from non-magnetic sulfur.' },
];
