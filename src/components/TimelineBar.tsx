/**
 * Master timeline: phase-segmented scrubber driving the whole experience,
 * play/pause, and live diagnostics (Vmax, category, Pc, RI badge).
 */
import { LIFECYCLE_HOURS, PHASE_BOUNDS, type Phase } from '../physics/lifecycle';
import { MS_TO_KT } from '../physics/constants';
import { fmt, useTr } from '../i18n';
import { UI } from '../i18n/ui';
import { useSim } from '../state/store';
import { useCycloneState } from '../three/cyclone';

const PHASE_COLORS: Record<Phase, string> = {
  genesis: '#3b6ea5',
  intensification: '#b3762a',
  mature: '#a3313c',
  decline: '#5b5f74',
};

export function TimelineBar() {
  const tr = useTr();
  const t = useSim((s) => s.t);
  const setT = useSim((s) => s.setT);
  const playing = useSim((s) => s.playing);
  const setPlaying = useSim((s) => s.setPlaying);
  const st = useCycloneState();

  const catLabel =
    st.category === -1
      ? tr(UI.catNames.td)
      : st.category === 0
        ? tr(UI.catNames.ts)
        : `Cat. ${st.category}`;

  return (
    <div className="flex items-center gap-3 border-t border-slate-800 bg-slate-950/90 px-3 py-2 backdrop-blur">
      <button
        onClick={() => {
          if (!playing && t >= 1) setT(0);
          setPlaying(!playing);
        }}
        className="w-20 shrink-0 rounded-md bg-cyan-700 px-2 py-1.5 text-[13px] font-medium text-white hover:bg-cyan-600"
      >
        {playing ? `❚❚ ${tr(UI.pause)}` : `▶ ${tr(UI.play)}`}
      </button>

      <div className="relative min-w-0 flex-1">
        {/* phase segments */}
        <div className="flex h-6 overflow-hidden rounded-md">
          {(Object.keys(PHASE_BOUNDS) as Phase[]).map((ph) => {
            const [a, b] = PHASE_BOUNDS[ph];
            return (
              <div
                key={ph}
                className="flex items-center justify-center overflow-hidden text-[10px] font-medium uppercase tracking-wide text-white/85"
                style={{
                  width: `${(b - a) * 100}%`,
                  background: PHASE_COLORS[ph],
                  opacity: st.phase === ph ? 1 : 0.45,
                }}
              >
                <span className="truncate px-1">{tr(UI.phases[ph])}</span>
              </div>
            );
          })}
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={t}
          onChange={(e) => setT(parseFloat(e.target.value))}
          className="timeline-scrubber absolute inset-0 w-full"
          aria-label={tr(UI.timeline)}
        />
        <div
          className="pointer-events-none absolute top-0 h-6 w-0.5 bg-white shadow"
          style={{ left: `${t * 100}%` }}
        />
      </div>

      <div className="hidden shrink-0 items-center gap-3 font-mono text-[12px] text-slate-300 md:flex">
        <span>{fmt(t * LIFECYCLE_HOURS)} {tr(UI.hoursIntoLife)}</span>
        <span className="text-cyan-300">
          {fmt(st.vmax)} m/s ({fmt(st.vmax * MS_TO_KT)} kt)
        </span>
        <span>{catLabel}</span>
        <span>{fmt(st.pcHPa)} hPa</span>
        {st.riActive && (
          <span className="animate-pulse rounded bg-red-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
            {tr(UI.riBadge)} +{fmt(st.rate24h)} kt/24h
          </span>
        )}
      </div>
    </div>
  );
}
