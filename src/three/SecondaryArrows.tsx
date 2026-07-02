/**
 * Secondary-circulation arrows on the cutaway plane: instanced cones sampling
 * (u_r, w) on an r–z grid. They make the in–up–out overturning readable even
 * when the particle cloud is busy. One InstancedMesh → one draw call.
 * Note: arrow lengths use the same visual scale for u_r and w, i.e. they
 * inherit the ×9 vertical exaggeration of the scene — stated in the legend.
 */
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { kmToUnits, kmToZ, TROPOPAUSE_KM, Z_UNITS_PER_KM, KM_PER_UNIT } from '../physics/constants';
import { radialWind, verticalWind } from '../physics/windField';
import { useSim } from '../state/store';
import { getCycloneStateNow } from './cyclone';

const NR = 13; // radial samples on each side
const NZ = 7;
const COUNT = NR * NZ * 2;

export function SecondaryArrows() {
  const cutaway = useSim((s) => s.cutaway);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const lastKey = useRef('');

  useFrame(() => {
    if (!cutaway || !meshRef.current) return;
    const st = getCycloneStateNow();
    const key = `${st.t.toFixed(3)}|${st.vmax.toFixed(1)}|${st.vortex.rmwKm.toFixed(1)}`;
    if (key === lastKey.current) return;
    lastKey.current = key;
    const s = st.vortex;

    let idx = 0;
    for (let side = -1; side <= 1; side += 2) {
      for (let iz = 0; iz < NZ; iz++) {
        const zKm = 0.5 + (iz / (NZ - 1)) * (TROPOPAUSE_KM - 1.5);
        for (let ir = 0; ir < NR; ir++) {
          const rKm = 25 + (ir / (NR - 1)) * 265;
          const ur = radialWind(rKm, zKm, s) * side; // + = away from axis on this side
          const w = verticalWind(rKm, zKm, side > 0 ? 0 : Math.PI, s);
          // scene-space vector (inherits vertical exaggeration):
          const vx = (ur / KM_PER_UNIT) * 1;
          const vy = w * Z_UNITS_PER_KM;
          const mag = Math.hypot(vx, vy);
          const len = Math.min(0.55, mag * 3.2);
          dummy.position.set(side * kmToUnits(rKm), kmToZ(zKm), 0.005);
          if (len < 0.04) {
            dummy.scale.setScalar(0.0001); // hide negligible arrows
          } else {
            dummy.scale.set(0.5 * len, len, 0.5 * len);
            dummy.rotation.set(0, 0, Math.atan2(vy, vx) - Math.PI / 2);
            // cone geometry points +y; rotate so it points along (vx, vy)
          }
          dummy.updateMatrix();
          meshRef.current.setMatrixAt(idx++, dummy.matrix);
        }
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!cutaway) return null;
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]} frustumCulled={false}>
      <coneGeometry args={[0.12, 1, 6]} />
      <meshBasicMaterial color="#f5f7fa" transparent opacity={0.9} />
    </instancedMesh>
  );
}
