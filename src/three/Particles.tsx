/**
 * Wind-field particle system: a single THREE.Points cloud advected by the
 * analytic 3-D wind (primary + secondary circulation combined — that IS the
 * real flow, so parcels naturally spiral in, rise in the eyewall and fan out
 * in the outflow). Colour = local wind speed (windMap), consistent with the
 * cross-section and legends.
 *
 * Budget: 3500 particles in one draw call (Points). Positions/colours are
 * mutated in place — no per-frame allocation.
 */
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  DOMAIN_RADIUS_KM,
  KM_PER_UNIT,
  TROPOPAUSE_KM,
  Z_UNITS_PER_KM,
} from '../physics/constants';
import { windVector } from '../physics/windField';
import { windMap } from '../physics/colormaps';
import { useSim } from '../state/store';
import { getCycloneStateNow } from './cyclone';

const N = 3500;
/**
 * Model-time acceleration: at 60 m/s a parcel at RMW ~30 km has an orbital
 * period ≈ 52 min; ×220 makes one orbit ≈ 14 s of wall time — readable
 * rotation without strobing.
 */
const TIME_SCALE = 220;
const MAX_DT = 0.05; // s — clamp wall dt (tab refocus) to avoid teleporting

/** Physics (x east, y north, z up, km) → scene (x, y up, z = −north). */
const toScene = (out: THREE.Vector3, xKm: number, yKm: number, zKm: number) =>
  out.set(xKm / KM_PER_UNIT, zKm * Z_UNITS_PER_KM, -yKm / KM_PER_UNIT);

function respawn(pos: Float32Array, i: number, age: Float32Array) {
  // Re-inject in the boundary-layer inflow annulus — parcels then follow the
  // in–up–out secondary circulation on their own.
  const r = 80 + Math.random() * (DOMAIN_RADIUS_KM - 120);
  const phi = Math.random() * Math.PI * 2;
  const z = Math.random() * 2.5;
  pos[i * 3] = r * Math.cos(phi);
  pos[i * 3 + 1] = r * Math.sin(phi);
  pos[i * 3 + 2] = z;
  age[i] = Math.random() * 30;
}

export function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { gl } = useThree();
  const cutaway = useSim((s) => s.cutaway);

  // Physical positions (km) kept separately from the GPU buffer (scene units).
  const { physPos, ages, positions, colors } = useMemo(() => {
    const physPos = new Float32Array(N * 3);
    const ages = new Float32Array(N);
    const positions = new Float32Array(N * 3);
    const colors = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      respawn(physPos, i, ages);
      ages[i] = Math.random() * 60; // desynchronise initial ages
    }
    return { physPos, ages, positions, colors };
  }, []);

  const clipPlanes = useMemo(
    () => [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)],
    [],
  );
  useEffect(() => {
    gl.localClippingEnabled = true;
  }, [gl]);

  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, MAX_DT) * TIME_SCALE;
    const st = getCycloneStateNow();
    const s = st.vortex;
    const posAttr = pointsRef.current!.geometry.getAttribute(
      'position',
    ) as THREE.BufferAttribute;
    const colAttr = pointsRef.current!.geometry.getAttribute(
      'color',
    ) as THREE.BufferAttribute;

    for (let i = 0; i < N; i++) {
      let x = physPos[i * 3];
      let y = physPos[i * 3 + 1];
      let z = physPos[i * 3 + 2];
      const [u, v, w] = windVector(x, y, z, s);
      // m/s → km per model-second
      x += (u * dt) / 1000;
      y += (v * dt) / 1000;
      z += (w * dt) / 1000;
      ages[i] += dt / TIME_SCALE;

      const r = Math.hypot(x, y);
      if (
        r > DOMAIN_RADIUS_KM ||
        z > TROPOPAUSE_KM ||
        z < 0 ||
        ages[i] > 90 ||
        // Parcels parked in the calm eye (|wind| ~ 0) are recycled early.
        (r < 5 && Math.abs(w) < 0.05)
      ) {
        respawn(physPos, i, ages);
      } else {
        physPos[i * 3] = x;
        physPos[i * 3 + 1] = y;
        physPos[i * 3 + 2] = z;
      }

      toScene(tmp, physPos[i * 3], physPos[i * 3 + 1], physPos[i * 3 + 2]);
      posAttr.setXYZ(i, tmp.x, tmp.y, tmp.z);

      const speed = Math.hypot(u, v, w);
      const [cr, cg, cb] = windMap(speed / 80);
      colAttr.setXYZ(i, cr, cg, cb);
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        clippingPlanes={cutaway ? clipPlanes : []}
      />
    </points>
  );
}
