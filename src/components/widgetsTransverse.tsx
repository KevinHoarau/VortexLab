/** Interactive widgets for the cross-cutting modules. */
import { useMemo, useState } from 'react';
import { fmt, useTr } from '../i18n';
import { useSim } from '../state/store';
import { useCycloneState } from '../three/cyclone';
import { beta, MS_TO_KT, G } from '../physics/constants';
import { computeMPI } from '../physics/mpi';
import { Slider } from './controls';

const box = 'rounded-lg border border-slate-700/60 bg-slate-800/40 p-3';

/* -------------------------------------------------------------- environment */
const BASINS = [
  { id: 'swio', lat: -15, sst: 28.5, label: { fr: 'SO océan Indien (Réunion)', en: 'SW Indian Ocean (Réunion)' } },
  { id: 'atl', lat: 15, sst: 28.5, label: { fr: 'Atlantique Nord', en: 'North Atlantic' } },
  { id: 'wnp', lat: 18, sst: 29.5, label: { fr: 'Pacifique Nord-Ouest', en: 'NW Pacific' } },
];

export function EnvironmentWidget() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const setEnv = useSim((s) => s.setEnv);
  const b = beta(env.latitude);
  const hemiN = env.latitude >= 0;

  return (
    <div className={box}>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {BASINS.map((ba) => (
          <button
            key={ba.id}
            onClick={() => setEnv({ latitude: ba.lat, sstC: ba.sst })}
            className={`rounded px-2 py-1 text-[12px] ${
              env.latitude === ba.lat
                ? 'bg-cyan-700 text-white'
                : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
            }`}
          >
            {tr(ba.label)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 font-mono text-[12px] text-slate-300">
        <div>
          β = <span className="text-cyan-300">{(b * 1e11).toFixed(1)}·10⁻¹¹ m⁻¹s⁻¹</span>
        </div>
        <div>
          {tr({ fr: 'Dérive β', en: 'β drift' })}:{' '}
          <span className="text-cyan-300">{hemiN ? 'NO / NW' : 'SO / SW'} ~1–3 m/s</span>
        </div>
      </div>
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: 'Le sens de rotation de la scène 3D suit le signe de la latitude (horaire dans l’HS). Le préréglage par défaut est le bassin de La Réunion (15° S).',
          en: 'The 3D rotation sense follows the sign of latitude (clockwise in the SH). The default preset is the La Réunion basin (15° S).',
        })}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------- ocean */
export function OceanWidget() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const st = useCycloneState();
  const [mld, setMld] = useState(50); // mixed-layer (warm-layer) depth, m
  const [uTrans, setUTrans] = useState(5); // translation speed, m/s

  // Simple wake parameterisation (order-of-magnitude, Schade & Emanuel spirit):
  // cooling grows with wind stress (V²), residence time (1/u_trans) and
  // shallowness of the warm layer (1/h). Tuned to give ~1.5 °C for a mature
  // cyclone over a 50-m layer at 5 m/s — observed typical under-core cooling.
  const dT = Math.min(
    6,
    1.5 * (st.vmax / 60) ** 2 * (50 / mld) * (5 / Math.max(1.5, uTrans)),
  );
  const mpiCooled = computeMPI({ sstC: env.sstC - dT, ckcd: env.ckcd });

  return (
    <div className={box}>
      <Slider
        label={tr({ fr: 'Profondeur de couche chaude (m)', en: 'Warm-layer depth (m)' })}
        value={mld}
        min={20}
        max={150}
        step={5}
        onChange={setMld}
        format={(v) => `${v} m`}
      />
      <Slider
        label={tr({ fr: 'Vitesse de translation (m/s)', en: 'Translation speed (m/s)' })}
        value={uTrans}
        min={1}
        max={12}
        step={0.5}
        onChange={setUTrans}
        format={(v) => `${v.toFixed(1)} m/s`}
      />
      <div className="mt-1 grid grid-cols-2 gap-2 font-mono text-[12px] text-slate-300">
        <div>
          ΔSST_wake ≈ <span className="text-cyan-300">−{dT.toFixed(1)} °C</span>
        </div>
        <div>
          MPI: <span className="text-slate-400 line-through">{fmt(st.mpi.vmax)}</span>{' '}
          → <span className="text-amber-300">{fmt(mpiCooled.vmax)} m/s</span>
        </div>
      </div>
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: 'Estimation d’ordre de grandeur (esprit Schade & Emanuel 1999) : refroidissement ∝ V²·(1/h)·(1/u). Le sillage froid est visible sur le plan océanique en phase mature.',
          en: 'Order-of-magnitude estimate (Schade & Emanuel 1999 spirit): cooling ∝ V²·(1/h)·(1/u). The cold wake is visible on the ocean plane during the mature phase.',
        })}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ impacts */
