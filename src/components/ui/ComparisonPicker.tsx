import { Label, Radio, RadioGroup } from 'react-aria-components';
import type { ComparisonGroup } from '../../types/personality';

const OPTIONS: { value: ComparisonGroup; label: string }[] = [
  { value: 'toti', label: 'Toată lumea' },
  { value: 'femei', label: 'Femei' },
  { value: 'barbati', label: 'Bărbați' },
];

interface ComparisonPickerProps {
  value: ComparisonGroup;
  onChange: (group: ComparisonGroup) => void;
}

/** Alegere opțională: mută doar punctele de pe slidere, nu și textele. */
export function ComparisonPicker({ value, onChange }: ComparisonPickerProps) {
  return (
    <RadioGroup
      value={value}
      onChange={(next) => onChange(next as ComparisonGroup)}
      orientation="horizontal"
      className="flex flex-wrap items-center gap-x-3 gap-y-2"
    >
      <Label className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-200">
        Cu cine vrei să te compari?
      </Label>
      <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 dark:border-slate-700 dark:bg-slate-900/70">
        {OPTIONS.map((option) => (
          <Radio
            key={option.value}
            value={option.value}
            className="cursor-pointer rounded-[10px] px-3 py-1 text-[12.5px] font-semibold text-slate-600 outline-none transition hover:text-slate-900 selected:bg-white selected:text-slate-900 selected:shadow-xs focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:text-white dark:selected:bg-slate-700 dark:selected:text-white"
          >
            {option.label}
          </Radio>
        ))}
      </div>
    </RadioGroup>
  );
}
