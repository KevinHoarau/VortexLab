/**
 * Moist thermodynamics — standard approximations, each with its stated
 * domain of validity. All temperatures in K, pressures in hPa unless noted.
 */
import { CP, LV, EPSILON } from './constants';

/**
 * Saturation vapour pressure over liquid water (hPa).
 * Bolton (1980) fit — accurate to 0.1 % for −35 °C < T < 35 °C.
 */
export function esat(T: number): number {
  const Tc = T - 273.15;
  return 6.112 * Math.exp((17.67 * Tc) / (Tc + 243.5));
}

/** Saturation mixing ratio (kg/kg) at temperature T and pressure p (hPa). */
export function rsat(T: number, p: number): number {
  const es = esat(T);
  return (EPSILON * es) / (p - es);
}

/** Mixing ratio (kg/kg) from relative humidity (0–1). */
export function mixingRatio(T: number, p: number, rh: number): number {
  const e = rh * esat(T);
  return (EPSILON * e) / (p - e);
}

/**
 * Moist static enthalpy per unit mass, k = cp·T + Lv·q (J/kg).
 * This is the quantity exchanged with the ocean in Emanuel's Carnot view;
 * geopotential (g·z) is omitted because we evaluate k at fixed low levels.
 */
export function moistEnthalpy(T: number, q: number): number {
  return CP * T + LV * q;
}

/** Saturation moist enthalpy k* at SST and surface pressure. */
export function saturationEnthalpy(Ts: number, p: number): number {
  return moistEnthalpy(Ts, rsat(Ts, p));
}

/**
 * Equivalent potential temperature θe (K) — Bolton (1980) eq. 43 simplified
 * (pseudo-adiabatic). Good to ~0.5 K in the tropical range; sufficient here
 * since θe is used as a *visual* field, not for numerics.
 */
export function thetaE(T: number, p: number, rh: number): number {
  const r = mixingRatio(T, p, rh);
  const e = rh * esat(T);
  // Temperature at the lifting condensation level (Bolton eq. 21):
  const Tl = 2840 / (3.5 * Math.log(T) - Math.log(Math.max(e, 1e-6)) - 4.805) + 55;
  const theta = T * Math.pow(1000 / p, 0.2854 * (1 - 0.28 * r));
  return theta * Math.exp(((3.376 / Tl - 0.00254) * r * 1000) * (1 + 0.81 * r));
}

/** Carnot efficiency between warm source Ts and cold sink T0 (K). */
export function carnotEfficiency(Ts: number, T0: number): number {
  return (Ts - T0) / Ts;
}
