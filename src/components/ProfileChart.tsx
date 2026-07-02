/**
 * Lightweight SVG line chart (no chart library — keeps the static bundle
 * small). Used for radial wind profiles, ERC intensity traces, etc.
 */
import type { ReactNode } from 'react';

export interface Series {
  label: string;
  color: string;
  points: Array<[number, number]>; // (x, y) in data units
  dashed?: boolean;
}

export function LineChart({
  series,
  xLabel,
  yLabel,
  width = 320,
  height = 180,
  xTicks = 5,
  yTicks = 4,
  yZeroLine = false,
  children,
}: {
  series: Series[];
  xLabel: string;
  yLabel: string;
  width?: number;
  height?: number;
  xTicks?: number;
  yTicks?: number;
  yZeroLine?: boolean;
  children?: ReactNode;
}) {
  const m = { l: 42, r: 10, t: 8, b: 28 };
  const iw = width - m.l - m.r;
  const ih = height - m.t - m.b;

  const allX = series.flatMap((s) => s.points.map((p) => p[0]));
  const allY = series.flatMap((s) => s.points.map((p) => p[1]));
  const x0 = Math.min(...allX);
  const x1 = Math.max(...allX);
  let y0 = Math.min(...allY, yZeroLine ? 0 : Infinity);
  let y1 = Math.max(...allY, yZeroLine ? 0 : -Infinity);
  const pad = (y1 - y0) * 0.08 || 1;
  y0 -= pad;
  y1 += pad;

  const sx = (x: number) => m.l + ((x - x0) / (x1 - x0 || 1)) * iw;
  const sy = (y: number) => m.t + ih - ((y - y0) / (y1 - y0 || 1)) * ih;

  const fmt = (v: number) =>
    Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full text-slate-400"
      role="img"
    >
      {/* axes */}
      <line x1={m.l} y1={m.t} x2={m.l} y2={m.t + ih} stroke="currentColor" strokeWidth={1} />
      <line x1={m.l} y1={m.t + ih} x2={m.l + iw} y2={m.t + ih} stroke="currentColor" strokeWidth={1} />
      {yZeroLine && y0 < 0 && y1 > 0 && (
        <line x1={m.l} y1={sy(0)} x2={m.l + iw} y2={sy(0)} stroke="currentColor" strokeWidth={0.5} strokeDasharray="3 3" />
      )}
      {Array.from({ length: xTicks + 1 }, (_, i) => {
        const x = x0 + (i / xTicks) * (x1 - x0);
        return (
          <g key={`x${i}`}>
            <line x1={sx(x)} y1={m.t + ih} x2={sx(x)} y2={m.t + ih + 4} stroke="currentColor" />
            <text x={sx(x)} y={m.t + ih + 15} textAnchor="middle" fontSize={9} fill="currentColor">
              {fmt(x)}
            </text>
          </g>
        );
      })}
      {Array.from({ length: yTicks + 1 }, (_, i) => {
        const y = y0 + (i / yTicks) * (y1 - y0);
        return (
          <g key={`y${i}`}>
            <line x1={m.l - 4} y1={sy(y)} x2={m.l} y2={sy(y)} stroke="currentColor" />
            <text x={m.l - 6} y={sy(y) + 3} textAnchor="end" fontSize={9} fill="currentColor">
              {fmt(y)}
            </text>
          </g>
        );
      })}
      <text x={m.l + iw / 2} y={height - 2} textAnchor="middle" fontSize={10} fill="currentColor">
        {xLabel}
      </text>
      <text
        x={10}
        y={m.t + ih / 2}
        textAnchor="middle"
        fontSize={10}
        fill="currentColor"
        transform={`rotate(-90 10 ${m.t + ih / 2})`}
      >
        {yLabel}
      </text>
      {series.map((s, i) => (
        <polyline
          key={i}
          points={s.points.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')}
          fill="none"
          stroke={s.color}
          strokeWidth={1.8}
          strokeDasharray={s.dashed ? '5 4' : undefined}
        />
      ))}
      {/* legend */}
      {series.map((s, i) => (
        <g key={`l${i}`} transform={`translate(${m.l + 8}, ${m.t + 10 + i * 13})`}>
          <line x1={0} y1={0} x2={16} y2={0} stroke={s.color} strokeWidth={2} strokeDasharray={s.dashed ? '5 4' : undefined} />
          <text x={20} y={3} fontSize={9.5} fill="currentColor">
            {s.label}
          </text>
        </g>
      ))}
      {children}
    </svg>
  );
}
