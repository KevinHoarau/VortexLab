/**
 * Solid/translucent structural elements of the vortex:
 *  - sloped eyewall (lathe of r(z) = RMW·(1+0.7 z/H) — M-surfaces flare out),
 *  - optional concentric outer eyewall (ERC module),
 *  - cirrus outflow canopy rotating ANTIcyclonically (sign flip is physical:
 *    the warm core reverses the vertical wind shear → anticyclone aloft),
 *  - warm-core glow (additive sprite, revealed by the cutaway),
 *  - logarithmic-spiral rainbands (crossing angle ~15–25°, obs. range).
 * The whole group leans downshear: we render tilt as a rigid lean, an
 * accepted visual shorthand for the true differential displacement.
 */
import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  kmToUnits,
  kmToZ,
  TROPOPAUSE_KM,
  TOP_Z,
} from '../physics/constants';
import { useSim } from '../state/store';
import { getCycloneStateNow, useCycloneState } from './cyclone';

const WALL_BASE_KM = 1;
const WALL_TOP_KM = 14.5;

/** Unit-RMW eyewall profile (lathe); horizontal scale applied per frame. */
function useWallGeometry() {
  return useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const n = 24;
    for (let i = 0; i <= n; i++) {
      const zKm = WALL_BASE_KM + (i / n) * (WALL_TOP_KM - WALL_BASE_KM);
      // radius for RMW = 1 km (linear in RMW ⇒ pure XZ scaling suffices)
      const r = kmToUnits(1 + 0.7 * (zKm / TROPOPAUSE_KM));
      pts.push(new THREE.Vector2(r, kmToZ(zKm)));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, []);
}

function useGlowTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,80,40,0.9)');
    g.addColorStop(0.45, 'rgba(255,120,50,0.35)');
    g.addColorStop(1, 'rgba(255,120,50,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
}

function useCanopyTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const ctx = c.getContext('2d')!;
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
    g.addColorStop(0, 'rgba(235,240,248,0.85)');
    g.addColorStop(0.55, 'rgba(225,232,244,0.55)');
    g.addColorStop(1, 'rgba(220,228,244,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    // Faint spiral striations (cirrus banding) for a sense of rotation.
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 2;
    for (let a = 0; a < 6; a++) {
      ctx.beginPath();
      for (let s = 0; s < 60; s++) {
        const th = a + s * 0.09;
        const r = 14 * Math.exp(0.35 * s * 0.09);
        const x = 128 + r * Math.cos(th);
        const y = 128 + r * Math.sin(th);
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    return new THREE.CanvasTexture(c);
  }, []);
}

/** Log-spiral rainband curve at low levels (physics coords → scene). */
function bandCurve(rmwKm: number, phase: number, hemi: number): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  const b = 0.32; // pitch → crossing angle atan(b) ≈ 18°
  for (let i = 0; i <= 40; i++) {
    const th = (i / 40) * 2.4 * Math.PI;
    const rKm = 1.8 * rmwKm * Math.exp(b * th);
    if (rKm > 560) break;
    // Cyclonic wrapping: hemisphere flips the spiral sense.
    const ang = hemi * -th + phase;
    const x = rKm * Math.cos(ang);
    const y = rKm * Math.sin(ang);
    const zKm = 1.2 + 0.4 * Math.sin(i * 0.5);
    pts.push(new THREE.Vector3(kmToUnits(x), kmToZ(zKm), -kmToUnits(y)));
  }
  return new THREE.CatmullRomCurve3(pts);
}

