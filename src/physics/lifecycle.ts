/**
 * Master lifecycle parameterisation: maps the timeline position t ∈ [0,1]
 * and the environmental parameters to a full vortex state.
 *
 * The intensity curve is NOT a numerical simulation: it is a logistic
 * relaxation toward the environmental potential intensity (in the spirit of
 * DeMaria's SHIPS "intensification toward MPI" predictor and Emanuel's FAST
 * model), with explicit penalty factors for shear ventilation, mid-level
 * dryness and latitude. Each factor's form is documented where defined.
 */
import { computeMPI, type MpiResult } from './mpi';
import { MS_TO_KT } from './constants';
import type { VortexState } from './windField';

export type Phase = 'genesis' | 'intensification' | 'mature' | 'decline';
export type DeclineMode = 'landfall' | 'extratropical';

export interface EnvParams {
  sstC: number; // sea-surface temperature (°C)
  shear: number; // 850–200 hPa vertical wind shear magnitude (m/s)
  shearDirDeg: number; // direction shear points toward (deg from East, CCW)
  latitude: number; // deg, signed
  ckcd: number; // Ck/CD exchange-coefficient ratio
  rhMid: number; // mid-tropospheric relative humidity (0–1)
  declineMode: DeclineMode;
  /** Eyewall-replacement-cycle progress (0 = inactive, 0→1 during mature). */
  ercProgress: number;
}

export const DEFAULT_ENV: EnvParams = {
  sstC: 29,
  shear: 5,
  shearDirDeg: 0,
  latitude: -15, // South-West Indian Ocean by default (La Réunion basin)
  ckcd: 0.9,
  rhMid: 0.65,
  declineMode: 'landfall',
  ercProgress: 0,
};

/** Phase boundaries on the master timeline. */
export const PHASE_BOUNDS: Record<Phase, [number, number]> = {
  genesis: [0, 0.18],
  intensification: [0.18, 0.5],
  mature: [0.5, 0.72],
  decline: [0.72, 1],
};

/** Total lifecycle duration represented by t ∈ [0,1] (hours). ~12 days. */
export const LIFECYCLE_HOURS = 288;

export function phaseAt(t: number): Phase {
  if (t < PHASE_BOUNDS.genesis[1]) return 'genesis';
  if (t < PHASE_BOUNDS.intensification[1]) return 'intensification';
  if (t < PHASE_BOUNDS.mature[1]) return 'mature';
  return 'decline';
}

