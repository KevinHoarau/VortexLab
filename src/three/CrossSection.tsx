/**
 * Vertical cross-section through the vortex centre (plane y_north = 0),
 * shown in cutaway mode. A 256×96 DataTexture is filled from the analytic
 * fields (v_t, θe, w, T′) — recomputed at most 4×/s while the timeline runs.
 * Resolution note: 256 px over 600 km ⇒ 2.3 km/px, finer than any structure
 * we parameterise (RMW ≥ 24 km), so no visual aliasing.
 */
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { kmToUnits, kmToZ, TROPOPAUSE_KM } from '../physics/constants';
import {
  tangentialWind,
  tempAnomaly,
  thetaEField,
  verticalWind,
  centerAtHeight,
} from '../physics/windField';
import { thetaEMap, tAnomMap, wMap, windMap } from '../physics/colormaps';
import { useSim, type FieldId } from '../state/store';
import { getCycloneStateNow } from './cyclone';
import type { VortexState } from '../physics/windField';

const W = 256;
const H = 96;
const HALF_KM = 300; // section spans ±300 km

export const FIELD_RANGES: Record<FieldId, { min: number; max: number; unit: string }> = {
  vt: { min: 0, max: 80, unit: 'm/s' },
  thetaE: { min: 330, max: 380, unit: 'K' },
  w: { min: -2, max: 10, unit: 'm/s' },
  tanom: { min: -2, max: 12, unit: 'K' },
};

function sample(field: FieldId, xKm: number, zKm: number, s: VortexState): number {
  const [cx, cy] = centerAtHeight(zKm, s);
  const dx = xKm - cx;
  const dy = -cy;
  const r = Math.hypot(dx, dy);
  const phi = Math.atan2(dy, dx);
  switch (field) {
    case 'vt':
      return Math.abs(tangentialWind(r, zKm, s));
    case 'thetaE':
      return thetaEField(r, zKm, s);
    case 'w':
      return verticalWind(r, zKm, phi, s);
    case 'tanom':
      return tempAnomaly(r, zKm, s);
  }
}

const MAPS: Record<FieldId, (t: number) => [number, number, number]> = {
  vt: windMap,
  thetaE: thetaEMap,
  w: wMap,
  tanom: tAnomMap,
};

export function CrossSection() {
  const cutaway = useSim((s) => s.cutaway);
  const field = useSim((s) => s.field);

  const { texture, data } = useMemo(() => {
    const data = new Uint8Array(W * H * 4);
    const texture = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.magFilter = THREE.LinearFilter;
    return { texture, data };
  }, []);

  const lastKey = useRef('');
  const lastTime = useRef(0);

  useFrame(({ clock }) => {
    if (!cutaway) return;
    const st = getCycloneStateNow();
    const key = `${field}|${st.t.toFixed(4)}|${st.vmax.toFixed(2)}|${st.vortex.rmwKm.toFixed(1)}|${st.vortex.tiltXKm.toFixed(1)}`;
    const now = clock.elapsedTime;
    if (key === lastKey.current || now - lastTime.current < 0.25) return;
    lastKey.current = key;
    lastTime.current = now;

    const { min, max } = FIELD_RANGES[field];
    const map = MAPS[field];
    for (let j = 0; j < H; j++) {
      const zKm = 0.1 + (j / (H - 1)) * (TROPOPAUSE_KM - 0.1);
      for (let i = 0; i < W; i++) {
        const xKm = -HALF_KM + (i / (W - 1)) * 2 * HALF_KM;
        const v = sample(field, xKm, zKm, st.vortex);
        const [r, g, b] = map((v - min) / (max - min));
        const o = (j * W + i) * 4;
        data[o] = r * 255;
        data[o + 1] = g * 255;
        data[o + 2] = b * 255;
        data[o + 3] = 235;
      }
    }
    texture.needsUpdate = true;
  });

  if (!cutaway) return null;
  const w = kmToUnits(2 * HALF_KM);
  const h = kmToZ(TROPOPAUSE_KM);
  return (
    <group>
      <mesh position={[0, h / 2, 0]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
      </mesh>
      {/* thin frame for readability */}
      <lineSegments position={[0, h / 2, 0.001]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(w, h)]} />
        <lineBasicMaterial color="#8ea0bd" />
      </lineSegments>
    </group>
  );
}
