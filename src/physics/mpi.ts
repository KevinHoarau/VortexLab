/**
 * Maximum Potential Intensity (MPI) — Emanuel (1986, 1995) steady-state
 * Carnot-like closure:
 *
 *   V²max ≈ (Ck/CD) · (Ts − T0)/T0 · (k*s − kb)
 *
 * Hypotheses (stated in the UI):
 *  - axisymmetric, steady, gradient- and hydrostatic-balanced vortex;
 *  - slantwise moist neutrality along eyewall angular-momentum surfaces
 *    (saturated eyewall ascent);
 *  - dissipation confined to the surface layer; outflow at temperature T0.
 * Note the thermodynamic-efficiency factor uses T0 in the denominator
 * (dissipative heating recycled at the surface, Bister & Emanuel 1998),
 * not Ts as in a textbook Carnot engine — this raises MPI by ~50 %.
 */
import {
  P_SURFACE,
  T_TROPOPAUSE,
} from './constants';
import { moistEnthalpy, mixingRatio, rsat, saturationEnthalpy } from './thermo';

export interface MpiInput {
  /** Sea-surface temperature (°C). */
  sstC: number;
  /** Outflow (tropopause) temperature (K). */
  T0?: number;
  /** Exchange-coefficient ratio Ck/CD (dimensionless, ~0.5–1.2). */
  ckcd: number;
  /** Boundary-layer relative humidity of ambient inflow air (0–1). */
  rhBL?: number;
  /** Ambient surface pressure (hPa). */
  ps?: number;
}

export interface MpiResult {
  /** Potential intensity (m/s). */
  vmax: number;
  /** Thermodynamic efficiency (Ts−T0)/T0 as used in the MPI formula. */
  efficiency: number;
  /** Classical Carnot efficiency (Ts−T0)/Ts, for comparison. */
  carnot: number;
  /** Air–sea enthalpy disequilibrium k*s − kb (J/kg). */
  dk: number;
  /** Saturation enthalpy at the sea surface (J/kg). */
  ks: number;
  /** Boundary-layer enthalpy (J/kg). */
  kb: number;
}

/**
 * Compute Emanuel MPI. The enthalpy disequilibrium is evaluated at ambient
 * pressure; evaluating k*s at the (lower) eyewall surface pressure would add
 * a positive feedback (~10–20 % on Vmax) that we deliberately neglect —
 * consistent with the simplest closed-form MPI shown in the UI.
 */
export function computeMPI({
  sstC,
  T0 = T_TROPOPAUSE,
  ckcd,
  rhBL = 0.8,
  ps = P_SURFACE,
}: MpiInput): MpiResult {
  const Ts = sstC + 273.15;
  // Boundary-layer air is typically ~1 K cooler than the sea surface.
  const Tb = Ts - 1;
  const ks = saturationEnthalpy(Ts, ps);
  const kb = moistEnthalpy(Tb, mixingRatio(Tb, ps, rhBL));
  const dk = Math.max(0, ks - kb);
  const efficiency = Math.max(0, (Ts - T0) / T0);
  const carnot = Math.max(0, (Ts - T0) / Ts);
  const v2 = ckcd * efficiency * dk;
  return { vmax: Math.sqrt(Math.max(0, v2)), efficiency, carnot, dk, ks, kb };
}

/** Saturation mixing ratio at the sea surface — exposed for the thermo module UI. */
export function qsatSurface(sstC: number, ps = P_SURFACE): number {
  return rsat(sstC + 273.15, ps);
}
