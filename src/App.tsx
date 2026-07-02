/**
 * Layout: top bar (title + language) / left module nav / centre 3D scene
 * with overlay legend / right scientific panel (params + module content) /
 * bottom master timeline.
 */
import { Scene } from './three/Scene';
import { Sidebar } from './components/Sidebar';
import { TimelineBar } from './components/TimelineBar';
import { ParamPanel } from './components/ParamPanel';
import { ModulePanel } from './components/ModulePanel';
import { Legend } from './components/Legend';
import { useTr } from './i18n';
import { UI } from './i18n/ui';
import { useSim } from './state/store';

function TopBar() {
  const tr = useTr();
  const lang = useSim((s) => s.lang);
  const setLang = useSim((s) => s.setLang);
  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-2">
      <div className="flex items-baseline gap-3">
        <h1 className="text-lg font-bold tracking-tight text-white">
          🌀 {tr(UI.appTitle)}
        </h1>
        <span className="hidden text-[12px] text-slate-400 sm:block">{tr(UI.appSubtitle)}</span>
      </div>
      <div className="flex gap-1 rounded-lg bg-slate-800 p-0.5">
        {(['fr', 'en'] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`rounded-md px-2.5 py-1 text-[12px] font-medium uppercase ${
              lang === l ? 'bg-cyan-700 text-white' : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
    </header>
  );
}

export default function App() {
  const activeModule = useSim((s) => s.activeModule);
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-950 text-slate-100">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="relative min-w-0 flex-1">
          <Scene />
          <div className="absolute bottom-3 left-3">
            <Legend />
          </div>
        </main>
        <aside className="flex w-[370px] shrink-0 flex-col overflow-y-auto border-l border-slate-800 bg-slate-950/90">
          <ParamPanel />
          <hr className="border-slate-800" />
          {/* key = remount on module change so the deep-dive collapses */}
          <ModulePanel key={activeModule} />
        </aside>
      </div>
      <TimelineBar />
    </div>
  );
}
