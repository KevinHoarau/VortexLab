/**
 * Interactive widgets for the main-path modules. Each widget couples the
 * module's physics to the shared state: sliders recompute the MPI and the
 * 3D structure in real time.
 */
import { useEffect, useMemo, useRef } from 'react';
import { fmt, useTr } from '../i18n';
import { UI } from '../i18n/ui';
import { useSim } from '../state/store';
import { useCycloneState } from '../three/cyclone';
import { MS_TO_KT, coriolis } from '../physics/constants';
import { computeCycloneState, envFactors } from '../physics/lifecycle';
import { hollandWind, radialWind, rossbyRadiusKm } from '../physics/windField';
import { carnotEfficiency } from '../physics/thermo';
import { LineChart } from './ProfileChart';
import { Slider } from './controls';
import { InlineMath } from './Equation';

const box = 'rounded-lg border border-slate-700/60 bg-slate-800/40 p-3';

function JumpButton({ t, label }: { t: number; label: string }) {
  const setT = useSim((s) => s.setT);
  const setPlaying = useSim((s) => s.setPlaying);
  return (
    <button
      onClick={() => {
        setT(t);
        setPlaying(false);
      }}
      className="rounded bg-slate-700 px-2 py-1 text-[12px] text-slate-100 hover:bg-slate-600"
    >
      {label}
    </button>
  );
}

/* ---------------------------------------------------------------- lifecycle */
export function LifecycleWidget() {
  const tr = useTr();
  const setPlaying = useSim((s) => s.setPlaying);
  const setT = useSim((s) => s.setT);
  return (
    <div className={`${box} flex flex-wrap items-center gap-2`}>
      <button
        onClick={() => {
          setT(0);
          setPlaying(true);
        }}
        className="rounded bg-cyan-700 px-3 py-1 text-[12px] font-medium text-white hover:bg-cyan-600"
      >
        ▶ {tr({ fr: 'Jouer le cycle complet', en: 'Play the full cycle' })}
      </button>
      <JumpButton t={0.05} label={tr(UI.phases.genesis)} />
      <JumpButton t={0.3} label={tr(UI.phases.intensification)} />
      <JumpButton t={0.58} label={tr(UI.phases.mature)} />
      <JumpButton t={0.85} label={tr(UI.phases.decline)} />
    </div>
  );
}