const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const smoothstep = (a: number, b: number, x: number) => {
  const u = clamp((x - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
};

/**
 * Environmental penalty factors on potential intensity.
 * - Shear: ventilation of the warm core; near-total inhibition above ~20 m/s
 *   (Tang & Emanuel 2010 ventilation index, linearised).
 * - Mid-level RH: dry-air entrainment dilutes eyewall θe.
 * - Latitude: |f| too small below ~5° prevents spin-up (Gray criterion) —
 *   this gates *genesis*, and we let it gate achievable intensity too.
 */
export function envFactors(p: EnvParams) {
  const shearFactor = clamp(1 - 0.045 * Math.max(0, p.shear - 4), 0.15, 1);
  const rhFactor = 0.55 + 0.45 * smoothstep(0.3, 0.7, p.rhMid);
  const latFactor = smoothstep(3, 7, Math.abs(p.latitude));
  return { shearFactor, rhFactor, latFactor };
}

export interface CycloneState {
  t: number;
  phase: Phase;
  vortex: VortexState;
  /** Current max sustained wind (m/s). */
  vmax: number;
  /** Environmental (undisturbed) MPI. */
  mpi: MpiResult;
  /** Achievable intensity after environmental penalties (m/s). */
  vPotEff: number;
  /** Central pressure estimate (hPa). */
  pcHPa: number;
  /** Saffir–Simpson category (−1 = TD, 0 = TS, 1–5). */
  category: number;
  /** Intensification rate over the last 24 h (kt/24h, model-time). */
  rate24h: number;
  /** Rapid intensification flag (≥ 30 kt / 24 h). */
  riActive: boolean;
  /** Genesis feasibility 0–1 (Gray-type aggregate). */
  genesisPotential: number;
  eyeRadiusKm: number;
  hasEye: boolean;
}

/**
 * Intensity along the lifecycle (m/s) before ERC modulation.
 * Genesis: slow organisation; Intensification: logistic growth whose rate is
 * boosted when the environment is very favourable (⇒ emergent RI);
 * Mature: quasi-steady near the effective potential; Decline: exponential
 * decay (Kaplan & DeMaria 1995 inland-decay form) or ET transformation.
 */
function intensityCurve(t: number, vPotEff: number, p: EnvParams): number {
  const v0 = 8; // initial disturbance (m/s)
  const vGen = 16; // end-of-genesis tropical-depression stage
  const [g0, g1] = PHASE_BOUNDS.genesis;
  const [i0, i1] = PHASE_BOUNDS.intensification;
  const [m0, m1] = PHASE_BOUNDS.mature;

  const favor = envFactors(p);
  const favorable =
    favor.shearFactor * favor.rhFactor * smoothstep(27, 30, p.sstC);
  // Logistic growth rate: 0.9 (slow) → 2.6 (RI-capable) over favourability.
  const k = 7 + 9 * favorable;

  if (t <= g0) return v0;
  if (t < g1) {
    const u = (t - g0) / (g1 - g0);
    return v0 + (vGen - v0) * u * u;
  }
  const target = Math.max(vPotEff, vGen + 2);
  if (t < i1) {
    const u = (t - i0) / (i1 - i0);
    // Logistic from vGen toward target
    const A = target / vGen - 1;
    return target / (1 + A * Math.exp(-k * u));
  }
  const vMature = target / (1 + (target / vGen - 1) * Math.exp(-k));
  if (t < m1) {
    // Quasi-steady with a gentle predictability-limited wobble (±3 %).
    const u = (t - m0) / (m1 - m0);
    return vMature * (1 - 0.03 * Math.sin(u * Math.PI * 3));
  }
  // Decline
  const u = (t - m1) / (1 - m1);
  if (p.declineMode === 'landfall') {
    // Kaplan–DeMaria: V(t) = Vb + (R·V0 − Vb)·e^(−αt); efolding ~ 10–12 h.
    const vb = 12;
    return vb + (0.9 * vMature - vb) * Math.exp(-4.5 * u);
  }
  // Extratropical transition: slower wind decay, structure changes dominate.
  return Math.max(18, vMature * (1 - 0.65 * u));
}

/** Saffir–Simpson category from 1-min sustained wind (m/s). */
export function sshsCategory(vms: number): number {
  const kt = vms * MS_TO_KT;
  if (kt < 34) return -1;
  if (kt < 64) return 0;
  if (kt < 83) return 1;
  if (kt < 96) return 2;
  if (kt < 113) return 3;
  if (kt < 137) return 4;
  return 5;
}

/** Gray-type genesis potential aggregate (0–1), for the cyclogenesis module. */
export function genesisPotential(p: EnvParams): number {
  const sst = smoothstep(26, 28.5, p.sstC);
  const shear = 1 - smoothstep(8, 14, p.shear);
  const rh = smoothstep(0.4, 0.65, p.rhMid);
  const lat = smoothstep(4, 7, Math.abs(p.latitude)) *
    (1 - smoothstep(28, 38, Math.abs(p.latitude)));
  return sst * shear * rh * lat;
}

/** RMW parameterisation: contracts as the vortex intensifies (obs: 20–50 km mature). */
function rmwFromIntensity(vmax: number): number {
  return clamp(110 * Math.exp(-vmax / 35) + 24, 24, 110);
}

export function computeCycloneState(t: number, p: EnvParams): CycloneState {
  const phase = phaseAt(t);
  const mpi = computeMPI({ sstC: p.sstC, ckcd: p.ckcd });
  const { shearFactor, rhFactor, latFactor } = envFactors(p);
  const vPotEff = Math.max(0, mpi.vmax * shearFactor * rhFactor * latFactor);

  let vmax = intensityCurve(t, vPotEff, p);

  // --- ERC modulation (mature phase): intensity dip then partial recovery ---
  const erc = phase === 'mature' ? clamp(p.ercProgress, 0, 1) : 0;
  const innerW = 1 - smoothstep(0.35, 0.75, erc); // inner wall dies mid-cycle
  const outerStrength = smoothstep(0.1, 0.45, erc);
  // Outer wall forms at ~2.6·RMW then contracts toward ~1.1·RMW.
  const rmw0 = rmwFromIntensity(vmax);
  const outerR = rmw0 * (2.6 - 1.5 * smoothstep(0.45, 1, erc));
  if (erc > 0) {
    const dip = 0.16 * Math.sin(Math.PI * clamp((erc - 0.2) / 0.7, 0, 1));
    vmax *= 1 - dip;
  }
  // After replacement the (new) RMW is the contracted outer radius.
  const rmwKm = erc > 0.75 ? outerR : rmw0;

  // --- Structure ---
  const isET = phase === 'decline' && p.declineMode === 'extratropical';
  const declineU = phase === 'decline'
    ? (t - PHASE_BOUNDS.mature[1]) / (1 - PHASE_BOUNDS.mature[1])
    : 0;
  const intensityN = clamp(vmax / 75, 0, 1.2);
  // Tilt: shear pushes the upper centre downshear; a strong vortex resists
  // (vertical alignment via inertial stiffness — see the shear module).
  const tiltMag = clamp((p.shear * 9) / (1 + vmax / 18), 0, 90) +
    (isET ? 40 * declineU : 0);
  const dirRad = (p.shearDirDeg * Math.PI) / 180;
  const asymmetry = clamp(
    p.shear / 16 + (isET ? 0.8 * declineU : 0) +
      (phase === 'decline' && !isET ? 0.3 * declineU : 0),
    0,
    0.95,
  );
  const warmCoreK = isET
    ? clamp(12 * intensityN ** 2 * (1 - declineU), 0, 14)
    : clamp(12 * intensityN ** 2, 0, 14);
  const secondary = clamp(
    0.15 + 0.85 * intensityN *
      (phase === 'decline' && !isET ? 1 - 0.7 * declineU : 1),
    0.05,
    1,
  );
  const hasEye = vmax > 33 && phase !== 'genesis';
  const finalRmw = isET ? rmwKm * (1 + 1.6 * declineU) : rmwKm;

  const vortex: VortexState = {
    vmax,
    rmwKm: finalRmw,
    latitude: p.latitude,
    hollandB: clamp(1 + 0.9 * intensityN - (isET ? 0.6 * declineU : 0), 0.9, 2.2),
    tiltXKm: Math.cos(dirRad) * tiltMag,
    tiltYKm: Math.sin(dirRad) * tiltMag,
    asymmetry,
    shearDirDeg: p.shearDirDeg,
    warmCoreK,
    secondary,
    eyeSubsidence: hasEye ? clamp(intensityN, 0, 1) : 0,
    outerEyewall: outerStrength > 0.01
      ? { radiusKm: outerR, strength: outerStrength }
      : undefined,
    innerEyewallWeight: innerW,
  };

  // --- Diagnostics ---
  const dtH = 24 / LIFECYCLE_HOURS; // Δt equivalent to 24 model-hours
  const vPrev = intensityCurve(Math.max(0, t - dtH), vPotEff, p);
  const rate24h = (vmax - vPrev) * MS_TO_KT;
  const pcHPa =
    1013 - (Math.E * 1.15 * vmax * vmax) / Math.max(1, vortex.hollandB) / 100;

  return {
    t,
    phase,
    vortex,
    vmax,
    mpi,
    vPotEff,
    pcHPa,
    category: sshsCategory(vmax),
    rate24h,
    riActive: rate24h >= 30,
    genesisPotential: genesisPotential(p),
    eyeRadiusKm: hasEye ? 0.55 * finalRmw : 0,
    hasEye,
  };
}
