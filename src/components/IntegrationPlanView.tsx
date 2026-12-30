import { Check, Download, Lock } from 'lucide-react';
import {
  Button,
  Checkbox,
  Label,
  TextArea,
  TextField,
} from 'react-aria-components';
import type { ReportResult } from '../types/personality';

interface IntegrationPlanViewProps {
  report: ReportResult;
  completedSteps: string[];
  onToggleStep: (stepId: string) => void;
  reflections: Record<string, string>;
  onChangeReflection: (promptId: string, value: string) => void;
  onPrint: () => void;
}

export function IntegrationPlanView({
  report,
  completedSteps,
  onToggleStep,
  reflections,
  onChangeReflection,
  onPrint,
}: IntegrationPlanViewProps) {
  const exercises = report.pitfalls.slice(0, 4);
  const questions = report.pitfalls.slice(0, 3);
  const doneCount = exercises.filter((p) => completedSteps.includes(p.id)).length;

  return (
    <div className="space-y-5">
      <section className="flex flex-col gap-4 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:border-slate-800 dark:bg-[#131b29]">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Nu trebuie să devii alt om
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            Alege un singur exercițiu și încearcă-l două săptămâni. Dacă nu
            merge, alege altul. Sunt puse în ordine, de la ce te încurcă cel mai
            des.
          </p>
        </div>
        <Button
          onPress={onPrint}
          className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 self-start rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13px] font-semibold text-slate-800 transition hover:bg-slate-100 sm:self-auto dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <Download className="h-4 w-4" />
          Salvează ca PDF
        </Button>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-12">
        <section className="space-y-3 lg:col-span-7">
          <div className="flex items-baseline justify-between px-1">
            <h2 className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
              De încercat
            </h2>
            <span className="tabular-nums text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
              {doneCount} din {exercises.length} încercate
            </span>
          </div>

          {exercises.map(({ id, title, step }) => {
            const isChecked = completedSteps.includes(id);
            return (
              <Checkbox
                key={id}
                isSelected={isChecked}
                onChange={() => onToggleStep(id)}
                className={`group flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition sm:p-5 ${
                  isChecked
                    ? 'border-emerald-300/90 bg-emerald-50/50 dark:border-emerald-500/35 dark:bg-emerald-950/20'
                    : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#131b29]'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                    isChecked
                      ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                      : 'border-slate-300 bg-white group-hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                  }`}
                >
                  {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[15.5px] font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                  <p className="mt-2 text-[12.5px] text-slate-500 dark:text-slate-400">
                    {step.frequency}. Pentru că: „{title.toLowerCase()}”.
                  </p>
                </div>
              </Checkbox>
            );
          })}
        </section>

        <section className="space-y-3 lg:col-span-5">
          <h2 className="px-1 text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            Trei întrebări doar pentru tine
          </h2>
          <div className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
            <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Ce scrii aici rămâne în browserul tău. Nu ajunge la noi și nu
              apare în linkul pe care îl trimiți altora.
            </p>

            {questions.map(({ id, prompt }) => (
              <TextField
                key={id}
                value={reflections[id] ?? ''}
                onChange={(val) => onChangeReflection(id, val)}
                className="flex flex-col gap-1"
              >
                <Label className="text-[14.5px] font-bold leading-snug text-slate-900 dark:text-white">
                  {prompt.question}
                </Label>
                <span className="text-[12.5px] text-slate-500 dark:text-slate-400">
                  {prompt.hint}
                </span>
                <TextArea
                  rows={3}
                  placeholder="Scrie cum îți vine, nu corectează nimeni"
                  className="mt-1 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                />
              </TextField>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
