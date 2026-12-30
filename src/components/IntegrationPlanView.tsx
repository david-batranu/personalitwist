import {
  Check,
  Download,
  Lock,
  NotebookPen,
  SlidersHorizontal,
} from 'lucide-react';
import {
  Button,
  Checkbox,
  Label,
  ProgressBar,
  TextArea,
  TextField,
} from 'react-aria-components';
import type { PerspectiveKind, ReportResult } from '../types/personality';

interface IntegrationPlanViewProps {
  report: ReportResult;
  completedSteps: string[];
  onToggleStep: (stepId: string) => void;
  reflections: Record<string, string>;
  onChangeReflection: (promptId: string, value: string) => void;
  onPrint: () => void;
}

const TARGET_BADGE: Record<
  PerspectiveKind,
  { label: string; className: string }
> = {
  light: {
    label: 'Lumini',
    className:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
  },
  shadow: {
    label: 'Lucru cu umbra',
    className:
      'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300',
  },
  moderate: {
    label: 'Echilibru',
    className:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300',
  },
};

export function IntegrationPlanView({
  report,
  completedSteps,
  onToggleStep,
  reflections,
  onChangeReflection,
  onPrint,
}: IntegrationPlanViewProps) {
  const { archetype } = report;
  const steps = archetype.integrationSteps;
  const doneCount = steps.filter((s) => completedSteps.includes(s.id)).length;
  const progressPct = Math.round((doneCount / steps.length) * 100);

  return (
    <div className="space-y-5">
      {/* Antet */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-[#131b29]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Plan de integrare · {archetype.name}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              De la luciditate la obiceiuri concrete
            </h1>
            <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
              Nu ai nevoie să îți refaci personalitatea. Alege două sau trei
              exerciții mici de mai jos și testează-le timp de două săptămâni.
            </p>
          </div>

          <Button
            onPress={onPrint}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13px] font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <Download className="h-4 w-4" />
            Tipărește / salvează PDF
          </Button>
        </div>

        <ProgressBar
          value={progressPct}
          aria-label="Progresul planului de integrare"
          className="mt-6"
        >
          {({ percentage }) => (
            <div>
              <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Practici asumate:{' '}
                  <span className="tabular-nums font-bold">
                    {doneCount} din {steps.length}
                  </span>
                </span>
                <span className="tabular-nums font-bold text-indigo-600 dark:text-indigo-400">
                  {progressPct}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-500"
                  style={{ width: `${percentage ?? progressPct}%` }}
                />
              </div>
            </div>
          )}
        </ProgressBar>
      </section>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Lista interactivă de practici */}
        <section className="space-y-3 lg:col-span-7">
          <h2 className="px-1 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
            5 exerciții recomandate pentru profilul tău
          </h2>

          {steps.map((step) => {
            const isChecked = completedSteps.includes(step.id);
            const badge = TARGET_BADGE[step.target];
            return (
              <div
                key={step.id}
                className={`rounded-2xl border p-4 transition sm:p-5 ${
                  isChecked
                    ? 'border-emerald-300/90 bg-emerald-50/50 dark:border-emerald-500/35 dark:bg-emerald-950/20'
                    : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#131b29]'
                }`}
              >
                <Checkbox
                  isSelected={isChecked}
                  onChange={() => onToggleStep(step.id)}
                  className="group flex cursor-pointer items-start gap-3.5"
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
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[14.5px] font-bold transition ${
                          isChecked
                            ? 'text-emerald-900 line-through decoration-emerald-500/60 dark:text-emerald-200'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {step.title}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10.5px] font-bold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {step.description}
                    </p>
                    <div className="mt-2 text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
                      Ritm sugerat: {step.frequency}
                    </div>
                  </div>
                </Checkbox>
              </div>
            );
          })}
        </section>

        {/* Jurnal de reflecție local */}
        <section className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between px-1">
            <h2 className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
              <NotebookPen className="h-3.5 w-3.5" />
              Jurnal de reflecție
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              <Lock className="h-3 w-3" />
              Salvat local
            </span>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
            <p className="text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Tot ce scrii aici rămâne exclusiv în browserul tău și nu este
              inclus niciodată în linkul de distribuire.
            </p>

            {archetype.reflectionPrompts.map((prompt) => (
              <TextField
                key={prompt.id}
                value={reflections[prompt.id] ?? ''}
                onChange={(val) => onChangeReflection(prompt.id, val)}
                className="flex flex-col gap-1.5"
              >
                <Label className="text-[13px] font-bold leading-snug text-slate-900 dark:text-white">
                  {prompt.question}
                </Label>
                <span className="text-[11.5px] text-slate-500 dark:text-slate-400">
                  {prompt.hint}
                </span>
                <TextArea
                  rows={3}
                  placeholder="Scrie un gând scurt și onest..."
                  className="mt-1 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[13px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                />
              </TextField>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
