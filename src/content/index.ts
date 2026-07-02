import type { ModuleContent } from './types';
import type { ModuleId } from '../state/store';
import { lifecycle, genesis, thermo } from './main1';
import { dynamics, convection, ri } from './main2';
import { erc, shear, decline } from './main3';
import { environment, ocean, impacts } from './transverse1';
import { observation, forecast, climate } from './transverse2';

export const MODULES: ModuleContent[] = [
  lifecycle,
  genesis,
  thermo,
  dynamics,
  convection,
  ri,
  erc,
  shear,
  decline,
  environment,
  ocean,
  impacts,
  observation,
  forecast,
  climate,
];

export const MODULE_BY_ID: Record<ModuleId, ModuleContent> = Object.fromEntries(
  MODULES.map((m) => [m.id, m]),
) as Record<ModuleId, ModuleContent>;
