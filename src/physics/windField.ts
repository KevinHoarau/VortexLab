/**
 * Analytic, parameterised 3-D wind & thermodynamic fields of the vortex.
 *
 * Design choice (stated in the README): we do NOT integrate the equations of
 * motion. We compose peer-reviewed *diagnostic* profiles — Holland (1980)
 * gradient wind, a thermal-wind-consistent vertical decay, and a kinematic
 * sketch of the secondary (in–up–out) circulation — so that every rendered
 * structure has the right magnitude, sign and location, at negligible cost.
 * Mass continuity is honoured qualitatively (inflow ↔ eyewall updraft ↔
 * outflow), not numerically.
 */
import { RHO_AIR, coriolis, TROPOPAUSE_KM } from './constants';
import { thetaE } from './thermo';

export interface VortexState {
  /** Max gradient-level tangential wind (m/s). */
  vmax: number;
  /** Radius of maximum wind (km). */
  rmwKm: number;
  /** Latitude (deg, signed: negative = Southern Hemisphere). */
  latitude: number;
  /** Holland pressure-profile shape parameter (1.0–2.5). */
  hollandB: number;
  /** Horizontal displacement of the tropopause-level centre (km, x = east). */
  tiltXKm: number;
  tiltYKm: number;
  /** Wavenumber-1 convective asymmetry amplitude (0–1), max downshear-left (NH). */
  asymmetry: number;
  /** Direction the shear vector points TOWARD (deg, math convention from +x). */
  shearDirDeg: number;
  /** Warm-core temperature anomaly (K), for the T′/θe fields. */
  warmCoreK: number;
  /** Strength of the secondary circulation, 0–1 (scales u_r and w). */
  secondary: number;
  /** Eye subsidence strength 0–1. */
  eyeSubsidence: number;
  /** Optional concentric (outer) eyewall for the ERC module. */
  outerEyewall?: { radiusKm: number; strength: number };
  /** Weight of the inner eyewall during ERC (1 = intact). */
  innerEyewallWeight: number;
}

const H = TROPOPAUSE_KM; // km — vertical extent of the vortex

/** Central pressure deficit (hPa) implied by Holland's profile at r = RMW. */
export function pressureDeficit(vmax: number, hollandB: number): number {
  // Vmax² = B·Δp/(ρ·e)  (cyclostrophic limit at r = RMW)
  return (Math.E * RHO_AIR * vmax * vmax) / hollandB / 100;
}

/**
 * Holland (1980) gradient wind at radius r (km), gradient level (~1 km).
 * V(r) = √[ B·Δp/ρ · (Rm/r)^B · e^(−(Rm/r)^B) + (rf/2)² ] − r|f|/2
 * Valid outside the immediate centre; V(0) = 0 by construction.
 */
export function hollandWind(
  rKm: number,
  vmax: number,
  rmwKm: number,
  B: number,
  latitude: number,
): number {
  if (rKm <= 0.05) return 0;
  const f = Math.abs(coriolis(latitude));
  const r = rKm * 1000;
  const dp = pressureDeficit(vmax, B) * 100; // Pa
  const x = Math.pow((rmwKm * 1000) / r, B);
  const cyclo = (B * dp * x * Math.exp(-x)) / RHO_AIR;
  const rf2 = (r * f) / 2;
  return Math.sqrt(Math.max(0, cyclo + rf2 * rf2)) - rf2;
}

/**
 * Vertical modulation of the tangential wind.
 * Thermal-wind balance: a warm core ⇒ ∂v/∂z < 0; the cyclone weakens with
 * height and reverses into an anticyclone near the outflow (z ≳ 13 km).
 * Below ~1.5 km, surface friction reduces v to ~85 % of gradient value.
 */
export function verticalDecay(zKm: number, warmCoreK: number): number {
  const bl = zKm < 1.5 ? 0.85 + 0.15 * (zKm / 1.5) : 1;
  const zn = Math.min(1, Math.max(0, (zKm - 1.5) / (H - 1.5)));
  // Decay amplitude grows with warm-core strength (thermal wind ∝ ∂T'/∂r).
  const gamma = 0.75 + 0.45 * Math.min(1, warmCoreK / 10);
  const upper = 1 - gamma * Math.pow(zn, 1.6);
  return bl * upper;
}

