/** Module navigation: main physical path (ordered) + cross-cutting modules. */
import { useTr } from '../i18n';
import { UI } from '../i18n/ui';
import { MODULES } from '../content';
import { useSim } from '../state/store';

export function Sidebar() {
  const tr = useTr();
  const active = useSim((s) => s.activeModule);
  const setActive = useSim((s) => s.setActiveModule);

  const groups = [
    { label: UI.mainPath, items: MODULES.filter((m) => m.group === 'main') },
    { label: UI.transverse, items: MODULES.filter((m) => m.group === 'transverse') },
  ];

  return (
    <nav className="flex h-full w-52 shrink-0 flex-col gap-3 overflow-y-auto border-r border-slate-800 bg-slate-950/80 p-2">
      {groups.map((g, gi) => (
        <div key={gi}>
          <div className="mb-1 px-2 text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
            {tr(g.label)}
          </div>
          <ul className="space-y-0.5">
            {g.items.map((m, i) => (
              <li key={m.id}>
                <button
                  onClick={() => setActive(m.id)}
                  className={`w-full rounded-md px-2 py-1.5 text-left text-[12.5px] leading-tight transition-colors ${
                    active === m.id
                      ? 'bg-cyan-800/70 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {g.label === UI.mainPath && (
                    <span className="mr-1 font-mono text-[10px] text-slate-500">
                      {i === 0 ? '◈' : i}
                    </span>
                  )}
                  {tr(m.title)}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
