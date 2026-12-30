import { useState } from 'react';
import { ToggleButton, ToggleButtonGroup } from 'react-aria-components';
import { AXIS_ORDER, AXES_META } from '../../data/axes';
import type { AxisId } from '../../types/personality';

interface RadarChartProps {
  lightScore: number;
  shadowScore: number;
  moderateScore: number;
  axisScores: Record<AxisId, number>;
  /** Forțează modul pentru export PDF sau previzualizare statică */
  forcedView?: 'perspectives' | 'axes';
  hideToggle?: boolean;
  size?: number;
}

interface RadarPoint {
  label: string;
  shortLabel: string;
  value: number;
  angleDeg: number;
  color: string;
  darkColor: string;
}

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number,
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

export function RadarChart({
  lightScore,
  shadowScore,
  moderateScore,
  axisScores,
  forcedView,
  hideToggle = false,
  size = 240,
}: RadarChartProps) {
  const [viewMode, setViewMode] = useState<'perspectives' | 'axes'>('perspectives');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeView = forcedView ?? viewMode;

  const cx = size / 2;
  const cy = size / 2 + (activeView === 'perspectives' ? 12 : 2);
  const maxR = activeView === 'perspectives' ? size * 0.28 : size * 0.29;
  const levels = [0.25, 0.5, 0.75, 1];

  const points: RadarPoint[] =
    activeView === 'perspectives'
      ? [
          {
            label: 'Lumini',
            shortLabel: 'Lumini',
            value: lightScore,
            angleDeg: 0,
            color: '#10b981',
            darkColor: '#34d399',
          },
          {
            label: 'Umbre',
            shortLabel: 'Umbre',
            value: shadowScore,
            angleDeg: 120,
            color: '#e11d48',
            darkColor: '#fb7185',
          },
          {
            label: 'Privire moderată',
            shortLabel: 'Moderat',
            value: moderateScore,
            angleDeg: 240,
            color: '#4f46e5',
            darkColor: '#818cf8',
          },
        ]
      : AXIS_ORDER.map((axisId, i) => ({
          label: AXES_META[axisId].label,
          shortLabel: AXES_META[axisId].shortLabel,
          value: axisScores[axisId],
          angleDeg: i * 60,
          color: '#6366f1',
          darkColor: '#818cf8',
        }));

  const dataCoords = points.map((pt) =>
    polarToCartesian(cx, cy, (Math.max(8, pt.value) / 100) * maxR, pt.angleDeg),
  );
  const polygonPath = dataCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const hovered = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="flex flex-col items-center">
      {!hideToggle && (
        <ToggleButtonGroup
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={new Set([activeView])}
          onSelectionChange={(keys) => {
            const first = Array.from(keys)[0];
            if (first === 'perspectives' || first === 'axes') {
              setViewMode(first);
              setHoveredIdx(null);
            }
          }}
          aria-label="Tipul hărții comparative"
          className="mb-2 inline-flex rounded-lg border border-slate-200/80 bg-slate-100/80 p-0.5 dark:border-slate-700/70 dark:bg-slate-800/70"
        >
          <ToggleButton
            id="perspectives"
            className="cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition selected:bg-white selected:text-slate-900 selected:shadow-xs selected:ring-1 selected:ring-slate-200/80 dark:text-slate-400 dark:selected:bg-indigo-500/25 dark:selected:text-white dark:selected:ring-indigo-400/50"
          >
            3 perspective
          </ToggleButton>
          <ToggleButton
            id="axes"
            className="cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition selected:bg-white selected:text-slate-900 selected:shadow-xs selected:ring-1 selected:ring-slate-200/80 dark:text-slate-400 dark:selected:bg-indigo-500/25 dark:selected:text-white dark:selected:ring-indigo-400/50"
          >
            6 axe
          </ToggleButton>
        </ToggleButtonGroup>
      )}

      <div className="relative w-full max-w-[260px]">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="mx-auto block h-auto w-full overflow-visible"
          role="img"
          aria-label={
            activeView === 'perspectives'
              ? `Hartă comparativă: Lumini ${lightScore}%, Umbre ${shadowScore}%, Privire moderată ${moderateScore}%`
              : 'Hartă comparativă pe cele 6 axe ale personalității'
          }
        >
          <defs>
            <linearGradient id="veritasRadarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.34" />
              <stop offset="52%" stopColor="#6366f1" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#e11d48" stopOpacity="0.32" />
            </linearGradient>
            <linearGradient id="veritasRadarStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
            <linearGradient id="veritasAxesGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.20" />
            </linearGradient>
          </defs>

          {/* Inele concentrice */}
          {levels.map((level) => {
            const ringPts = points
              .map((pt) => {
                const p = polarToCartesian(cx, cy, maxR * level, pt.angleDeg);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(' ');
            return (
              <polygon
                key={level}
                points={ringPts}
                fill="none"
                strokeWidth="1"
                className="stroke-slate-300/80 dark:stroke-slate-600/60"
                strokeDasharray={level < 1 ? '2 2' : undefined}
              />
            );
          })}

          {/* Axe radiale */}
          {points.map((pt) => {
            const outer = polarToCartesian(cx, cy, maxR, pt.angleDeg);
            return (
              <line
                key={`axis-${pt.label}`}
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                strokeWidth="1"
                className="stroke-slate-300/80 dark:stroke-slate-600/60"
              />
            );
          })}

          {/* Poligonul de valori */}
          <polygon
            points={polygonPath}
            fill={
              activeView === 'perspectives'
                ? 'url(#veritasRadarGrad)'
                : 'url(#veritasAxesGrad)'
            }
            stroke={
              activeView === 'perspectives'
                ? 'url(#veritasRadarStroke)'
                : '#6366f1'
            }
            strokeWidth="2.2"
            strokeLinejoin="round"
            className="transition-all duration-500"
          />

          {/* Puncte interactive */}
          {points.map((pt, idx) => {
            const coord = dataCoords[idx];
            const isHovered = hoveredIdx === idx;
            return (
              <g
                key={`pt-${pt.label}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                tabIndex={0}
                className="cursor-pointer outline-none"
                aria-label={`${pt.label}: ${Math.round(pt.value)}%`}
              >
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r={isHovered ? 12 : 9}
                  fill={pt.color}
                  fillOpacity={isHovered ? 0.22 : 0.01}
                />
                <circle
                  cx={coord.x}
                  cy={coord.y}
                  r={isHovered ? 5.5 : 4.2}
                  fill={pt.color}
                  className="stroke-white dark:stroke-slate-900"
                  strokeWidth="1.8"
                />
              </g>
            );
          })}

          {/* Etichete */}
          {points.map((pt, idx) => {
            const labelDist =
              activeView === 'perspectives' ? maxR + 26 : maxR + 22;
            const pos = polarToCartesian(cx, cy, labelDist, pt.angleDeg);
            const anchor =
              Math.abs(pos.x - cx) < 10
                ? 'middle'
                : pos.x > cx
                  ? 'start'
                  : 'end';
            const dyShift =
              activeView === 'perspectives' && pt.angleDeg === 0
                ? -4
                : activeView === 'perspectives'
                  ? 4
                  : 0;
            const isHovered = hoveredIdx === idx;

            return (
              <g key={`lbl-${pt.label}`} className="pointer-events-none select-none">
                <text
                  x={pos.x}
                  y={pos.y + dyShift}
                  textAnchor={anchor}
                  className={`text-[10.5px] font-semibold transition-colors ${
                    isHovered
                      ? 'fill-slate-900 dark:fill-white'
                      : 'fill-slate-600 dark:fill-slate-300'
                  }`}
                >
                  {pt.shortLabel}
                </text>
                <text
                  x={pos.x}
                  y={pos.y + dyShift + 13}
                  textAnchor={anchor}
                  className="tabular-nums fill-slate-900 text-[10.5px] font-bold dark:fill-slate-100"
                >
                  {Math.round(pt.value)}%
                </text>
              </g>
            );
          })}
        </svg>

        {hovered && !hideToggle && (
          <div className="mt-0.5 text-center text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              {hovered.label}
            </span>
            : <span className="tabular-nums font-bold">{Math.round(hovered.value)}%</span>
          </div>
        )}
      </div>
    </div>
  );
}
