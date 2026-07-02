/**
 * Physically-coded colour maps, shared between 3D materials, cross-section
 * textures and HUD legends so the colour language is consistent everywhere.
 * Piecewise-linear interpolation over hand-picked stops (perceptually ordered).
 */
export type RGB = [number, number, number];
export type Colormap = (t: number) => RGB;

function makeMap(stops: Array<[number, RGB]>): Colormap {
  return (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    for (let i = 1; i < stops.length; i++) {
      if (x <= stops[i][0]) {
        const [x0, c0] = stops[i - 1];
        const [x1, c1] = stops[i];
        const u = x1 > x0 ? (x - x0) / (x1 - x0) : 0;
        return [
          c0[0] + (c1[0] - c0[0]) * u,
          c0[1] + (c1[1] - c0[1]) * u,
          c0[2] + (c1[2] - c0[2]) * u,
        ];
      }
    }
    return stops[stops.length - 1][1];
  };
}

/** Tangential wind |v| — dark blue → cyan → yellow → red → magenta (like radar). */
export const windMap = makeMap([
  [0, [0.05, 0.08, 0.35]],
  [0.25, [0.05, 0.55, 0.85]],
  [0.5, [0.35, 0.85, 0.35]],
  [0.7, [0.98, 0.85, 0.15]],
  [0.87, [0.95, 0.25, 0.1]],
  [1, [0.85, 0.1, 0.65]],
]);

/** θe — cold/dry blue → neutral → warm/moist red (thermo variable). */
export const thetaEMap = makeMap([
  [0, [0.15, 0.25, 0.65]],
  [0.35, [0.35, 0.7, 0.85]],
  [0.55, [0.95, 0.95, 0.75]],
  [0.75, [0.98, 0.6, 0.2]],
  [1, [0.8, 0.05, 0.1]],
]);

/** Vertical velocity w — diverging: subsidence brown → 0 grey → updraft blue-violet. */
export const wMap = makeMap([
  [0, [0.55, 0.35, 0.12]],
  [0.5, [0.2, 0.2, 0.25]],
  [0.75, [0.25, 0.55, 0.95]],
  [1, [0.75, 0.4, 1.0]],
]);

/** Temperature anomaly T′ — diverging blue/white/red. */
export const tAnomMap = makeMap([
  [0, [0.2, 0.35, 0.85]],
  [0.5, [0.95, 0.95, 0.95]],
  [1, [0.9, 0.15, 0.1]],
]);

/** Relative humidity — dry ochre → moist deep green/blue. */
export const rhMap = makeMap([
  [0, [0.65, 0.5, 0.25]],
  [0.5, [0.85, 0.85, 0.7]],
  [0.8, [0.25, 0.65, 0.45]],
  [1, [0.1, 0.4, 0.7]],
]);

/**
 * SST — kept within ocean hues (navy → teal → warm turquoise) so the sea
 * still reads as water at 30 °C; the warm end brightens rather than turning
 * land-like orange.
 */
export const sstMap = makeMap([
  [0, [0.02, 0.08, 0.25]],
  [0.4, [0.03, 0.22, 0.45]],
  [0.65, [0.05, 0.38, 0.52]],
  [0.85, [0.1, 0.52, 0.55]],
  [1, [0.2, 0.62, 0.55]],
]);

export function rgbToCss([r, g, b]: RGB): string {
  return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
}

/** CSS linear-gradient for legend bars. */
export function gradientCss(map: Colormap, steps = 12): string {
  const stops: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    stops.push(`${rgbToCss(map(t))} ${Math.round(t * 100)}%`);
  }
  return `linear-gradient(90deg, ${stops.join(', ')})`;
}