/** Sloped eyewall: RMW increases with height (M-surfaces flare outward). */
export function rmwAtHeight(rmwKm: number, zKm: number): number {
  return rmwKm * (1 + 0.7 * Math.min(1, zKm / H));
}

/** Tangential wind (m/s, signed by hemisphere) at (rKm, zKm). */
export function tangentialWind(rKm: number, zKm: number, s: VortexState): number {
  let v =
    hollandWind(rKm, s.vmax, s.rmwKm, s.hollandB, s.latitude) *
    s.innerEyewallWeight;
  if (s.outerEyewall && s.outerEyewall.strength > 0.01) {
    const vOuter =
      hollandWind(rKm, s.vmax * 0.85, s.outerEyewall.radiusKm, 1.2, s.latitude) *
      s.outerEyewall.strength;
    // Concentric structure: take the envelope (moat keeps the local minimum).
    v = Math.max(v, vOuter);
  }
  const hemi = s.latitude >= 0 ? 1 : -1; // cyclonic sense
  return hemi * v * verticalDecay(zKm, s.warmCoreK);
}

/** Boundary-layer radial inflow shape: peaks near 2·RMW, →0 at centre & far field. */
function inflowShape(rKm: number, rmwKm: number): number {
  const rn = rKm / (1.8 * rmwKm);
  return rn * Math.exp(1 - rn);
}

/** Radial wind (m/s, + outward) at (rKm, zKm). */
export function radialWind(rKm: number, zKm: number, s: VortexState): number {
  const U0 = 0.28 * s.vmax * s.secondary; // peak BL inflow ~25–30 % of Vmax
  const inflow = -U0 * inflowShape(rKm, s.rmwKm) * Math.exp(-zKm / 1.2);
  // Upper-level outflow: broad, above ~11 km, peaking near 3–5 RMW.
  const zn = Math.max(0, (zKm - 0.65 * H) / (0.35 * H));
  const rn = rKm / (3.5 * s.rmwKm);
  const outflow = 0.35 * s.vmax * s.secondary * (rn * Math.exp(1 - rn)) * zn * zn;
  return inflow + outflow;
}

/**
 * Vertical velocity (m/s) at (rKm, zKm, azimuth φ).
 * Eyewall updraft ~5–10 m/s (hot-tower scale), eye subsidence ~ −0.1 to −1 m/s
 * (we exaggerate to −1.5 for legibility — flagged in the module text).
 */
export function verticalWind(
  rKm: number,
  zKm: number,
  phi: number,
  s: VortexState,
): number {
  const zShape = Math.pow(Math.sin(Math.PI * Math.min(1, zKm / H)), 0.8);
  const rm = rmwAtHeight(s.rmwKm, zKm);
  const sigma = 0.35 * s.rmwKm;
  let w =
    8 *
    s.secondary *
    s.innerEyewallWeight *
    Math.exp(-((rKm - rm) ** 2) / (2 * sigma * sigma)) *
    zShape;
  if (s.outerEyewall && s.outerEyewall.strength > 0.01) {
    const rmO = rmwAtHeight(s.outerEyewall.radiusKm, zKm);
    w +=
      7 *
      s.secondary *
      s.outerEyewall.strength *
      Math.exp(-((rKm - rmO) ** 2) / (2 * (0.45 * s.rmwKm) ** 2)) *
      zShape;
  }
  // Wavenumber-1 asymmetry: convection maximised downshear-left (NH).
  if (s.asymmetry > 0.01) {
    const hemi = s.latitude >= 0 ? 1 : -1;
    const phiMax = (s.shearDirDeg * Math.PI) / 180 + (hemi * Math.PI) / 2;
    w *= 1 + s.asymmetry * Math.cos(phi - phiMax);
  }
  // Eye subsidence (adiabatic warming → warm core).
  w -=
    1.5 *
    s.eyeSubsidence *
    Math.exp(-((rKm / (0.55 * s.rmwKm)) ** 2)) *
    Math.sin(Math.PI * Math.min(1, zKm / H));
  return w;
}

