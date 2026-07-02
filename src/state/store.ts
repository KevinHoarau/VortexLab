import { create } from 'zustand';
import { DEFAULT_ENV, type EnvParams } from '../physics/lifecycle';

export type Lang = 'fr' | 'en';
export type FieldId = 'vt' | 'thetaE' | 'w' | 'tanom';

export type ModuleId =
  | 'lifecycle'
  | 'genesis'
  | 'thermo'
  | 'dynamics'
  | 'convection'
  | 'ri'
  | 'erc'
  | 'shear'
  | 'decline'
  | 'environment'
  | 'ocean'
  | 'impacts'
  | 'observation'
  | 'forecast'
  | 'climate';

export interface SimState {
  lang: Lang;
  setLang: (l: Lang) => void;

  /** Master timeline position, 0–1. */
  t: number;
  setT: (t: number) => void;
  playing: boolean;
  setPlaying: (p: boolean) => void;
  /** Timeline speed in lifecycle-fractions per second of wall time. */
  speed: number;
  setSpeed: (s: number) => void;

  env: EnvParams;
  setEnv: (patch: Partial<EnvParams>) => void;
  resetEnv: () => void;

  cutaway: boolean;
  setCutaway: (b: boolean) => void;
  annotations: boolean;
  setAnnotations: (b: boolean) => void;
  /** Field displayed on the cross-section plane. */
  field: FieldId;
  setField: (f: FieldId) => void;

  activeModule: ModuleId;
  setActiveModule: (m: ModuleId) => void;
  panelOpen: boolean;
  setPanelOpen: (b: boolean) => void;
}

export const useSim = create<SimState>((set) => ({
  lang: 'fr',
  setLang: (lang) => set({ lang }),

  t: 0.58, // start at the mature stage: the "socle 3D" the app opens on
  setT: (t) => set({ t: Math.min(1, Math.max(0, t)) }),
  playing: false,
  setPlaying: (playing) => set({ playing }),
  speed: 0.012,
  setSpeed: (speed) => set({ speed }),

  env: { ...DEFAULT_ENV },
  setEnv: (patch) => set((s) => ({ env: { ...s.env, ...patch } })),
  resetEnv: () => set({ env: { ...DEFAULT_ENV } }),

  cutaway: false,
  setCutaway: (cutaway) => set({ cutaway }),
  annotations: true,
  setAnnotations: (annotations) => set({ annotations }),
  field: 'vt',
  setField: (field) => set({ field }),

  activeModule: 'lifecycle',
  setActiveModule: (activeModule) =>
    set((s) => ({
      activeModule,
      // The ERC animation only makes sense inside its module: reset on switch.
      env: { ...s.env, ercProgress: 0 },
      panelOpen: true,
    })),
  panelOpen: true,
  setPanelOpen: (panelOpen) => set({ panelOpen }),
}));
