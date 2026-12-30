import type { ScaleResult } from '../../types/personality';

interface ScaleSliderProps {
  scale: ScaleResult;
  /** `large` = trăsătură mare, `small` = detaliu, `print` = pe hârtie, mereu pe alb. */
  size?: 'large' | 'small' | 'print';
}

const SIZES = {
  large: {
    label: 'text-[14px]',
    text: 'text-[12.5px]',
    gap: 'my-2.5',
    track: 'h-2.5',
    knob: 'h-5 w-5 border-[3px]',
    edge: '10px',
  },
  small: {
    label: 'text-[13px]',
    text: 'text-[12px]',
    gap: 'my-2',
    track: 'h-1.5',
    knob: 'h-3.5 w-3.5 border-[2.5px]',
    edge: '7px',
  },
  print: {
    label: 'text-[11px]',
    text: 'text-[9.5px]',
    gap: 'my-1.5',
    track: 'h-2',
    knob: 'h-3.5 w-3.5 border-[2.5px]',
    edge: '7px',
  },
} as const;

/**
 * Slider cu două capete, ca la testele politice. Punctul arată locul tău printre
 * 100 de oameni, iar banda din jurul lui, cât de sigur e locul ăsta. Culorile
 * sunt neutre dinadins: niciun capăt nu e cel bun.
 */
export function ScaleSlider({ scale, size = 'large' }: ScaleSliderProps) {
  const s = SIZES[size];
  const dark = (classes: string) => (size === 'print' ? '' : classes);
  const [from, to] = scale.range;
  const { comparison } = scale;
  const towardsLow = scale.percentile < 50;

  return (
    <div
      role="img"
      aria-label={`${scale.label}: ${scale.verdict}, ${comparison}. De la „${scale.poles.low}” (0) la „${scale.poles.high}” (100): ${scale.percentile}, probabil între ${from} și ${to}.`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <span
          className={`font-bold text-slate-900 ${dark('dark:text-white')} ${s.label}`}
        >
          {scale.label}
        </span>
        <span
          className={`text-balance text-right font-semibold text-slate-700 ${dark('dark:text-slate-200')} ${s.text}`}
        >
          {scale.verdict}
          {size === 'large' && (
            <span className="block font-normal text-slate-500 dark:text-slate-400">
              {comparison.replace(/ de (oameni|femei|bărbați)$/, '')}
            </span>
          )}
        </span>
      </div>

      <div className={`relative ${s.gap}`}>
        <div
          className={`relative overflow-hidden rounded-full bg-slate-200 ${dark('dark:bg-slate-700/80')} ${s.track}`}
        >
          <span
            className={`absolute inset-y-0 rounded-full ${
              towardsLow
                ? `bg-amber-400 ${dark('dark:bg-amber-500')}`
                : `bg-indigo-400 ${dark('dark:bg-indigo-400')}`
            }`}
            style={{ left: `${from}%`, width: `${to - from}%` }}
          />
        </div>
        <span
          className={`absolute left-1/2 -top-1 -bottom-1 w-0.5 -translate-x-1/2 rounded-full bg-slate-400 ${dark('dark:bg-slate-500')}`}
        />
        <span
          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-slate-800 bg-white shadow-sm ${dark('dark:border-white dark:bg-[#131b29]')} ${s.knob}`}
          style={{
            left: `clamp(${s.edge}, ${scale.percentile}%, calc(100% - ${s.edge}))`,
          }}
        />
      </div>

      <div className={`flex justify-between gap-4 ${s.text}`}>
        {(['low', 'high'] as const).map((pole) => (
          <span
            key={pole}
            className={`${pole === 'high' ? 'text-right' : ''} ${
              scale.lean === pole
                ? `font-bold text-slate-900 ${dark('dark:text-white')}`
                : `text-slate-500 ${dark('dark:text-slate-400')}`
            }`}
          >
            {scale.poles[pole]}
          </span>
        ))}
      </div>
    </div>
  );
}
