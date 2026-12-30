import { TRAITS } from '../../data/traits';
import type { TraitResult } from '../../types/personality';

interface TraitSliderProps {
  trait: TraitResult;
  /** Pe hârtie fundalul e mereu alb, deci fără culorile temei întunecate. */
  forPrint?: boolean;
}

/**
 * Slider cu două capete, ca la testele politice. Butonul stă unde ești tu, iar
 * culoarea pornește de la mijloc, deci cu cât e mai lungă, cu atât trăsătura se
 * vede mai tare. Culorile sunt neutre dinadins: niciun capăt nu e cel bun.
 */
export function TraitSlider({ trait, forPrint = false }: TraitSliderProps) {
  const meta = TRAITS[trait.id];
  const dark = (classes: string) => (forPrint ? '' : classes);
  const sides = [
    { pole: 'low', percent: 100 - trait.percentHigh },
    { pole: 'high', percent: trait.percentHigh },
  ] as const;

  return (
    <div
      role="img"
      aria-label={`${meta.label}: ${trait.verdict}. ${sides
        .map((s) => `${meta.poles[s.pole]} ${s.percent}%`)
        .join(', ')}.`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span
          className={`shrink-0 font-bold text-slate-900 ${dark('dark:text-white')} ${forPrint ? 'text-[11.5px]' : 'text-[14px]'}`}
        >
          {meta.label}
        </span>
        <span
          className={`text-balance text-right text-slate-500 ${dark('dark:text-slate-400')} ${forPrint ? 'text-[10px]' : 'text-[12.5px]'}`}
        >
          {trait.verdict}
        </span>
      </div>

      <div className={`relative ${forPrint ? 'my-1.5' : 'my-2.5'}`}>
        <div
          className={`relative h-2.5 overflow-hidden rounded-full bg-slate-200 ${dark('dark:bg-slate-700/80')}`}
        >
          <span
            className={`absolute inset-y-0 ${
              trait.percentHigh < 50
                ? 'bg-amber-500'
                : `bg-indigo-500 ${dark('dark:bg-indigo-400')}`
            }`}
            style={{
              left: `${Math.min(50, trait.percentHigh)}%`,
              width: `${Math.abs(trait.percentHigh - 50)}%`,
            }}
          />
        </div>
        <span
          className={`absolute left-1/2 -top-1 -bottom-1 w-0.5 -translate-x-1/2 rounded-full bg-slate-400 ${dark('dark:bg-slate-500')}`}
        />
        <span
          className={`absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-slate-800 bg-white shadow-sm ${dark('dark:border-white dark:bg-[#131b29]')}`}
          style={{ left: `clamp(10px, ${trait.percentHigh}%, calc(100% - 10px))` }}
        />
      </div>

      <div
        className={`flex justify-between gap-3 ${forPrint ? 'text-[10px]' : 'text-[12.5px]'}`}
      >
        {sides.map(({ pole, percent }) => (
          <span
            key={pole}
            className={`${pole === 'high' ? 'text-right' : ''} ${
              trait.lean === pole
                ? `font-bold text-slate-900 ${dark('dark:text-white')}`
                : `text-slate-500 ${dark('dark:text-slate-400')}`
            }`}
          >
            {pole === 'low' ? (
              <>
                <span className="tabular-nums">{percent}%</span> {meta.poles.low}
              </>
            ) : (
              <>
                {meta.poles.high} <span className="tabular-nums">{percent}%</span>
              </>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
