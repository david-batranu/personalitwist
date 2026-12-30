import {
  ArrowRight,
  FileText,
  Info,
  MoonStar,
  NotebookPen,
  Scale,
  Share2,
  SunMedium,
} from 'lucide-react';
import { Button } from 'react-aria-components';
import { PERSPECTIVES } from '../data/perspectives';
import { DOMAINS } from '../data/domains';
import { NORM_SAMPLE_SIZE } from '../data/norms';
import { pickVisible } from '../engine/scoring';
import type {
  AppTab,
  ComparisonGroup,
  PerspectiveKind,
  ReportResult,
} from '../types/personality';
import { COMPARISON_NOTES } from './ui/comparisonNotes';
import { ComparisonPicker } from './ui/ComparisonPicker';
import { InsightText } from './ui/InsightText';
import { ScaleSlider } from './ui/ScaleSlider';

interface SummaryViewProps {
  report: ReportResult;
  isDemoView: boolean;
  isSharedView: boolean;
  onStartOwnTest: () => void;
  onExtendTest: () => void;
  onNavigateTab: (tab: AppTab) => void;
  onChangeGroup: (group: ComparisonGroup) => void;
  onPrint: () => void;
  onOpenShare: () => void;
}

/** Trăsăturile, de la cea mai pronunțată. */
function byStrength(domains: ReportResult['domains']) {
  return [...domains].sort((a, b) => b.prominence - a.prominence);
}

const SOURCE_LINK =
  'font-semibold underline decoration-slate-300 underline-offset-2 hover:text-slate-900 dark:decoration-slate-600 dark:hover:text-white';

const CARD_STYLES = {
  light: {
    Icon: SunMedium,
    tab: 'lumini',
    cta: 'Vezi tot ce ai bun',
    card: 'border-emerald-200/90 from-emerald-50/75 dark:border-emerald-500/30 dark:from-[#122b26] dark:via-[#122424] dark:to-[#111c22]',
    icon: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    subtitle: 'text-emerald-800/90 dark:text-emerald-200/80',
    chip: 'border-emerald-200/70 bg-emerald-100/70 text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-500/15 dark:text-emerald-100',
    link: 'text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200',
  },
  shadow: {
    Icon: MoonStar,
    tab: 'umbre',
    cta: 'Vezi tot ce te încurcă',
    card: 'border-rose-200/90 from-rose-50/75 dark:border-rose-500/30 dark:from-[#2f171f] dark:via-[#26161d] dark:to-[#1d141b]',
    icon: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
    subtitle: 'text-rose-800/90 dark:text-rose-200/80',
    chip: 'border-rose-200/70 bg-rose-100/70 text-rose-900 dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-100',
    link: 'text-rose-700 hover:text-rose-900 dark:text-rose-300 dark:hover:text-rose-200',
  },
  moderate: {
    Icon: Scale,
    tab: 'moderat',
    cta: 'Vezi cum ești zi de zi',
    card: 'border-indigo-200/90 from-indigo-50/75 dark:border-indigo-500/30 dark:from-[#19203a] dark:via-[#161c31] dark:to-[#131828]',
    icon: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
    subtitle: 'text-indigo-800/90 dark:text-indigo-200/80',
    chip: '',
    link: 'text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200',
  },
} as const satisfies Record<PerspectiveKind, object>;