export function CycloneStructure() {
  const st = useCycloneState();
  const s = st.vortex;
  const cutaway = useSim((s) => s.cutaway);
  const { gl } = useThree();
  gl.localClippingEnabled = true;

  const wallGeo = useWallGeometry();
  const glowTex = useGlowTexture();
  const canopyTex = useCanopyTexture();
  const canopyRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const clipPlanes = useMemo(
    () => [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)],
    [],
  );
  const planes = cutaway ? clipPlanes : [];

  const hemi = s.latitude >= 0 ? 1 : -1;
  const rmwU = kmToUnits(s.rmwKm);
  const intensityN = Math.min(1, s.vmax / 75);

  const bands = useMemo(() => {
    const geos: THREE.TubeGeometry[] = [];
    for (let k = 0; k < 3; k++) {
      const curve = bandCurve(30, (k * 2 * Math.PI) / 3, hemi);
      geos.push(new THREE.TubeGeometry(curve, 64, 0.07, 6, false));
    }
    return geos;
    // Bands are built for a 30-km RMW and rescaled with the vortex below.
  }, [hemi]);

  // Rigid lean toward the downshear direction + slow canopy counter-rotation.
  useFrame((_, dt) => {
    const now = getCycloneStateNow().vortex;
    const g = groupRef.current;
    if (g) {
      const tiltU = Math.hypot(now.tiltXKm, now.tiltYKm) / 60; // scene units
      const lean = Math.atan2(tiltU, TOP_Z);
      const dir = Math.atan2(-now.tiltYKm, now.tiltXKm); // scene-plane angle
      // Lean about the horizontal axis perpendicular to the tilt direction.
      g.rotation.set(
        Math.sin(dir) * lean * -1,
        0,
        Math.cos(dir) * lean * -1,
        'XYZ',
      );
    }
    if (canopyRef.current) {
      canopyRef.current.rotation.z -= hemi * dt * 0.12; // anticyclonic aloft
      const canopyNow = kmToUnits(150 + 380 * Math.min(1, now.vmax / 75));
      canopyRef.current.scale.setScalar(canopyNow);
    }
  });

  const wallOpacity = 0.32 * s.innerEyewallWeight * (0.4 + 0.6 * intensityN);
  const bandScale = s.rmwKm / 30;

  return (
    <group ref={groupRef}>
      {/* Inner eyewall */}
      {wallOpacity > 0.01 && (
        <mesh geometry={wallGeo} scale={[s.rmwKm, 1, s.rmwKm]}>
          <meshStandardMaterial
            color="#e8edf5"
            transparent
            opacity={wallOpacity}
            side={THREE.DoubleSide}
            depthWrite={false}
            clippingPlanes={planes}
            roughness={0.9}
          />
        </mesh>
      )}
      {/* Concentric outer eyewall (ERC) */}
      {s.outerEyewall && (
        <mesh geometry={wallGeo} scale={[s.outerEyewall.radiusKm, 1, s.outerEyewall.radiusKm]}>
          <meshStandardMaterial
            color="#dbe4f2"
            transparent
            opacity={0.3 * s.outerEyewall.strength}
            side={THREE.DoubleSide}
            depthWrite={false}
            clippingPlanes={planes}
            roughness={0.9}
          />
        </mesh>
      )}
      {/* Warm core — mid/upper-level positive T′, revealed by the cutaway */}
      {s.warmCoreK > 0.5 && (
        <sprite
          position={[0, kmToZ(9), 0]}
          scale={[rmwU * 2.2, kmToZ(7), 1]}
        >
          <spriteMaterial
            map={glowTex}
            transparent
            opacity={0.55 * Math.min(1, s.warmCoreK / 12)}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>
      )}
      {/* Cirrus outflow canopy */}
      <mesh
        ref={canopyRef}
        position={[0, kmToZ(15.2), 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[1, 64]} />
        <meshBasicMaterial
          map={canopyTex}
          transparent
          opacity={0.32 + 0.26 * intensityN}
          depthWrite={false}
          clippingPlanes={planes}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Spiral rainbands (stratiform low/mid-level) */}
      {bands.map((geo, i) => (
        <mesh key={i} geometry={geo} scale={[bandScale, 1, bandScale]}>
          <meshStandardMaterial
            color="#cdd8ea"
            transparent
            opacity={0.35 * s.secondary}
            depthWrite={false}
            clippingPlanes={planes}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}
