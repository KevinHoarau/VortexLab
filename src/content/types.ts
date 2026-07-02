import type { L } from '../i18n';
import type { VarDef } from '../components/Equation';
import type { ModuleId } from '../state/store';

/**
 * Module scientific content = ordered blocks. Two reading levels per module:
 * `synthesis` (always visible next to the 3D view) and `deepDive`
 * (derivations, hypotheses, validity limits — collapsible).
 */
export type Section =
  | { kind: 'text'; body: L }
  | { kind: 'equation'; latex: string; vars?: VarDef[] }
  | { kind: 'list'; items: L[] }
  | { kind: 'note'; tone: 'research' | 'caution' | 'consensus'; body: L };

export interface ModuleContent {
  id: ModuleId;
  group: 'main' | 'transverse';
  title: L;
  tagline: L;
  synthesis: Section[];
  deepDive: Section[];
  refs: string[];
}
