/**
 * Environmental parameter sliders — they recompute MPI and the whole 3D
 * structure in real time — plus view controls (cutaway, annotations, field).
 */
import { fmt, useTr } from '../i18n';
import { UI } from '../i18n/ui';
import { useSim, type FieldId } from '../state/store';
import { useCycloneState } from '../three/cyclone';
import { Segmented, Slider, Toggle } from './controls';

export function ParamPanel() {
  const tr = useTr();
  const env = useSim((s) => s.env);
  const setEnv = useSim((s) => s.setEnv);
  const resetEnv = useSim((s) => s.resetEnv);
  const cutaway = useSim((s) => s.cutaway);
  const setCutaway = useSim((s) => s.setCutaway);
  const annotations = useSim((s) => s.annotations);
  const setAnnotations = useSim((s) => s.setAnnotations);
  const field = useSim((s) => s.field);
  const setField = useSim((s) => s.setField);
  const st = useCycloneState();

  return (
    <div className="space-y-3 p-3 text-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-[13px] font-semibold uppercase tracking-wide text-slate-400">
          {tr(UI.parameters)}
        </h3>
        <button
          onClick={resetEnv}
          className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300 hover:bg-slate-700"
        >
          {tr(UI.reset)}
        </button>
      </div>

      <Slider
        label={tr(UI.sst)}
        value={env.sstC}
        min={22}
        max={32}
        step={0.5}
        onChange={(v) => setEnv({ sstC: v })}
        format={(v) => `${v.toFixed(1)} °C`}
      />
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
        label={tr(UI.latitude)}
        value={env.latitude}
        min={-30}
        max={30}
        step={1}
        onChange={(v) => setEnv({ latitude: v })}
        format={(v) => `${v}°`}
      />
      <Slider
        label={tr(UI.ckcd)}
        value={env.ckcd}
        min={0.3}
        max={1.5}
        step={0.05}
        onChange={(v) => setEnv({ ckcd: v })}
        format={(v) => v.toFixed(2)}
      />
      <Slider
        label={tr(UI.rhMid)}
        value={env.rhMid}
        min={0.2}
        max={0.9}
        step={0.05}
        onChange={(v) => setEnv({ rhMid: v })}
        format={(v) => `${Math.round(v * 100)} %`}
      />

      <div className="space-y-1">
        <div className="text-[13px] text-slate-300">{tr(UI.declineMode)}</div>
        <Segmented
          options={[
            { id: 'landfall' as const, label: tr(UI.landfall) },
            { id: 'extratropical' as const, label: tr(UI.extratropical) },
          ]}
          value={env.declineMode}
          onChange={(v) => setEnv({ declineMode: v })}
        />
      </div>

      <hr className="border-slate-800" />

      <Toggle label={tr(UI.cutaway)} checked={cutaway} onChange={setCutaway} />
      <Toggle label={tr(UI.annotations)} checked={annotations} onChange={setAnnotations} />

      <div className="space-y-1">
        <div className="text-[13px] text-slate-300">{tr(UI.field)}</div>
        <Segmented<FieldId>
          options={(['vt', 'thetaE', 'w', 'tanom'] as FieldId[]).map((f) => ({
            id: f,
            label: tr(UI.fields[f]),
          }))}
          value={field}
          onChange={setField}
        />
      </div>

      <hr className="border-slate-800" />

      {/* Live diagnostics — the parameters above act on these in real time */}
      <div className="space-y-1 font-mono text-[12px] text-slate-300">
        <h3 className="font-sans text-[13px] font-semibold uppercase tracking-wide text-slate-400">
          {tr(UI.diagnostics)}
        </h3>
        <div className="flex justify-between">
          <span>{tr(UI.mpiLabel)}</span>
          <span className="text-cyan-300">{fmt(st.mpi.vmax)} m/s</span>
        </div>
        <div className="flex justify-between">
          <span>{tr(UI.vPotEff)}</span>
          <span className="text-cyan-300">{fmt(st.vPotEff)} m/s</span>
        </div>
        <div className="flex justify-between">
          <span>{tr(UI.vmaxNow)}</span>
          <span className="text-amber-300">{fmt(st.vmax)} m/s</span>
        </div>
        <div className="flex justify-between">
          <span>{tr(UI.pc)}</span>
          <span>{fmt(st.pcHPa)} hPa</span>
        </div>
        <div className="flex justify-between">
          <span>{tr(UI.rate)}</span>
          <span className={st.riActive ? 'text-red-400' : ''}>
            {st.rate24h >= 0 ? '+' : ''}
            {fmt(st.rate24h)} kt
          </span>
        </div>
      </div>
    </div>
  );
}
