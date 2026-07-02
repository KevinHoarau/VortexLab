/**
 * Physical constants (SI) and scene-scaling conventions.
 *
 * Scene convention: the 3D scene is non-dimensionalised.
 *  - Horizontal: 1 scene unit = KM_PER_UNIT km. Domain radius ~600 km.
 *  - Vertical:   exaggerated by VERTICAL_EXAGGERATION so that the ~16 km deep
 *    troposphere is readable next to a ~600 km wide vortex. A true-aspect
 *    cyclone is a "pancake" (aspect ratio ~1/40) — unusable pedagogically.
 *    The exaggeration factor is displayed in the UI legend for honesty.
 */

// --- Thermodynamics ---
export const CP = 1005.7; // J kg⁻¹ K⁻¹ — specific heat of dry air at constant p
export const LV = 2.501e6; // J kg⁻¹ — latent heat of vaporisation at 0 °C
export const RD = 287.04; // J kg⁻¹ K⁻¹ — gas constant, dry air
export const RV = 461.5; // J kg⁻¹ K⁻¹ — gas constant, water vapour
export const EPSILON = RD / RV; // ≈ 0.622
export const G = 9.81; // m s⁻²

// --- Rotation ---
export const OMEGA = 7.292e-5; // s⁻¹ — Earth angular velocity
/** Coriolis parameter f = 2Ω sin(φ). */
export const coriolis = (latDeg: number) =>
  2 * OMEGA * Math.sin((latDeg * Math.PI) / 180);
/** Beta = df/dy = 2Ω cos(φ)/a. */
export const beta = (latDeg: number) =>
  (2 * OMEGA * Math.cos((latDeg * Math.PI) / 180)) / 6.371e6;

// --- Reference atmosphere (tropical mean) ---
export const P_SURFACE = 1013; // hPa — ambient surface pressure
export const RHO_AIR = 1.15; // kg m⁻³ — boundary-layer air density
export const TROPOPAUSE_KM = 16; // tropical tropopause height
export const T_TROPOPAUSE = 200; // K — typical outflow temperature

// --- Scene scaling ---
export const KM_PER_UNIT = 60; // 1 scene unit = 60 km horizontally
export const DOMAIN_RADIUS_KM = 600;
export const DOMAIN_RADIUS = DOMAIN_RADIUS_KM / KM_PER_UNIT; // = 10 units
/** Vertical: 16 km mapped to ~2.4 units → exaggeration = (2.4·60)/16 = 9. */
export const Z_UNITS_PER_KM = 0.15;
export const VERTICAL_EXAGGERATION =
  (Z_UNITS_PER_KM * KM_PER_UNIT) / 1; // = 9
export const TOP_Z = TROPOPAUSE_KM * Z_UNITS_PER_KM; // scene top ≈ 2.4

export const kmToUnits = (km: number) => km / KM_PER_UNIT;
export const unitsToKm = (u: number) => u * KM_PER_UNIT;
export const kmToZ = (km: number) => km * Z_UNITS_PER_KM;
export const zToKm = (z: number) => z / Z_UNITS_PER_KM;

// --- Unit helpers ---
export const MS_TO_KT = 1.94384;
export const KT_TO_MS = 1 / MS_TO_KT;