export function ImpactsWidget() {
  const tr = useTr();
  const st = useCycloneState();
  const [shelfDepth, setShelfDepth] = useState(30); // m
  const [shelfWidth, setShelfWidth] = useState(80); // km
  const [angleFactor, setAngleFactor] = useState(1); // 0.5 oblique → 1 normal

  // Steady cross-shelf balance: Δη ≈ (τ/ρw g h)·L, τ = ρa CD V².
  const CD = 2.5e-3;
  const tau = 1.15 * CD * st.vmax * st.vmax;
  const windSurge = ((tau / (1025 * G * shelfDepth)) * shelfWidth * 1000) * angleFactor;
  const baroSurge = Math.max(0, (1013 - st.pcHPa)) / 100; // ~1 cm per hPa
  const waveSetup = 0.15 * Math.min(1, st.vmax / 50);
  const total = windSurge + baroSurge + waveSetup;

  return (
    <div className={box}>
      <Slider
        label={tr({ fr: 'Profondeur du plateau (m)', en: 'Shelf depth (m)' })}
        value={shelfDepth}
        min={5}
        max={200}
        step={5}
        onChange={setShelfDepth}
        format={(v) => `${v} m`}
      />
      <Slider
        label={tr({ fr: 'Largeur du plateau (km)', en: 'Shelf width (km)' })}
        value={shelfWidth}
        min={5}
        max={200}
        step={5}
        onChange={setShelfWidth}
        format={(v) => `${v} km`}
      />
      <Slider
        label={tr({ fr: 'Facteur d’angle d’approche', en: 'Approach-angle factor' })}
        value={angleFactor}
        min={0.3}
        max={1}
        step={0.05}
        onChange={setAngleFactor}
        format={(v) => v.toFixed(2)}
      />
      <div className="mt-2 space-y-0.5 font-mono text-[12px] text-slate-300">
        <div>
          {tr({ fr: 'Empilement vent', en: 'Wind setup' })}:{' '}
          <span className="text-cyan-300">{windSurge.toFixed(1)} m</span>
        </div>
        <div>
          {tr({ fr: 'Baromètre inverse', en: 'Inverse barometer' })}:{' '}
          <span className="text-cyan-300">{baroSurge.toFixed(1)} m</span>
        </div>
        <div>
          {tr({ fr: 'Wave setup (min.)', en: 'Wave setup (min.)' })}:{' '}
          <span className="text-cyan-300">{waveSetup.toFixed(1)} m</span>
        </div>
        <div className="border-t border-slate-700 pt-0.5">
          {tr({ fr: 'Surcote totale (hors marée)', en: 'Total surge (excl. tide)' })}:{' '}
          <span className="text-lg text-amber-300">{total.toFixed(1)} m</span>
        </div>
      </div>
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: 'Équilibre stationnaire trans-plateau — comparez : tombant abrupt (Réunion, h = 200 m) vs. large plateau peu profond (golfe du Bengale, h = 10–20 m).',
          en: 'Steady cross-shelf balance — compare: steep drop-off (Réunion, h = 200 m) vs. wide shallow shelf (Bay of Bengal, h = 10–20 m).',
        })}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------- observation */
/** Dvorak CI number ↔ intensity (Atlantic/EPac table, kt). */
const DVORAK: Array<[number, number]> = [
  [1.0, 25], [1.5, 25], [2.0, 30], [2.5, 35], [3.0, 45], [3.5, 55],
  [4.0, 65], [4.5, 77], [5.0, 90], [5.5, 102], [6.0, 115], [6.5, 127],
  [7.0, 140], [7.5, 155], [8.0, 170],
];

