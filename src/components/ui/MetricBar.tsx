import { ProgressBar } from 'react-aria-components';
import type { PerspectiveKind } from '../../types/personality';

interface MetricBarProps {
  label: string;
  value: number;
  perspective: PerspectiveKind;
  compact?: boolean;
}

const FILL_CLASSES: Record<PerspectiveKind, string> = {
  light:
    'bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-emerald-400 dark:to-teal-300',
  shadow:
    'bg-gradient-to-r from-rose-600 to-red-500 dark:from-rose-400 dark:to-orange-400',
  moderate:
    'bg-gradient-to-r from-indigo-600 to-blue-500 dark:from-indigo-400 dark:to-sky-400',
};

const TRACK_CLASSES: Record<PerspectiveKind, string> = {
  light: 'bg-emerald-950/10 dark:bg-emerald-200/12',
  shadow: 'bg-rose-950/10 dark:bg-rose-200/12',
  moderate: 'bg-indigo-950/10 dark:bg-indigo-200/12',
};

export function MetricBar({
  label,
  value,
  perspective,
  compact = false,
}: MetricBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <ProgressBar value={clamped} aria-label={label} className="w-full">
      {({ percentage }) => (
        <div className="w-full">
          <div className={`flex items-baseline justify-between gap-2 ${compact ? 'mb-1' : 'mb-1.5'}`}>
            <span className={`${compact ? 'text-[12px]' : 'text-[12.5px]'} font-semibold text-slate-800 dark:text-slate-100`}>
              {label}
            </span>
            <span className={`tabular-nums ${compact ? 'text-[12px]' : 'text-[12.5px]'} font-bold text-slate-700 dark:text-slate-200`}>
              {clamped}%
            </span>
          </div>
          <div
            className={`${compact ? 'h-1.5' : 'h-2'} w-full overflow-hidden rounded-full ${TRACK_CLASSES[perspective]}`}
          >
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${FILL_CLASSES[perspective]}`}
              style={{ width: `${percentage ?? clamped}%` }}
            />
          </div>
        </div>
      )}
    </ProgressBar>
  );
}
