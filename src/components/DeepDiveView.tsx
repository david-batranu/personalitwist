import { ArrowLeft, ArrowRight, MoonStar, Scale, SunMedium } from 'lucide-react';
import { Button } from 'react-aria-components';
import { PERSPECTIVES } from '../data/perspectives';
import { pickVisible } from '../engine/scoring';
import type {
  AppTab,
  PerspectiveKind,
  ReportResult,
} from '../types/personality';
import { COMPARISON_NOTES } from './ui/comparisonNotes';
import { InsightText } from './ui/InsightText';
import { ScaleSlider } from './ui/ScaleSlider';

interface DeepDiveViewProps {
  perspective: PerspectiveKind;
  report: ReportResult;
  onNavigateTab: (tab: AppTab) => void;
}

const STYLES = {
  light: {
    Icon: SunMedium,
    hero: 'border-emerald-200/90 from-emerald-50/90 dark:border-emerald-500/30 dark:from-[#122b26] dark:via-[#122022] dark:to-[#131b29]',
    icon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    next: 'text-emerald-700 dark:text-emerald-300',
    intro:
      'Aici e ce te deosebește de ceilalți, nu ce se potrivește oricui. Sub fiecare text scrie pe ce răspunsuri ne-am bazat, ca să poți verifica.',
    nextTab: 'umbre',
    nextLabel: 'Acum partea mai puțin plăcută',
  },
  shadow: {
    Icon: MoonStar,
    hero: 'border-rose-200/90 from-rose-50/90 dark:border-rose-500/30 dark:from-[#2f171f] dark:via-[#24161e] dark:to-[#131b29]',
    icon: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
    next: 'text-rose-700 dark:text-rose-300',
    intro:
      'Dacă ceva de aici te înțeapă puțin, probabil e aproape de adevăr. Dacă nu te înțeapă nimic, întreabă pe cineva care locuiește cu tine.',
    nextTab: 'moderat',
    nextLabel: 'Și acum, pe bune, cum ești',
  },
  moderate: {
    Icon: Scale,
    hero: 'border-indigo-200/90 from-indigo-50/90 dark:border-indigo-500/30 dark:from-[#19203a] dark:via-[#161c30] dark:to-[#131b29]',
    icon: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
    next: 'text-indigo-700 dark:text-indigo-300',
    intro:
      'Fără aplauze și fără arătat cu degetul. Cele cinci trăsături, începând cu cea mai pronunțată, fiecare cu trei detalii. Uneori detaliile spun altă poveste decât linia mare.',
    nextTab: 'integrare',
    nextLabel: 'Ce poți face cu asta',
  },
} as const satisfies Record<PerspectiveKind, object>;

const CARD =
  'rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]';

export function DeepDiveView({
  perspective,
  report,
  onNavigateTab,
}: DeepDiveViewProps) {
  const style = STYLES[perspective];
  const meta = PERSPECTIVES[perspective];
  const ranked = perspective === 'shadow' ? report.pitfalls : report.strengths;
  const facets = report.domains.flatMap((d) => d.facets);

  return (
    <div className="space-y-5">
      <section
        className={`rounded-3xl border bg-gradient-to-br via-white to-white p-6 shadow-xs sm:p-8 ${style.hero}`}
      >
        <div className="max-w-2xl">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${style.icon}`}
          >
            <style.Icon className="h-5 w-5" />
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {meta.title}
          </h1>
          <p className="mt-1 text-[15.5px] font-medium text-slate-600 dark:text-slate-300">
            {meta.subtitle}
          </p>
          <p className="mt-4 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200">
            {style.intro}
          </p>
          {COMPARISON_NOTES[report.group] && (
            <p className="mt-3 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
              {COMPARISON_NOTES[report.group]}
            </p>
          )}
        </div>
      </section>

      {perspective === 'moderate' ? (
        <section className="grid gap-4 lg:grid-cols-2">
          {[...report.domains]
            .sort((x, y) => y.prominence - x.prominence)
            .map((domain) => (
              <article key={domain.id} className={CARD}>
                <ScaleSlider scale={domain} />
                <p className="mt-4 text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
                  {domain.text}
                </p>
                {domain.aside && (
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {domain.aside}
                  </p>
                )}
                <div className="mt-5 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-700/70">
                  {domain.facets.map((facet) => (
                    <ScaleSlider key={facet.id} scale={facet} size="small" />
                  ))}
                </div>
                <p className="mt-4 text-[11.5px] text-slate-500 dark:text-slate-400">
                  În psihologie: {domain.science.toLowerCase()}
                </p>
              </article>
            ))}
        </section>
      ) : (
        <section className="grid gap-4 lg:grid-cols-2">
          {pickVisible(ranked).map((insight) => (
            <article key={insight.id} className={CARD}>
              <h2 className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                {insight.title}
              </h2>
              <InsightText insight={insight} className="mt-2.5" />
              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700/70">
                <ScaleSlider
                  scale={facets.find((f) => f.id === insight.facet)!}
                  size="small"
                />
              </div>
            </article>
          ))}
        </section>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Button
          onPress={() => onNavigateTab('rezumat')}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Înapoi la rezultat
        </Button>
        <Button
          onPress={() => onNavigateTab(style.nextTab)}
          className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-bold transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 ${style.next}`}
        >
          {style.nextLabel}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
