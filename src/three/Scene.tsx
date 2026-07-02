/**
 * Root 3D scene: camera, lights, ocean, vortex, particles, cutaway plane,
 * annotations, and the master-timeline clock.
 */
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Ocean } from './Ocean';
import { CycloneStructure } from './CycloneStructure';
import { Particles } from './Particles';
import { CrossSection } from './CrossSection';
import { SecondaryArrows } from './SecondaryArrows';
import { Annotations } from './Annotations';
import { useSim } from '../state/store';

/** Advances the master timeline while "playing" (loops back to genesis). */
function TimelineClock() {
  useFrame((_, dt) => {
    const { playing, t, speed, setT, setPlaying } = useSim.getState();
    if (!playing) return;
    const next = t + speed * dt;
    if (next >= 1) {
      setT(1);
      setPlaying(false);
    } else {
      setT(next);
    }
  });
  return null;
}

export function Scene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [9, 6.5, 12], fov: 45, near: 0.1, far: 200 }}
      gl={{ antialias: true, localClippingEnabled: true }}
      style={{ background: 'radial-gradient(ellipse at 50% 30%, #0b1220 0%, #04070f 100%)' }}
    >
      <TimelineClock />
      <ambientLight intensity={0.55} />
      <directionalLight position={[10, 18, 6]} intensity={1.1} />
      <hemisphereLight args={['#bcd2ff', '#0a1020', 0.35]} />
      <Ocean />
      <CycloneStructure />
      <Particles />
      <CrossSection />
      <SecondaryArrows />
      <Annotations />
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.08}
        minDistance={2}
        maxDistance={45}
        maxPolarAngle={Math.PI * 0.49}
        target={[0, 1, 0]}
      />
    </Canvas>
  );
}
