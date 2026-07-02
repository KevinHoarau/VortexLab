/** Colour legend for the active field + scene-honesty notes (vertical exaggeration). */
import { gradientCss, thetaEMap, tAnomMap, wMap, windMap } from '../physics/colormaps';
import { FIELD_RANGES } from '../three/CrossSection';
import { useTr } from '../i18n';
import { UI } from '../i18n/ui';
import { useSim, type FieldId } from '../state/store';

const MAPS = { vt: windMap, thetaE: thetaEMap, w: wMap, tanom: tAnomMap } as const;

export function Legend() {
  const tr = useTr();
  const field = useSim((s) => s.field);
  const cutaway = useSim((s) => s.cutaway);
  const { min, max, unit } = FIELD_RANGES[field];

  return (
    <div className="pointer-events-none select-none rounded-lg bg-slate-900/70 p-2 text-[11px] text-slate-300 backdrop-blur">
      <div className="mb-1 flex items-center gap-2">
        <span className="font-medium text-slate-200">
          {tr(UI.fields[field as FieldId])}
        </span>
        {!cutaway && (
          <span className="text-slate-400">({tr({ fr: 'particules : |v|', en: 'particles: |v|' })})</span>
        )}
      </div>
      <div
        className="h-2 w-44 rounded"
        style={{ background: gradientCss(cutaway ? MAPS[field] : windMap) }}
      />
      <div className="flex w-44 justify-between font-mono">
        <span>
          {cutaway ? min : 0} {cutaway ? unit : 'm/s'}
        </span>
        <span>
          {cutaway ? max : 80} {cutaway ? unit : 'm/s'}
        </span>
      </div>
      <div className="mt-1 max-w-48 text-[10px] leading-tight text-slate-500">
        {tr(UI.verticalExag)}
      </div>
    </div>
  );
}
