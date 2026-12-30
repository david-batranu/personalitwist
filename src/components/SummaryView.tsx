import {
  AlertTriangle,
  ArrowRight,
  Check,
  Compass,
  FileText,
  Globe,
  MoonStar,
  Rocket,
  Scale,
  Share2,
  SlidersHorizontal,
  Sparkles,
  SunMedium,
  UserRound,
} from 'lucide-react';
import { Button } from 'react-aria-components';
import type { AppTab, ReportResult } from '../types/personality';
import { CircularGauge } from './ui/CircularGauge';
import { MetricBar } from './ui/MetricBar';
import { RadarChart } from './ui/RadarChart';

interface SummaryViewProps {
  report: ReportResult;
  isDemoView: boolean;
  isSharedView: boolean;
  onStartOwnTest: () => void;
  onNavigateTab: (tab: AppTab) => void;
  onPrint: () => void;
  onOpenShare: () => void;
}

export function SummaryView({
  report,
  isDemoView,
  isSharedView,
  onStartOwnTest,
  onNavigateTab,
  onPrint,
  onOpenShare,
}: SummaryViewProps) {
  const { archetype, secondaryArchetype, light, shadow, moderate } = report;

  return (
    <div className="space-y-5">
      {/* Banner demo / profil partajat */}
      {(isDemoView || isSharedView) && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-200/90 bg-amber-50/90 px-4 py-3 sm:flex-row sm:items-center sm:px-5 dark:border-amber-500/30 dark:bg-amber-950/35">
          <div className="text-[13px] text-amber-950 dark:text-amber-200">
            {isSharedView ? (
              <>
                <strong>Vizualizezi un profil partajat</strong> — rezultatele
                sunt reconstruite local din linkul primit.
              </>
            ) : (
              <>
                <strong>Profil demonstrativ ({archetype.name})</strong> — o
                previzualizare a modului în care arată raportul complet.
              </>
            )}
          </div>
          <Button
            onPress={onStartOwnTest}
            className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-amber-900 px-3.5 text-[12px] font-bold text-white transition hover:bg-amber-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            Fă-ți propriul test
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}

      {/* Card principal de introducere */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#131b29]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.07em] text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
            Raport de personalitate · 3 perspective
          </span>
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 tabular-nums text-[10.5px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {report.mode === 'rapid' ? 'Mod rapid (18)' : 'Mod complet (36)'} · potrivire {report.archetypeMatch}%
          </span>
        </div>

        <h1 className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] dark:text-white">
          Rezultatele tale: personalitatea ta fără filtru
        </h1>
        <p className="mt-1.5 max-w-3xl text-[14px] leading-relaxed text-slate-600 sm:text-[14.5px] dark:text-slate-300">
          Majoritatea testelor te flatează și îți spun doar jumătate din adevăr.
          Noi îți arătăm totul: ce ai bun, ce te sabotează și cine ești în
          realitate.
        </p>

        {/* Banda de arhetip + 3 scoruri */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 lg:flex-row lg:items-center lg:justify-between dark:border-slate-700/70 dark:bg-slate-900/60">
          <div className="flex items-start gap-2.5 sm:items-center">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <UserRound className="h-4 w-4" />
            </span>
            <p className="text-[13.5px] leading-snug text-slate-800 dark:text-slate-100">
              <strong className="uppercase tracking-wide">
                {archetype.name}
              </strong>{' '}
              <span className="text-slate-400 dark:text-slate-500">—</span>{' '}
              <span className="text-slate-600 dark:text-slate-300">
                {archetype.tagline}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-1 text-[12px] font-semibold text-emerald-800 tabular-nums dark:border-emerald-500/30 dark:bg-emerald-500/12 dark:text-emerald-300">
              <SunMedium className="h-3.5 w-3.5" />
              Lumini: <strong>{light.score}%</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200/80 bg-rose-50/90 px-2.5 py-1 text-[12px] font-semibold text-rose-800 tabular-nums dark:border-rose-500/30 dark:bg-rose-500/12 dark:text-rose-300">
              <MoonStar className="h-3.5 w-3.5" />
              Umbre: <strong>{shadow.score}%</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/80 bg-indigo-50/90 px-2.5 py-1 text-[12px] font-semibold text-indigo-800 tabular-nums dark:border-indigo-500/30 dark:bg-indigo-500/12 dark:text-indigo-300">
              <Scale className="h-3.5 w-3.5" />
              Privire moderată: <strong>{moderate.score}%</strong>
            </span>
          </div>
        </div>
      </section>

      {/* GRILA CELOR 3 PERSPECTIVE */}
      <section
        className="grid gap-4 lg:grid-cols-3"
        aria-label="Cele trei perspective ale profilului"
      >
        {/* CARD 1: ASPECTE POZITIVE */}
        <article className="flex h-full flex-col rounded-3xl border border-emerald-200/90 bg-gradient-to-b from-emerald-50/75 via-white to-white p-5 shadow-xs sm:p-6 dark:border-emerald-500/30 dark:from-[#122b26] dark:via-[#122424] dark:to-[#111c22]">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              <SunMedium className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-[14.5px] font-extrabold uppercase tracking-[0.03em] text-slate-900 dark:text-white">
                1. Aspecte pozitive
              </h2>
              <p className="text-[12px] font-medium text-emerald-800/80 dark:text-emerald-200/75">
                {light.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <CircularGauge
              value={light.score}
              label={light.badge}
              perspective="light"
            />
            <div className="flex flex-1 flex-col gap-1.5">
              {light.chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center rounded-lg border border-emerald-200/70 bg-emerald-100/70 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-500/15 dark:text-emerald-100"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-5 text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-200/90">
            {light.narrative}
          </p>

          <div className="mt-5 space-y-3">
            {light.metrics.map((metric) => (
              <MetricBar
                key={metric.id}
                label={metric.label}
                value={metric.value}
                perspective="light"
              />
            ))}
          </div>

          <div className="mt-auto pt-5">
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200/90 bg-emerald-50/90 px-3.5 py-2.5 text-[12px] leading-snug text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/12 dark:text-emerald-100">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-300" />
              <span>
                <strong>{light.calloutLabel}:</strong> {light.calloutText}
              </span>
            </div>

            <Button
              onPress={() => onNavigateTab('lumini')}
              className="mt-3 inline-flex cursor-pointer items-center gap-1 text-[12px] font-bold text-emerald-700 transition hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Vezi analiza completă
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </article>

        {/* CARD 2: ASPECTE NEGATIVE */}
        <article className="flex h-full flex-col rounded-3xl border border-rose-200/90 bg-gradient-to-b from-rose-50/75 via-white to-white p-5 shadow-xs sm:p-6 dark:border-rose-500/30 dark:from-[#2f171f] dark:via-[#26161d] dark:to-[#1d141b]">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
              <MoonStar className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-[14.5px] font-extrabold uppercase tracking-[0.03em] text-slate-900 dark:text-white">
                2. Aspecte negative
              </h2>
              <p className="text-[12px] font-medium text-rose-800/80 dark:text-rose-200/75">
                {shadow.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <CircularGauge
              value={shadow.score}
              label={shadow.badge}
              perspective="shadow"
            />
            <div className="flex flex-1 flex-col gap-1.5">
              {shadow.chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center rounded-lg border border-rose-200/70 bg-rose-100/70 px-2.5 py-1 text-[11.5px] font-semibold text-rose-900 dark:border-rose-400/20 dark:bg-rose-500/15 dark:text-rose-100"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-5 text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-200/90">
            {shadow.narrative}
          </p>

          <div className="mt-5 space-y-3">
            {shadow.metrics.map((metric) => (
              <MetricBar
                key={metric.id}
                label={metric.label}
                value={metric.value}
                perspective="shadow"
              />
            ))}
          </div>

          <div className="mt-auto pt-5">
            <div className="flex items-start gap-2 rounded-xl border border-rose-200/90 bg-rose-50/90 px-3.5 py-2.5 text-[12px] leading-snug text-rose-900 dark:border-rose-400/25 dark:bg-rose-500/12 dark:text-rose-100">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-300" />
              <span>
                <strong>{shadow.calloutLabel}:</strong> {shadow.calloutText}
              </span>
            </div>

            <Button
              onPress={() => onNavigateTab('umbre')}
              className="mt-3 inline-flex cursor-pointer items-center gap-1 text-[12px] font-bold text-rose-700 transition hover:text-rose-900 dark:text-rose-300 dark:hover:text-rose-200"
            >
              Vezi analiza completă
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </article>

        {/* CARD 3: PRIVIRE MODERATĂ */}
        <article className="flex h-full flex-col rounded-3xl border border-indigo-200/90 bg-gradient-to-b from-indigo-50/75 via-white to-white p-5 shadow-xs sm:p-6 dark:border-indigo-500/30 dark:from-[#19203a] dark:via-[#161c31] dark:to-[#131828]">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <Scale className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-[14.5px] font-extrabold uppercase tracking-[0.03em] text-slate-900 dark:text-white">
                3. Privire moderată
              </h2>
              <p className="text-[12px] font-medium text-indigo-800/80 dark:text-indigo-200/75">
                {moderate.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <CircularGauge
              value={moderate.score}
              label={moderate.badge}
              perspective="moderate"
            />
            <div className="flex flex-1 flex-col gap-1.5">
              {moderate.chips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center rounded-lg border border-indigo-200/70 bg-indigo-100/70 px-2.5 py-1 text-[11.5px] font-semibold text-indigo-900 dark:border-indigo-400/20 dark:bg-indigo-500/15 dark:text-indigo-100"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-5 text-[13.5px] leading-relaxed text-slate-700 dark:text-slate-200/90">
            {moderate.narrative}
          </p>

          <div className="mt-5 space-y-3">
            {moderate.metrics.map((metric) => (
              <MetricBar
                key={metric.id}
                label={metric.label}
                value={metric.value}
                perspective="moderate"
              />
            ))}
          </div>

          <div className="mt-auto pt-5">
            <div className="flex items-start gap-2 rounded-xl border border-indigo-200/90 bg-indigo-50/90 px-3.5 py-2.5 text-[12px] leading-snug text-indigo-900 dark:border-indigo-400/25 dark:bg-indigo-500/12 dark:text-indigo-100">
              <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-300" />
              <span>
                <strong>{moderate.calloutLabel}:</strong> {moderate.calloutText}
              </span>
            </div>

            <Button
              onPress={() => onNavigateTab('moderat')}
              className="mt-3 inline-flex cursor-pointer items-center gap-1 text-[12px] font-bold text-indigo-700 transition hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200"
            >
              Vezi analiza completă
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </article>
      </section>

      {/* RÂNDUL INFERIOR: 3 carduri */}
      <section className="grid gap-4 lg:grid-cols-3">
        {/* Hartă comparativă */}
        <article className="flex flex-col rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
          <div className="mb-3 flex items-center gap-2">
            <Globe className="h-4 w-4 text-slate-600 dark:text-slate-300" />
            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-slate-900 dark:text-white">
              Hartă comparativă
            </h3>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <RadarChart
              lightScore={light.score}
              shadowScore={shadow.score}
              moderateScore={moderate.score}
              axisScores={report.axisScores}
              size={228}
            />
          </div>
        </article>

        {/* Concluzia testului */}
        <article className="flex flex-col rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-slate-900 dark:text-white">
              Concluzia testului
            </h3>
          </div>
          <blockquote className="text-[15.5px] font-medium italic leading-relaxed text-slate-800 dark:text-slate-100">
            „{archetype.conclusionQuote}”
          </blockquote>
          <p className="mt-4 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
            {archetype.conclusionPersonal}
          </p>
          <div className="mt-auto pt-4">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-[12px] text-slate-600 dark:border-slate-700/70 dark:bg-slate-900/60 dark:text-slate-300">
              Nuanță secundară:{' '}
              <strong className="text-slate-900 dark:text-white">
                {secondaryArchetype.name}
              </strong>{' '}
              — {secondaryArchetype.tagline.toLowerCase()}.
            </div>
          </div>
        </article>

        {/* Plan de acțiune */}
        <article className="flex flex-col rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
          <div className="mb-3 flex items-center gap-2">
            <Rocket className="h-4 w-4 text-slate-600 dark:text-slate-300" />
            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-slate-900 dark:text-white">
              Plan de acțiune
            </h3>
          </div>
          <p className="mb-4 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
            Transformă rezultatul în claritate concretă: salvează raportul,
            lucrează cu umbrele sau testează-ți curajul cu cei apropiați.
          </p>

          <div className="mt-auto flex flex-col gap-2.5">
            <Button
              onPress={onPrint}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13px] font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <FileText className="h-4 w-4 text-slate-500 dark:text-slate-300" />
              Ghid de lucru cu umbrele (PDF)
            </Button>

            <Button
              onPress={() => onNavigateTab('integrare')}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13px] font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              <SlidersHorizontal className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Strategii de echilibrare
            </Button>

            <Button
              onPress={onOpenShare}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-[13px] font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              <Share2 className="h-4 w-4" />
              Distribuie rezultatele (dacă ai curaj)
            </Button>
          </div>
        </article>
      </section>
    </div>
  );
}