function PerspectiveCard({
  kind,
  report,
  onOpen,
}: {
  kind: PerspectiveKind;
  report: ReportResult;
  onOpen: (tab: AppTab) => void;
}) {
  const style = CARD_STYLES[kind];
  const meta = PERSPECTIVES[kind];
  const insights =
    kind === 'moderate'
      ? []
      : pickVisible(kind === 'light' ? report.strengths : report.pitfalls);

  return (
    <article
      className={`flex h-full flex-col rounded-3xl border bg-gradient-to-b via-white to-white p-5 shadow-xs sm:p-6 ${style.card}`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
        >
          <style.Icon className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            {meta.title}
          </h2>
          <p className={`text-[12.5px] font-medium ${style.subtitle}`}>
            {meta.subtitle}
          </p>
        </div>
      </div>

      {kind === 'moderate' ? (
        <div className="mt-5 space-y-5">
          {byStrength(report.domains).slice(0, 2).map((domain) => (
            <div key={domain.id}>
              <h3 className="text-[15.5px] font-bold text-slate-900 dark:text-white">
                {domain.label}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
                {domain.text}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-5">
            <h3 className="text-[15.5px] font-bold text-slate-900 dark:text-white">
              {insights[0].title}
            </h3>
            <InsightText insight={insights[0]} className="mt-1.5" />
          </div>
          <p className="mt-6 text-[12.5px] font-medium text-slate-500 dark:text-slate-400">
            Pe lângă asta:
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {insights.slice(1).map((insight) => (
              <li
                key={insight.id}
                className={`rounded-lg border px-2.5 py-1 text-[12.5px] font-semibold ${style.chip}`}
              >
                {insight.title}
              </li>
            ))}
          </ul>
        </>
      )}

      <Button
        onPress={() => onOpen(style.tab)}
        className={`mt-auto inline-flex cursor-pointer items-center gap-1 self-start pt-5 text-[13px] font-bold transition ${style.link}`}
      >
        {style.cta}
        <ArrowRight className="h-3.5 w-3.5" />
      </Button>
    </article>
  );
}

export function SummaryView({
  report,
  isDemoView,
  isSharedView,
  onStartOwnTest,
  onExtendTest,
  onNavigateTab,
  onChangeGroup,
  onPrint,
  onOpenShare,
}: SummaryViewProps) {
  const { archetype, secondaryArchetype } = report;
  const isOwn = !isDemoView && !isSharedView;

  return (
    <div className="space-y-5">
      {!isOwn && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-200/90 bg-amber-50/90 px-4 py-3 sm:flex-row sm:items-center sm:px-5 dark:border-amber-500/30 dark:bg-amber-950/35">
          <p className="text-[13px] text-amber-950 dark:text-amber-200">
            {isSharedView ? (
              <>
                <strong>Te uiți la rezultatul altcuiva.</strong> Cineva a avut
                curaj să ți-l trimită cu tot cu cusururi.
              </>
            ) : (
              <>
                <strong>Ăsta e un exemplu.</strong> Omul e inventat, dar cam așa
                o să arate și rezultatul tău.
              </>
            )}
          </p>
          <Button
            onPress={onStartOwnTest}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-amber-900 px-3.5 text-[12px] font-bold text-white transition hover:bg-amber-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Fă și tu testul
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}

      <section className="grid gap-x-12 gap-y-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-2 dark:border-slate-800 dark:bg-[#131b29]">
        <div>
        <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">
          {isOwn ? 'Tu ești' : 'Rezultat'}
        </p>
        <h1 className="mt-1 text-balance text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {archetype.name}
        </h1>
        <p className="mt-2 text-[16px] font-medium italic text-slate-600 dark:text-slate-300">
          {archetype.tagline}
        </p>
        <p className="mt-4 text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-200">
          {archetype.intro}
        </p>
        <p className="mt-4 text-[13.5px] leading-relaxed text-slate-500 dark:text-slate-400">
          {archetype.domain && (
            <>
              Numele e o poreclă, nu un verdict. Vine de la ce iese cel mai tare
              în evidență, adică{' '}
              <strong className="text-slate-800 dark:text-slate-100">
                {DOMAINS[archetype.domain].label.toLowerCase()}
              </strong>
              .{' '}
            </>
          )}
          {secondaryArchetype && (
            <>
              Ai și ceva din{' '}
              <strong className="text-slate-800 dark:text-slate-100">
                {secondaryArchetype.name}
              </strong>
              : {secondaryArchetype.tagline.charAt(0).toLowerCase()}
              {secondaryArchetype.tagline.slice(1)}.
            </>
          )}
        </p>

        {isOwn &&
          report.notes.map((note) => (
            <p
              key={note}
              className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/90 bg-amber-50/80 px-3.5 py-2.5 text-[13px] leading-relaxed text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {note}
            </p>
          ))}

        {isOwn && report.mode === 'rapid' && (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-slate-600 dark:text-slate-300">
            <span>
              Ai făcut varianta rapidă. Cu încă 30 de întrebări, benzile de pe
              linii se îngustează.
            </span>
            <Button
              onPress={onExtendTest}
              className="inline-flex cursor-pointer items-center gap-1 font-bold text-indigo-700 transition hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200"
            >
              Continuă testul
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <h2 className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isOwn ? 'Unde te așezi' : 'Unde se așază'}
          </h2>
          <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
            Punctul arată locul printre 100 de oameni puși în șir, iar banda
            colorată, cât de sigur e: în vreo 8 cazuri din 10, locul adevărat e
            undeva în ea. Niciun capăt nu e cel bun.
          </p>
          <div className="mt-4 space-y-2">
            {!isSharedView && (
              <ComparisonPicker value={report.group} onChange={onChangeGroup} />
            )}
            {COMPARISON_NOTES[report.group] && (
              <p className="text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                {COMPARISON_NOTES[report.group]}
              </p>
            )}
          </div>
          <div className="mt-5 space-y-5">
            {report.domains.map((domain) => (
              <ScaleSlider key={domain.id} scale={domain} />
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6 lg:self-end dark:border-slate-700/70">
          <h2 className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">
            Dacă ții minte un singur lucru
          </h2>
          <blockquote className="mt-2 text-balance text-[19px] font-semibold leading-snug text-slate-800 dark:text-slate-100">
            „{archetype.quote}”
          </blockquote>
          <p className="mt-3 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
            {archetype.closing}
          </p>
        </div>
      </section>

      <section
        className="grid gap-4 lg:grid-cols-3"
        aria-label="Cele trei fețe ale rezultatului"
      >
        {(['light', 'shadow', 'moderate'] as const).map((kind) => (
          <PerspectiveCard
            key={kind}
            kind={kind}
            report={report}
            onOpen={onNavigateTab}
          />
        ))}
      </section>

      <section>
        <article className="flex flex-col rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
          <h2 className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
            Și acum?
          </h2>
          <p className="mt-1 mb-5 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
            Poți închide pagina și uita tot până diseară. Sau poți încerca un
            exercițiu mic. Sau îi trimiți rezultatul cuiva care te știe bine și
            îl întrebi dacă se potrivește.
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            <Button
              onPress={() => onNavigateTab('integrare')}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13.5px] font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <NotebookPen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Vezi exercițiile
            </Button>
            <Button
              onPress={onPrint}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13.5px] font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <FileText className="h-4 w-4 text-slate-500 dark:text-slate-300" />
              Salvează ca PDF
            </Button>
            <Button
              onPress={onOpenShare}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-[13.5px] font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              <Share2 className="h-4 w-4" />
              Trimite cuiva, dacă ai curaj
            </Button>
          </div>
        </article>
      </section>

      <section className="px-1 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
        <h2 className="font-bold text-slate-700 dark:text-slate-200">
          Cât să crezi din toate astea
        </h2>
        <p className="mt-1.5 max-w-3xl">
          Testul măsoară cele cinci trăsături mari din psihologie (Big Five), cu
          întrebări adaptate din{' '}
          <a
            href="https://ipip.ori.org/"
            target="_blank"
            rel="noreferrer"
            className={SOURCE_LINK}
          >
            International Personality Item Pool
          </a>
          , și te compară cu{' '}
          <a
            href="https://osf.io/tbmh5/"
            target="_blank"
            rel="noreferrer"
            className={SOURCE_LINK}
          >
            {NORM_SAMPLE_SIZE.toLocaleString('ro-RO')} de adulți
          </a>{' '}
          care au răspuns la întrebările originale, în engleză, cei mai mulți din
          SUA. Varianta în română nu a fost validată, iar textele sunt scrise de
          noi, nu de un psiholog. Dacă ceva nu se potrivește, ai voie să nu ne
          crezi. Unele lucruri se văd totuși mai clar din afară.
        </p>
      </section>
    </div>
  );
}
