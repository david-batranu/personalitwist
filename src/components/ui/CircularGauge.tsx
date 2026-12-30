import type { PerspectiveKind } from '../../types/personality';

interface CircularGaugeProps {
  value: number;
  label: string;
  perspective: PerspectiveKind;
  size?: number;
  strokeWidth?: number;
}

const PALETTES: Record<
  PerspectiveKind,
  {
    strokeLight: string;
    strokeDark: string;
    trackClass: string;
    textClass: string;
    subtextClass: string;
  }
> = {
  light: {
    strokeLight: '#10b981',
    strokeDark: '#34d399',
    trackClass: 'stroke-emerald-950/10 dark:stroke-emerald-300/15',
    textClass: 'text-emerald-700 dark:text-emerald-300',
    subtextClass: 'text-emerald-700/75 dark:text-emerald-200/70',
  },
  shadow: {
    strokeLight: '#e11d48',
    strokeDark: '#fb7185',
    trackClass: 'stroke-rose-950/10 dark:stroke-rose-300/15',
    textClass: 'text-rose-700 dark:text-rose-300',
    subtextClass: 'text-rose-700/75 dark:text-rose-200/70',
  },
  moderate: {
    strokeLight: '#4f46e5',
    strokeDark: '#818cf8',
    trackClass: 'stroke-indigo-950/10 dark:stroke-indigo-300/15',
    textClass: 'text-indigo-700 dark:text-indigo-300',
    subtextClass: 'text-indigo-700/75 dark:text-indigo-200/70',
  },
};

export function CircularGauge({
  value,
  label,
  perspective,
  size = 104,
  strokeWidth = 9,
}: CircularGaugeProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const palette = PALETTES[perspective];
  const colorClass =
    perspective === 'light'
      ? 'stroke-emerald-500 dark:stroke-emerald-400'
      : perspective === 'shadow'
        ? 'stroke-rose-600 dark:stroke-rose-400'
        : 'stroke-indigo-600 dark:stroke-indigo-400';

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label}: ${clamped} la sută`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className={palette.trackClass}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${colorClass} transition-all duration-700 ease-out`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span className={`tabular-nums text-[22px] font-extrabold tracking-tight ${palette.textClass}`}>
          {clamped}%
        </span>
        <span className={`mt-1 text-[10.5px] font-semibold ${palette.subtextClass}`}>
          {label}
        </span>
      </div>
    </div>
  );
}
