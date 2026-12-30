import { PERSPECTIVES } from '../data/perspectives';
import { TRAIT_ORDER, TRAITS } from '../data/traits';
import { pickVisible } from '../engine/scoring';
import type { ReportResult } from '../types/personality';
import { TraitSlider } from './ui/TraitSlider';

interface PrintReportProps {
  report: ReportResult;
  completedSteps: string[];
  reflections: Record<string, string>;
}

const COLORS = {
  light: { border: '#a7f3d0', bg: '#f0fdf4', accent: '#047857' },
  shadow: { border: '#fecdd3', bg: '#fff1f2', accent: '#be123c' },
  moderate: { border: '#c7d2fe', bg: '#eef2ff', accent: '#4338ca' },
} as const;

/** Varianta A4 pentru tipărit sau PDF. Mereu pe fundal alb, indiferent de temă. */
export function PrintReport({
  report,
  completedSteps,
  reflections,
}: PrintReportProps) {
  const { archetype } = report;
  const dateLabel = new Date().toLocaleDateString('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const exercises = report.pitfalls.slice(0, 4);
  const notes = report.pitfalls
    .slice(0, 3)
    .map((p) => ({ ...p.prompt, id: p.id, text: (reflections[p.id] ?? '').trim() }))
    .filter((p) => p.text.length > 0);

  const sections = [
    {
      kind: 'light' as const,
      items: pickVisible(report.strengths).map((i) => ({
        id: i.id,
        title: i.title,
        tag: i.level,
        text: i.text,
      })),
    },
    {
      kind: 'shadow' as const,
      items: pickVisible(report.pitfalls).map((i) => ({
        id: i.id,
        title: i.title,
        tag: i.level,
        text: i.text,
      })),
    },
    {
      kind: 'moderate' as const,
      items: report.traits.map((t) => ({
        id: t.id,
        title: TRAITS[t.id].label,
        tag: t.verdict,
        text: t.text,
      })),
    },
  ];

  return (
    <div className="print-only bg-white p-2 text-slate-900">
      <header className="border-b-2 border-slate-900 pb-4">
        <div className="flex items-baseline justify-between text-[11px] text-slate-500">
          <span>VERITAS, test de personalitate cu bune și cu rele</span>
          <span>
            {dateLabel}, {report.totalQuestions} de întrebări
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight">
          {archetype.name}
        </h1>
        <p className="text-[12.5px] italic text-slate-600">
          {archetype.tagline}
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-slate-800">
          {archetype.intro}
        </p>
      </header>

      <div className="mt-5 space-y-6">
        <section className="print-break-avoid grid grid-cols-2 gap-x-8 gap-y-4">
          {TRAIT_ORDER.map((id) => (
            <TraitSlider
              key={id}
              trait={report.traits.find((t) => t.id === id)!}
              forPrint
            />
          ))}
        </section>

        {sections.map(({ kind, items }) => (
          <section key={kind}>
            <div
              className="break-after-avoid border-b pb-1"
              style={{ borderColor: COLORS[kind].border, color: COLORS[kind].accent }}
            >
              <h2 className="text-[14px] font-extrabold">
                {PERSPECTIVES[kind].title}
                <span className="ml-2 text-[11px] font-medium">
                  {PERSPECTIVES[kind].subtitle}
                </span>
              </h2>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="print-break-avoid rounded-lg p-2.5"
                  style={{
                    backgroundColor: COLORS[kind].bg,
                    border: `1px solid ${COLORS[kind].border}`,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[11.5px] font-bold">{item.title}</h3>
                    <span className="shrink-0 text-[10px] text-slate-600">
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-slate-800">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="print-break-avoid rounded-xl border border-slate-300 p-4">
          <h2 className="text-[14px] font-extrabold">De încercat</h2>
          <ul className="mt-2 space-y-2 text-[11px]">
            {exercises.map(({ id, step }) => (
              <li key={id} className="flex items-start gap-2">
                <span className="mt-0.5 inline-block h-3.5 w-3.5 shrink-0 rounded border border-slate-500 text-center text-[9px] font-bold leading-[12px]">
                  {completedSteps.includes(id) ? '✓' : ''}
                </span>
                <span>
                  <strong>
                    {/[?!]$/.test(step.title) ? step.title : `${step.title}.`}
                  </strong>{' '}
                  {step.description}{' '}
                  <em className="text-slate-600">{step.frequency}.</em>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {notes.length > 0 && (
          <section className="print-break-avoid rounded-xl border border-slate-200 p-4">
            <h2 className="text-[14px] font-extrabold">Ce ai notat</h2>
            <div className="mt-2 space-y-2.5 text-[11px]">
              {notes.map((note) => (
                <div key={note.id}>
                  <div className="font-bold">{note.question}</div>
                  <p className="mt-0.5 whitespace-pre-wrap text-slate-700">
                    {note.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="print-break-avoid text-center">
          <p className="text-[13px] font-semibold">„{archetype.quote}”</p>
          <p className="mx-auto mt-1.5 max-w-[150mm] text-[11px] leading-relaxed text-slate-700">
            {archetype.closing}
          </p>
          <p className="mt-4 text-[10px] text-slate-500">
            Testul e făcut ca să te pună pe gânduri. Nu e un diagnostic.
          </p>
        </section>
      </div>
    </div>
  );
}
