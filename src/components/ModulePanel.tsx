/**
 * Right-hand scientific panel: renders the active module's two reading
 * levels (synthesis + collapsible deep dive), its interactive widget, and
 * the bibliography. Notes are badged consensus / research front / caution.
 */
import { useState, type FC } from 'react';
import { useTr } from '../i18n';
import { UI } from '../i18n/ui';
import { useSim, type ModuleId } from '../state/store';
import { MODULE_BY_ID } from '../content';
import type { Section } from '../content/types';
import { Equation, VarTable } from './Equation';
import {
  LifecycleWidget, GenesisWidget, ThermoWidget, DynamicsWidget,
  ConvectionWidget, RIWidget, ERCWidget, ShearWidget, DeclineWidget,
} from './widgetsMain';
import {
  EnvironmentWidget, OceanWidget, ImpactsWidget,
  ObservationWidget, ForecastWidget, ClimateWidget,
} from './widgetsTransverse';

const WIDGETS: Record<ModuleId, FC> = {
  lifecycle: LifecycleWidget,
  genesis: GenesisWidget,
  thermo: ThermoWidget,
  dynamics: DynamicsWidget,
  convection: ConvectionWidget,
  ri: RIWidget,
  erc: ERCWidget,
  shear: ShearWidget,
  decline: DeclineWidget,
  environment: EnvironmentWidget,
  ocean: OceanWidget,
  impacts: ImpactsWidget,
  observation: ObservationWidget,
  forecast: ForecastWidget,
  climate: ClimateWidget,
};

const TONE_STYLES = {
  consensus: 'border-emerald-600/50 bg-emerald-950/40 text-emerald-100',
  research: 'border-purple-600/50 bg-purple-950/40 text-purple-100',
  caution: 'border-amber-600/50 bg-amber-950/40 text-amber-100',
} as const;

function SectionView({ s }: { s: Section }) {
  const tr = useTr();
  switch (s.kind) {
    case 'text':
      return <p className="mb-2 text-[13px] leading-relaxed text-slate-300">{tr(s.body)}</p>;
    case 'equation':
      return (
        <div className="mb-2">
          <Equation latex={s.latex} />
          {s.vars && s.vars.length > 0 && <VarTable vars={s.vars} />}
        </div>
      );
    case 'list':
      return (
        <ul className="mb-2 list-disc space-y-1 pl-4 text-[13px] text-slate-300">
          {s.items.map((it, i) => (
            <li key={i}>{tr(it)}</li>
          ))}
        </ul>
      );
    case 'note': {
      const badge =
        s.tone === 'consensus' ? UI.consensus : s.tone === 'research' ? UI.research : UI.caution;
      return (
        <div className={`mb-2 rounded-lg border p-2.5 text-[12.5px] leading-relaxed ${TONE_STYLES[s.tone]}`}>
          <span className="mb-1 mr-1 inline-block rounded bg-black/30 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">
            {tr(badge)}
          </span>
          {tr(s.body)}
        </div>
      );
    }
  }
}

export function ModulePanel() {
  const tr = useTr();
  const activeModule = useSim((s) => s.activeModule);
  const [deepOpen, setDeepOpen] = useState(false);
  const content = MODULE_BY_ID[activeModule];
  const Widget = WIDGETS[activeModule];

  return (
    <div className="space-y-3 p-3">
      <div>
        <h2 className="text-[15px] font-semibold text-slate-100">{tr(content.title)}</h2>
        <p className="mt-0.5 text-[12px] italic text-slate-400">{tr(content.tagline)}</p>
      </div>

      <Widget />

      <div>
        <h3 className="mb-1.5 text-[12px] font-semibold uppercase tracking-wide text-slate-400">
          {tr(UI.synthesis)}
        </h3>
        {content.synthesis.map((s, i) => (
          <SectionView key={i} s={s} />
        ))}
      </div>

      <div className="rounded-lg border border-slate-700/60">
        <button
          onClick={() => setDeepOpen(!deepOpen)}
          className="flex w-full items-center justify-between px-3 py-2 text-[13px] font-medium text-slate-200 hover:bg-slate-800/50"
        >
          <span>🔬 {tr(UI.deepDive)}</span>
          <span className="text-slate-400">{deepOpen ? '▾' : '▸'}</span>
        </button>
        {deepOpen && (
          <div className="border-t border-slate-700/60 p-3">
            {content.deepDive.map((s, i) => (
              <SectionView key={i} s={s} />
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="mb-1 text-[12px] font-semibold uppercase tracking-wide text-slate-400">
          {tr(UI.references)}
        </h3>
        <ul className="space-y-1 text-[11.5px] leading-snug text-slate-500">
          {content.refs.map((r, i) => (
            <li key={i}>• {r}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
