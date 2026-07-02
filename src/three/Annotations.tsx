/**
 * Toggleable 3D annotations anchored to physical structures. Labels are
 * conditional on the structure actually existing in the current state
 * (no "eye" label on a tropical storm without an eye).
 */
import { Html } from '@react-three/drei';
import { kmToUnits, kmToZ } from '../physics/constants';
import { useTr, type L } from '../i18n';
import { useSim } from '../state/store';
import { useCycloneState } from './cyclone';

interface Anno {
  id: string;
  label: L;
  pos: [number, number, number];
  show: boolean;
}

export function Annotations() {
  const tr = useTr();
  const show = useSim((s) => s.annotations);
  const cutaway = useSim((s) => s.cutaway);
  const st = useCycloneState();
  const s = st.vortex;
  if (!show) return null;

  const rmwU = kmToUnits(s.rmwKm);
  const intense = st.vmax > 33;

  const items: Anno[] = [
    {
      id: 'eye',
      label: { fr: 'Œil (subsidence, vent calme)', en: 'Eye (subsidence, calm winds)' },
      pos: [0, kmToZ(12.5), 0],
      show: st.hasEye,
    },
    {
      id: 'eyewall',
      label: { fr: 'Mur de l’œil (ascendance, v max)', en: 'Eyewall (updraft, max wind)' },
      pos: [rmwU * 1.25, kmToZ(7), 0],
      show: intense && s.innerEyewallWeight > 0.3,
    },
    {
      id: 'outerwall',
      label: { fr: 'Mur externe concentrique (ERC)', en: 'Concentric outer eyewall (ERC)' },
      pos: [s.outerEyewall ? kmToUnits(s.outerEyewall.radiusKm) * 1.15 : 0, kmToZ(5), 0],
      show: !!s.outerEyewall && s.outerEyewall.strength > 0.2,
    },
    {
      id: 'warmcore',
      label: { fr: 'Cœur chaud (T′ > 0, hydrostatique → Pmin)', en: 'Warm core (T′ > 0, hydrostatic → Pmin)' },
      pos: [0, kmToZ(9), 0.2],
      show: cutaway && s.warmCoreK > 2,
    },
    {
      id: 'outflow',
      label: { fr: 'Outflow divergent (anticyclonique)', en: 'Divergent outflow (anticyclonic)' },
      pos: [kmToUnits(260), kmToZ(15.5), 0],
      show: st.vmax > 20,
    },
    {
      id: 'inflow',
      label: { fr: 'Couche limite d’alimentation (inflow)', en: 'Boundary-layer inflow' },
      pos: [-kmToUnits(300), kmToZ(1.5), 0],
      show: true,
    },
    {
      id: 'rainband',
      label: { fr: 'Bande spiralée', en: 'Spiral rainband' },
      pos: [kmToUnits(120), kmToZ(2.5), -kmToUnits(120)],
      show: s.secondary > 0.3,
    },
  ];

  return (
    <group>
      {items.filter((a) => a.show).map((a) => (
        <Html
          key={a.id}
          position={a.pos}
          center
          distanceFactor={14}
          style={{ pointerEvents: 'none' }}
        >
          <div className="annotation-label">{tr(a.label)}</div>
        </Html>
      ))}
    </group>
  );
}
