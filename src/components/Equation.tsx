/** Display-mode KaTeX equation with an optional variable-definition table. */
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import { useTr, type L } from '../i18n';

export function Equation({ latex, className = '' }: { latex: string; className?: string }) {
  const html = useMemo(
    () =>
      katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      }),
    [latex],
  );
  return (
    <div
      className={`equation my-2 overflow-x-auto text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({ latex }: { latex: string }) {
  const html = useMemo(
    () => katex.renderToString(latex, { displayMode: false, throwOnError: false }),
    [latex],
  );
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export interface VarDef {
  sym: string; // LaTeX
  def: L;
}

export function VarTable({ vars }: { vars: VarDef[] }) {
  const tr = useTr();
  return (
    <ul className="mb-2 mt-1 space-y-0.5 text-[13px] text-slate-400">
      {vars.map((v, i) => (
        <li key={i} className="flex gap-2">
          <span className="min-w-14 shrink-0 text-slate-200">
            <InlineMath latex={v.sym} />
          </span>
          <span>{tr(v.def)}</span>
        </li>
      ))}
    </ul>
  );
}
