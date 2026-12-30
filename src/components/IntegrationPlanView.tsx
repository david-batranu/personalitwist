import { Check, Download } from 'lucide-react';
import { Button, Checkbox } from 'react-aria-components';
import { METHODS } from '../data/methods';
import type { ReportResult } from '../types/personality';

interface IntegrationPlanViewProps {
  report: ReportResult;
  completedSteps: string[];
  onToggleStep: (stepId: string) => void;
  onPrint: () => void;
}

const SOURCE_LINK =
  'font-semibold underline decoration-slate-300 underline-offset-2 hover:text-slate-900 dark:decoration-slate-600 dark:hover:text-white';

export function IntegrationPlanView({
  report,
  completedSteps,
  onToggleStep,
  onPrint,
}: IntegrationPlanViewProps) {
  const exercises = report.pitfalls.slice(0, 4);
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
            merge, alege altul. Le-am pus în ordine, începând cu ce iese cel mai
            tare în evidență la tine.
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

      <section className="space-y-3">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            De încercat
          </h2>
          <span className="tabular-nums text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
            {doneCount} din {exercises.length} încercate
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {exercises.map(({ id, title, step }) => {
            const isChecked = completedSteps.includes(id);
            const method = METHODS[step.method];
            return (
              <article
                key={id}
                className={`flex flex-col rounded-2xl border p-5 shadow-xs transition sm:p-6 ${
                  isChecked
                    ? 'border-emerald-300/90 bg-emerald-50/50 dark:border-emerald-500/35 dark:bg-emerald-950/20'
                    : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#131b29]'
                }`}
              >
                <Checkbox
                  isSelected={isChecked}
                  onChange={() => onToggleStep(id)}
                  className="group flex cursor-pointer items-start gap-3.5"
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition group-focus-visible:ring-2 group-focus-visible:ring-indigo-500 ${
                      isChecked
                        ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                        : 'border-slate-300 bg-white group-hover:border-indigo-400 dark:border-slate-600 dark:bg-slate-900'
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15.5px] font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
                      {step.plan}
                    </span>
                    <span className="mt-2 block text-[12.5px] text-slate-500 dark:text-slate-400">
                      De ce: „{title}”.
                    </span>
                  </span>
                </Checkbox>
                <p className="mt-auto pt-4 pl-[34px] text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-200">
                    {method.name}.
                  </strong>{' '}
                  {method.idea}{' '}
                  <a
                    href={method.url}
                    target="_blank"
                    rel="noreferrer"
                    className={SOURCE_LINK}
                  >
                    {method.source}
                  </a>
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="max-w-3xl px-1 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
        <h2 className="font-bold text-slate-700 dark:text-slate-200">
          Cât ajută, de fapt
        </h2>
        <p className="mt-1.5">
          Metodele de mai sus sunt studiate. Exercițiile, așa cum le-am scris
          noi, nu. Toate încep cu „dacă”, fiindcă e mai ușor să faci un lucru
          când știi dinainte la ce moment îl faci. Și merită să le și faci:
          într-un{' '}
          <a
            href="https://bps.org.uk/research-digest/merely-desiring-alter-your-personality-not-enough-and-may-backfire-unless-you-take"
            target="_blank"
            rel="noreferrer"
            className={SOURCE_LINK}
          >
            studiu de vreo patru luni
          </a>
          , s-au schimbat cei care și-au dus exercițiile la capăt, nu cei care
          doar și le-au propus.
        </p>
      </section>
    </div>
  );
}