/** Effective vortex centre at height z (tilt grows linearly with height). */
export function centerAtHeight(zKm: number, s: VortexState): [number, number] {
  const t = Math.min(1, zKm / H);
  return [s.tiltXKm * t, s.tiltYKm * t];
}

/**
 * Full wind vector (m/s, [east, north, up]) at physical point
 * (xKm east, yKm north, zKm up), centre at origin.
 */
export function windVector(
  xKm: number,
  yKm: number,
  zKm: number,
  s: VortexState,
): [number, number, number] {
  const [cx, cy] = centerAtHeight(zKm, s);
  const dx = xKm - cx;
  const dy = yKm - cy;
  const r = Math.hypot(dx, dy);
  const phi = Math.atan2(dy, dx);
  const vt = tangentialWind(r, zKm, s);
  const ur = radialWind(r, zKm, s);
  const w = verticalWind(r, zKm, phi, s);
  const cosP = r > 1e-6 ? dx / r : 1;
  const sinP = r > 1e-6 ? dy / r : 0;
  // tangential unit vector for positive (counter-clockwise) v: (−sinφ, cosφ)
  return [-vt * sinP + ur * cosP, vt * cosP + ur * sinP, w];
}

/** Warm-core temperature anomaly T′(r,z) in K — max in mid-upper eye. */
export function tempAnomaly(rKm: number, zKm: number, s: VortexState): number {
  const rShape = Math.exp(-((rKm / (1.4 * s.rmwKm)) ** 2));
  const zShape = Math.exp(-(((zKm - 0.55 * H) / (0.28 * H)) ** 2));
  return s.warmCoreK * rShape * zShape;
}

/**
 * θe(r,z) field (K) for the cross-section — a parameterised composite:
 * high θe in the boundary layer (ocean source), mid-level minimum in the
 * environment, moist-neutral (nearly constant-θe) column in the eyewall,
 * and very high θe in the eye (subsidence + surface fluxes under light wind).
 */
export function thetaEField(rKm: number, zKm: number, s: VortexState): number {
  const thetaESurfEnv = thetaE(300, 1013, 0.8); // ~355 K ambient BL
  const midMin = thetaESurfEnv - 20; // classic tropical mid-level θe minimum
  const zn = Math.min(1, zKm / H);
  // Environment profile: min near z/H ≈ 0.35, recovers aloft (θe → θe,s*)
  const envProfile =
    midMin + (thetaESurfEnv - midMin) * (Math.abs(zn - 0.35) / 0.65) ** 1.3;
  const env = zn < 0.08 ? thetaESurfEnv : Math.min(envProfile, thetaESurfEnv + 8);
  // Eyewall: moist-neutral column at θe ≈ θe surface + WISHE enhancement.
  const rm = rmwAtHeight(s.rmwKm, zKm);
  const wall = Math.exp(-(((rKm - rm) / (0.5 * s.rmwKm)) ** 2));
  const wishe = 6 + 14 * Math.min(1, s.vmax / 70); // enhancement grows with wind
  const eye = Math.exp(-((rKm / (0.6 * s.rmwKm)) ** 2));
  return env + wall * (thetaESurfEnv + wishe - env) * s.innerEyewallWeight +
    eye * (wishe + 4) * s.eyeSubsidence;
}

/**
 * Rossby radius of deformation L_R = NH/√(ζ+f)(2V/r+f) — simplified here as
 * NH/|f_eff| with f_eff including curvature vorticity; used in the dynamics
 * module to discuss heat confinement (inertial stiffness of the core).
 */
export function rossbyRadiusKm(vmax: number, rmwKm: number, latitude: number): number {
  const N = 1.2e-2; // s⁻¹ — moist tropical static stability (N ~ 10⁻² s⁻¹)
  const Hm = 12e3; // m — depth scale
  const f = Math.abs(coriolis(latitude)) + 1e-9;
  const zeta = (2 * vmax) / (rmwKm * 1000); // core relative vorticity scale
  const inertial = Math.sqrt((zeta + f) * ((2 * vmax) / (rmwKm * 1000) + f));
  return (N * Hm) / inertial / 1000;
}
