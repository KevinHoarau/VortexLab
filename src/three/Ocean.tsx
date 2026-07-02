/**
 * Lower boundary: SST-coloured ocean disk, cold wake (ocean module), and a
 * land slab that matters in the landfall-decay scenario.
 * The cold wake is drawn right-of-track… actually rear-right of the motion
 * vector in the NH (rear-left SH): wind-current resonance side — we assume
 * a westward-moving storm (motion toward −x) for the static scene.
 */
import { useMemo } from 'react';
import * as THREE from 'three';
import { DOMAIN_RADIUS, kmToUnits } from '../physics/constants';
import { sstMap, rgbToCss } from '../physics/colormaps';
import { useSim } from '../state/store';
import { useCycloneState } from './cyclone';

export function Ocean() {
  const sstC = useSim((s) => s.env.sstC);
  const declineMode = useSim((s) => s.env.declineMode);
  const activeModule = useSim((s) => s.activeModule);
  const st = useCycloneState();

  const showWake = activeModule === 'ocean' ||
    (st.phase === 'mature' || st.phase === 'decline');
  const showLand = declineMode === 'landfall' &&
    (st.phase === 'decline' || activeModule === 'decline' || activeModule === 'impacts');

  // SST → colour (22–31 °C range), cold wake ~ −2.5 °C along the past track.
  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const ctx = c.getContext('2d')!;
    const base = sstMap((sstC - 22) / 9);
    ctx.fillStyle = rgbToCss(base);
    ctx.fillRect(0, 0, 512, 512);
    if (showWake) {
      // Track assumed along −x (storm moving west): the wake trails toward
      // +x, slightly offset to the poleward side (left of track in the SH).
      const cold = rgbToCss(sstMap(Math.max(0, sstC - 2.5 - 22) / 9));
      ctx.save();
      ctx.filter = 'blur(10px)';
      ctx.fillStyle = cold;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.ellipse(352, 272, 130, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [sstC, showWake]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[DOMAIN_RADIUS, 64]} />
        <meshStandardMaterial map={texture} roughness={0.65} metalness={0.15} />
      </mesh>
      {showLand && (
        <mesh position={[-kmToUnits(430), 0.02, 0]}>
          <boxGeometry args={[kmToUnits(280), 0.08, kmToUnits(500)]} />
          <meshStandardMaterial color="#4a5b3a" roughness={1} />
        </mesh>
      )}
    </group>
  );
}