export function ObservationWidget() {
  const tr = useTr();
  const st = useCycloneState();
  const kt = st.vmax * MS_TO_KT;
  // Interpolate the CI number matching the current model intensity.
  const ci = useMemo(() => {
    if (kt <= DVORAK[0][1]) return DVORAK[0][0];
    for (let i = 1; i < DVORAK.length; i++) {
      if (kt <= DVORAK[i][1]) {
        const [c0, k0] = DVORAK[i - 1];
        const [c1, k1] = DVORAK[i];
        return c0 + ((kt - k0) / (k1 - k0)) * (c1 - c0);
      }
    }
    return 8;
  }, [kt]);

  return (
    <div className={box}>
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-slate-300">
          {tr({ fr: 'Nombre CI (Dvorak) équivalent', en: 'Equivalent Dvorak CI number' })}
        </span>
        <span className="font-mono text-lg text-amber-300">{ci.toFixed(1)}</span>
      </div>
      <div className="mt-1 font-mono text-[12px] text-slate-400">
        Vmax = {fmt(kt)} kt · {tr({ fr: 'incertitude typique', en: 'typical uncertainty' })} ±10–15 kt
      </div>
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: 'Dans le SO de l’océan Indien (pas d’avions de reconnaissance en routine), l’intensité best-track repose essentiellement sur cette technique satellitaire.',
          en: 'In the SW Indian Ocean (no routine reconnaissance aircraft), best-track intensity relies mostly on this satellite technique.',
        })}
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------- forecast */
/** NHC official mean errors (~2020–2023), for the dichotomy table. */
const ERRORS = [
  { lead: 24, track: 65, intensity: 5.5 },
  { lead: 48, track: 100, intensity: 8 },
  { lead: 72, track: 140, intensity: 10 },
  { lead: 96, track: 185, intensity: 11.5 },
  { lead: 120, track: 240, intensity: 13 },
];

export function ForecastWidget() {
  const tr = useTr();
  return (
    <div className={box}>
      <table className="w-full text-center font-mono text-[12px] text-slate-300">
        <thead>
          <tr className="text-slate-400">
            <th className="pb-1 font-sans">{tr({ fr: 'Échéance (h)', en: 'Lead (h)' })}</th>
            <th className="pb-1 font-sans">{tr({ fr: 'Trajectoire (km)', en: 'Track (km)' })}</th>
            <th className="pb-1 font-sans">{tr({ fr: 'Intensité (kt)', en: 'Intensity (kt)' })}</th>
          </tr>
        </thead>
        <tbody>
          {ERRORS.map((e) => (
            <tr key={e.lead} className="border-t border-slate-700/40">
              <td className="py-0.5">{e.lead}</td>
              <td className="py-0.5 text-cyan-300">{e.track}</td>
              <td className="py-0.5 text-amber-300">{e.intensity}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: 'Erreurs moyennes officielles NHC (ordre de grandeur 2020–2023). La trajectoire s’améliore d’~2 %/an ; l’intensité stagne — c’est la dichotomie centrale du domaine.',
          en: 'NHC official mean errors (2020–2023 magnitudes). Track improves ~2 %/yr; intensity stagnates — the field’s central dichotomy.',
        })}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ climate */
export function ClimateWidget() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const base = computeMPI({ sstC: env.sstC, ckcd: env.ckcd });
  const plus1 = computeMPI({ sstC: env.sstC + 1, ckcd: env.ckcd });
  const plus2 = computeMPI({ sstC: env.sstC + 2, ckcd: env.ckcd });

  const row = (label: string, mpi: number, ref: number) => (
    <div className="flex items-center justify-between font-mono text-[12.5px]">
      <span className="text-slate-300">{label}</span>
      <span>
        <span className="text-cyan-300">{fmt(mpi, 1)} m/s</span>{' '}
        <span className="text-slate-500">
          ({mpi >= ref ? '+' : ''}
          {(((mpi - ref) / ref) * 100).toFixed(1)} %)
        </span>
      </span>
    </div>
  );

  return (
    <div className={box}>
      <div className="space-y-1">
        {row(`SST = ${env.sstC.toFixed(1)} °C`, base.vmax, base.vmax)}
        {row(`SST + 1 °C`, plus1.vmax, base.vmax)}
        {row(`SST + 2 °C`, plus2.vmax, base.vmax)}
      </div>
      <p className="mt-2 text-[11.5px] text-slate-400">
        {tr({
          fr: 'Sensibilité MPI ~ +4–6 %/°C à T₀ fixée (hypothèse forte : la température d’outflow varie aussi avec le climat, ce qui module ce chiffre). Les dégâts éoliens ∝ V³ : +5 % sur V ⇒ ~+16 % sur la puissance dissipée.',
          en: 'MPI sensitivity ~ +4–6 %/°C at fixed T₀ (a strong assumption: outflow temperature also shifts with climate, modulating this figure). Wind damage ∝ V³: +5 % on V ⇒ ~+16 % dissipated power.',
        })}
      </p>
    </div>
  );
}