/* ------------------------------------------------------------------ genesis */
export function GenesisWidget() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const st = useCycloneState();

  const criteria = [
    {
      ok: env.sstC >= 26.5,
      label: tr({ fr: 'SST ≥ 26,5 °C', en: 'SST ≥ 26.5 °C' }),
      value: `${env.sstC.toFixed(1)} °C`,
    },
    {
      ok: env.shear < 10,
      label: tr({ fr: 'Cisaillement < 10 m/s', en: 'Shear < 10 m/s' }),
      value: `${env.shear.toFixed(1)} m/s`,
    },
    {
      ok: env.rhMid >= 0.5,
      label: tr({ fr: 'HR mi-niveau ≥ 50 %', en: 'Mid-level RH ≥ 50 %' }),
      value: `${Math.round(env.rhMid * 100)} %`,
    },
    {
      ok: Math.abs(env.latitude) >= 5,
      label: tr({ fr: '|latitude| ≥ 5°', en: '|latitude| ≥ 5°' }),
      value: `${env.latitude}°`,
    },
  ];

  return (
    <div className={box}>
      <ul className="space-y-1 text-[13px]">
        {criteria.map((c, i) => (
          <li key={i} className="flex items-center justify-between">
            <span className={c.ok ? 'text-emerald-400' : 'text-red-400'}>
              {c.ok ? '✓' : '✗'} {c.label}
            </span>
            <span className="font-mono text-slate-400">{c.value}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2">
        <div className="mb-1 flex justify-between text-[12px] text-slate-400">
          <span>{tr({ fr: 'Potentiel de genèse (agrégat type Gray)', en: 'Genesis potential (Gray-type aggregate)' })}</span>
          <span className="font-mono">{Math.round(st.genesisPotential * 100)} %</span>
        </div>
        <div className="h-2 w-full rounded bg-slate-700">
          <div
            className="h-2 rounded bg-gradient-to-r from-amber-500 to-emerald-500"
            style={{ width: `${st.genesisPotential * 100}%` }}
          />
        </div>
      </div>
      <div className="mt-2 flex gap-2">
        <JumpButton t={0.05} label={tr({ fr: 'Voir la phase de genèse', en: 'View the genesis phase' })} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- thermo */
export function ThermoWidget() {
  const tr = useTr();
  const st = useCycloneState();
  const env = useSim((s) => s.env);
  const Ts = env.sstC + 273.15;
  const carnot = carnotEfficiency(Ts, 200);

  const rows: Array<[string, string, string]> = [
    ['k_s^{*}', `${fmt(st.mpi.ks / 1000, 1)} kJ/kg`, tr({ fr: 'enthalpie saturante à la SST', en: 'saturation enthalpy at SST' })],
    ['k_b', `${fmt(st.mpi.kb / 1000, 1)} kJ/kg`, tr({ fr: 'enthalpie de couche limite (HR 80 %)', en: 'boundary-layer enthalpy (RH 80 %)' })],
    ['k_s^{*}-k_b', `${fmt(st.mpi.dk / 1000, 1)} kJ/kg`, tr({ fr: 'déséquilibre air-mer', en: 'air–sea disequilibrium' })],
    ['(T_s-T_0)/T_0', `${(st.mpi.efficiency * 100).toFixed(0)} %`, tr({ fr: 'efficacité (chauffage dissipatif inclus)', en: 'efficiency (incl. dissipative heating)' })],
    ['(T_s-T_0)/T_s', `${(carnot * 100).toFixed(0)} %`, tr({ fr: 'efficacité de Carnot classique', en: 'classical Carnot efficiency' })],
    ['C_k/C_D', env.ckcd.toFixed(2), tr({ fr: 'rapport des coefficients d’échange', en: 'exchange-coefficient ratio' })],
  ];

  return (
    <div className={box}>
      <table className="w-full text-[12.5px]">
        <tbody>
          {rows.map(([sym, val, def], i) => (
            <tr key={i} className="border-b border-slate-700/40 last:border-0">
              <td className="py-1 pr-2 text-slate-200">
                <InlineMath latex={sym} />
              </td>
              <td className="py-1 pr-2 text-right font-mono text-cyan-300">{val}</td>
              <td className="py-1 text-slate-400">{def}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-2 rounded bg-slate-900/70 p-2 text-center">
        <span className="text-[13px] text-slate-300">
          <InlineMath latex="V_{max}" /> ={' '}
          <span className="font-mono text-lg text-amber-300">{fmt(st.mpi.vmax, 1)} m/s</span>{' '}
          <span className="text-slate-400">({fmt(st.mpi.vmax * MS_TO_KT)} kt)</span>
        </span>
      </div>
      <p className="mt-2 text-[12px] text-slate-400">
        {tr({
          fr: 'Ajustez SST et Ck/CD dans le panneau : la MPI et le plafond de la timeline se recalculent instantanément.',
          en: 'Adjust SST and Ck/CD in the panel: the MPI and the timeline ceiling recompute instantly.',
        })}
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------- dynamics */
export function DynamicsWidget() {
  const tr = useTr();
  const st = useCycloneState();
  const s = st.vortex;
  const setCutaway = useSim((x) => x.setCutaway);
  const cutaway = useSim((x) => x.cutaway);

  const { vSeries, uSeries } = useMemo(() => {
    const vPts: Array<[number, number]> = [];
    const uPts: Array<[number, number]> = [];
    for (let r = 2; r <= 300; r += 4) {
      vPts.push([r, hollandWind(r, s.vmax, s.rmwKm, s.hollandB, s.latitude)]);
      uPts.push([r, radialWind(r, 0.5, s)]);
    }
    return { vSeries: vPts, uSeries: uPts };
  }, [s]);

  const f = Math.abs(coriolis(s.latitude));
  const ro = s.vmax / (f * s.rmwKm * 1000 + 1e-9);
  const lr = rossbyRadiusKm(s.vmax, s.rmwKm, s.latitude);

  return (
    <div className={box}>
      <div className="mb-1 text-[12px] font-medium text-slate-300">
        {tr(UI.radialProfiles)}
      </div>
      <LineChart
        series={[
          { label: 'v(r) [m/s]', color: '#38bdf8', points: vSeries },
          { label: 'u(r), z=0.5 km [m/s]', color: '#f59e0b', points: uSeries },
        ]}
        xLabel="r (km)"
        yLabel="m/s"
        yZeroLine
      />
      <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[12px] text-slate-300">
        <div>
          Ro = v/(f·r) ≈ <span className="text-cyan-300">{fmt(ro)}</span>
        </div>
        <div>
          L_R ≈ <span className="text-cyan-300">{fmt(lr)} km</span>
        </div>
        <div>
          RMW = <span className="text-cyan-300">{fmt(s.rmwKm)} km</span>
        </div>
        <div>
          B = <span className="text-cyan-300">{s.hollandB.toFixed(2)}</span>
        </div>
      </div>
      {!cutaway && (
        <button
          onClick={() => setCutaway(true)}
          className="mt-2 rounded bg-cyan-700 px-2 py-1 text-[12px] text-white hover:bg-cyan-600"
        >
          {tr({ fr: 'Activer l’écorché (coupe r–z)', en: 'Enable the cutaway (r–z section)' })}
        </button>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- convection */
export function ConvectionWidget() {
  const tr = useTr();
  const st = useCycloneState();
  const setField = useSim((x) => x.setField);
  const setCutaway = useSim((x) => x.setCutaway);
  const field = useSim((x) => x.field);

  return (
    <div className={box}>
      <p className="mb-2 text-[12.5px] text-slate-300">
        {tr({
          fr: 'Suivez la chaîne convective dans la coupe : θe (source de couche limite, colonne quasi neutre du mur), puis w (ascendance du mur, subsidence de l’œil), puis T′ (warm core).',
          en: 'Trace the convective chain in the section: θe (boundary-layer source, near-neutral eyewall column), then w (eyewall updraft, eye subsidence), then T′ (warm core).',
        })}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {(['thetaE', 'w', 'tanom'] as const).map((f) => (
          <button
            key={f}
            onClick={() => {
              setCutaway(true);
              setField(f);
            }}
            className={`rounded px-2 py-1 text-[12px] ${
              field === f ? 'bg-cyan-700 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
            }`}
          >
            {tr(UI.fields[f])}
          </button>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[12px] text-slate-300">
        <div>
          w_eyewall ≈ <span className="text-cyan-300">{fmt(8 * st.vortex.secondary, 1)} m/s</span>
        </div>
        <div>
          T′_max ≈ <span className="text-cyan-300">+{fmt(st.vortex.warmCoreK, 1)} K</span>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- RI */
export function RIWidget() {
  const tr = useTr();
  const st = useCycloneState();
  const env = useSim((s) => s.env);
  const fac = envFactors(env);
  const pct = Math.max(0, Math.min(1, st.rate24h / 60));

  const conds = [
    { ok: env.sstC >= 29, label: 'SST ≥ 29 °C' },
    { ok: env.shear <= 5, label: tr({ fr: 'Cisaillement ≤ 5 m/s', en: 'Shear ≤ 5 m/s' }) },
    { ok: env.rhMid >= 0.6, label: tr({ fr: 'HR mi-niveau ≥ 60 %', en: 'Mid-level RH ≥ 60 %' }) },
    {
      ok: st.vmax < 0.8 * st.vPotEff,
      label: tr({ fr: 'Marge sous V_pot (V < 0,8·V_pot)', en: 'Headroom below V_pot (V < 0.8·V_pot)' }),
    },
  ];

  return (
    <div className={box}>
      <div className="mb-1 flex items-baseline justify-between text-[12px] text-slate-400">
        <span>{tr({ fr: 'Taux actuel (temps modèle)', en: 'Current rate (model time)' })}</span>
        <span className={`font-mono ${st.riActive ? 'text-red-400' : 'text-slate-300'}`}>
          {st.rate24h >= 0 ? '+' : ''}
          {fmt(st.rate24h)} kt / 24 h
        </span>
      </div>
      <div className="relative h-3 w-full rounded bg-slate-700">
        <div
          className={`h-3 rounded ${st.riActive ? 'bg-red-500' : 'bg-cyan-500'}`}
          style={{ width: `${pct * 100}%` }}
        />
        {/* 30-kt RI threshold marker */}
        <div className="absolute top-[-2px] h-4 w-0.5 bg-white" style={{ left: '50%' }} />
      </div>
      <div className="mb-2 mt-0.5 text-right text-[10px] text-slate-500">
        ↑ 30 kt/24 h (seuil RI)
      </div>
      <ul className="space-y-1 text-[12.5px]">
        {conds.map((c, i) => (
          <li key={i} className={c.ok ? 'text-emerald-400' : 'text-slate-500'}>
            {c.ok ? '✓' : '·'} {c.label}
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center gap-2">
        <JumpButton
          t={0.26}
          label={tr({ fr: 'Aller au début de l’intensification', en: 'Jump to intensification onset' })}
        />
        <span className="font-mono text-[11px] text-slate-500">
          f_shear·f_RH = {(fac.shearFactor * fac.rhFactor).toFixed(2)}
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- ERC */
export function ERCWidget() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const setEnv = useSim((s) => s.setEnv);
  const setT = useSim((s) => s.setT);
  const setPlaying = useSim((s) => s.setPlaying);
  const raf = useRef<number>(0);

  // Ensure we sit in the mature phase where the ERC is defined.
  useEffect(() => {
    setT(0.58);
    setPlaying(false);
    return () => cancelAnimationFrame(raf.current);
  }, [setT, setPlaying]);

  // Precompute the intensity trace along the cycle for the mini-chart.
  // (deps exclude ercProgress so dragging the slider doesn't rebuild it)
  const { sstC, shear, shearDirDeg, latitude, ckcd, rhMid, declineMode } = env;
  const trace = useMemo(() => {
    const base = { sstC, shear, shearDirDeg, latitude, ckcd, rhMid, declineMode };
    const pts: Array<[number, number]> = [];
    for (let p = 0; p <= 1.0001; p += 0.02) {
      const s = computeCycloneState(0.58, { ...base, ercProgress: p });
      pts.push([p, s.vmax * MS_TO_KT]);
    }
    return pts;
  }, [sstC, shear, shearDirDeg, latitude, ckcd, rhMid, declineMode]);

  const playCycle = () => {
    cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    const DUR = 9000;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / DUR);
      useSim.getState().setEnv({ ercProgress: p });
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  return (
    <div className={box}>
      <Slider
        label={tr(UI.ercProgress)}
        value={env.ercProgress}
        min={0}
        max={1}
        step={0.01}
        onChange={(v) => setEnv({ ercProgress: v })}
        format={(v) => `${Math.round(v * 100)} %`}
      />
      <button
        onClick={playCycle}
        className="mb-2 mt-1 rounded bg-cyan-700 px-2 py-1 text-[12px] text-white hover:bg-cyan-600"
      >
        ▶ {tr({ fr: 'Animer le cycle (~9 s)', en: 'Animate the cycle (~9 s)' })}
      </button>
      <LineChart
        series={[{ label: 'Vmax (kt)', color: '#f87171', points: trace }]}
        xLabel={tr({ fr: 'progression du cycle', en: 'cycle progress' })}
        yLabel="kt"
        height={140}
      />
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: '0–35 % : formation du mur externe à 2,6·RMW. 35–75 % : étranglement et disparition du mur interne (creux d’intensité). 75–100 % : contraction du nouveau mur, ré-intensification, RMW élargi.',
          en: '0–35 %: outer wall forms at 2.6·RMW. 35–75 %: inner wall is starved and collapses (intensity dip). 75–100 %: new wall contracts, re-intensification, larger RMW.',
        })}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------- shear */
export function ShearWidget() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const setEnv = useSim((s) => s.setEnv);
  const st = useCycloneState();
  const s = st.vortex;
  const tilt = Math.hypot(s.tiltXKm, s.tiltYKm);
  const hemi = env.latitude >= 0;

  return (
    <div className={box}>
      <Slider
        label={tr(UI.shear)}
        value={env.shear}
        min={0}
        max={25}
        step={0.5}
        onChange={(v) => setEnv({ shear: v })}
        format={(v) => `${v.toFixed(1)} m/s`}
      />
      <Slider
        label={tr(UI.shearDir)}
        value={env.shearDirDeg}
        min={0}
        max={360}
        step={5}
        onChange={(v) => setEnv({ shearDirDeg: v })}
        format={(v) => `${v}°`}
      />
      <div className="mt-1 grid grid-cols-2 gap-2 font-mono text-[12px] text-slate-300">
        <div>
          {tr({ fr: 'Inclinaison', en: 'Tilt' })} ≈{' '}
          <span className="text-cyan-300">{fmt(tilt)} km</span>
        </div>
        <div>
          {tr({ fr: 'Asymétrie w', en: 'w asymmetry' })} ={' '}
          <span className="text-cyan-300">{Math.round(s.asymmetry * 100)} %</span>
        </div>
      </div>
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: `Maximum convectif ${hemi ? 'downshear-left' : 'downshear-right'} (hémisphère ${hemi ? 'nord' : 'sud'}). La pénalité sur l’intensité potentielle vaut ici f_shear = ${envFactors(env).shearFactor.toFixed(2)}.`,
          en: `Convective maximum ${hemi ? 'downshear-left' : 'downshear-right'} (${hemi ? 'Northern' : 'Southern'} Hemisphere). The potential-intensity penalty is f_shear = ${envFactors(env).shearFactor.toFixed(2)} here.`,
        })}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ decline */
export function DeclineWidget() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const setEnv = useSim((s) => s.setEnv);
  const st = useCycloneState();

  return (
    <div className={box}>
      <div className="mb-2 flex gap-1.5">
        {(['landfall', 'extratropical'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setEnv({ declineMode: m })}
            className={`rounded px-2 py-1 text-[12px] ${
              env.declineMode === m
                ? 'bg-cyan-700 text-white'
                : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
            }`}
          >
            {m === 'landfall' ? tr(UI.landfall) : tr(UI.extratropical)}
          </button>
        ))}
        <JumpButton t={0.8} label={tr({ fr: 'Aller au déclin', en: 'Jump to decay' })} />
      </div>
      <div className="grid grid-cols-2 gap-2 font-mono text-[12px] text-slate-300">
        <div>
          Vmax = <span className="text-cyan-300">{fmt(st.vmax)} m/s</span>
        </div>
        <div>
          RMW = <span className="text-cyan-300">{fmt(st.vortex.rmwKm)} km</span>
        </div>
        <div>
          {tr({ fr: 'Asymétrie', en: 'Asymmetry' })} ={' '}
          <span className="text-cyan-300">{Math.round(st.vortex.asymmetry * 100)} %</span>
        </div>
        <div>
          T′ = <span className="text-cyan-300">+{fmt(st.vortex.warmCoreK, 1)} K</span>
        </div>
      </div>
      <p className="mt-1 text-[11.5px] text-slate-400">
        {tr({
          fr: 'En mode ET, observez en fin de timeline : expansion du RMW, asymétrisation, extinction du cœur chaud.',
          en: 'In ET mode, watch the end of the timeline: RMW expansion, growing asymmetry, warm-core extinction.',
        })}
      </p>
    </div>
  );
}
