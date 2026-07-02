/**
 * Shared access to the current cyclone state for the 3D layer.
 * computeCycloneState is analytic and cheap, but several components need it
 * every frame — a keyed memo avoids recomputing it 5× per frame.
 */
import { computeCycloneState, type CycloneState, type EnvParams } from '../physics/lifecycle';
import { useSim } from '../state/store';
import { useMemo } from 'react';

let lastKey = '';
let lastState: CycloneState | null = null;

export function getCycloneState(t: number, env: EnvParams): CycloneState {
  const key = `${t.toFixed(5)}|${env.sstC}|${env.shear}|${env.shearDirDeg}|${env.latitude}|${env.ckcd}|${env.rhMid}|${env.declineMode}|${env.ercProgress.toFixed(3)}`;
  if (key !== lastKey || !lastState) {
    lastState = computeCycloneState(t, env);
    lastKey = key;
  }
  return lastState;
}

/** Imperative accessor for useFrame loops (reads the store without subscribing). */
export function getCycloneStateNow(): CycloneState {
  const { t, env } = useSim.getState();
  return getCycloneState(t, env);
}

/** Reactive accessor for render-time consumers. */
export function useCycloneState(): CycloneState {
  const t = useSim((s) => s.t);
  const env = useSim((s) => s.env);
  return useMemo(() => getCycloneState(t, env), [t, env]);
}
