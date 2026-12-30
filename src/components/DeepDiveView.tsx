import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Compass,
  MoonStar,
  Scale,
  Sparkles,
  SunMedium,
} from 'lucide-react';
import {
  Button,
  Disclosure,
  DisclosurePanel,
  Heading,
} from 'react-aria-components';
import { AXIS_ORDER, AXES_META } from '../data/axes';
import type {
  AppTab,
  PerspectiveKind,
  ReportResult,
} from '../types/personality';
import { CircularGauge } from './ui/CircularGauge';
import { MetricBar } from './ui/MetricBar';

interface DeepDiveViewProps {
  perspective: PerspectiveKind;
  report: ReportResult;
  onNavigateTab: (tab: AppTab) => void;
}

interface DeepSection {
  id: string;
  title: string;
  body: string;
}

export function DeepDiveView({
  perspective,
  report,
  onNavigateTab,
}: DeepDiveViewProps) {
  const { archetype } = report;
  const computed = report[perspective];
  const axisBreakdown = report.perspectiveAxisScores[perspective];

  const meta =
    perspective === 'light'
      ? {
          title: 'Analiză lumini',
          eyebrow: '1. Aspecte pozitive',
          Icon: SunMedium,
          cardBorder: 'border-emerald-200/90 dark:border-emerald-500/30',
          heroBg:
            'bg-gradient-to-br from-emerald-50/90 via-white to-white dark:from-[#122b26] dark:via-[#122022] dark:to-[#131b29]',
          badgeBg:
            'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200',
          chipBg:
            'border-emerald-200/70 bg-emerald-100/70 text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-100',
          calloutClass:
            'border-emerald-200 bg-emerald-50/90 text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/12 dark:text-emerald-100',
          accentText: 'text-emerald-700 dark:text-emerald-300',
          nextTab: 'umbre' as AppTab,
          nextLabel: 'Continuă cu analiza umbrelor',
          sections: [
            {
              id: 'munca',
              title: 'Cum se vede lumina ta în muncă și proiecte',
              body: archetype.light.deepDive.inMunca,
            },
            {
              id: 'relatii',
              title: 'Cum îți susții oamenii în relații',
              body: archetype.light.deepDive.inRelatii,
            },
            {
              id: 'presiune',
              title: 'Cum răspunzi când crește presiunea',
              body: archetype.light.deepDive.subPresiune,
            },
            {
              id: 'superputere',
              title: 'Resursa ta rară (când o folosești cu măsură)',
              body: archetype.light.deepDive.superputereAscunsa,
            },
          ] satisfies DeepSection[],
        }
      : perspective === 'shadow'
        ? {
            title: 'Analiză umbre',
            eyebrow: '2. Aspecte negative',
            Icon: MoonStar,
            cardBorder: 'border-rose-200/90 dark:border-rose-500/30',
            heroBg:
              'bg-gradient-to-br from-rose-50/90 via-white to-white dark:from-[#2f171f] dark:via-[#24161e] dark:to-[#131b29]',
            badgeBg:
              'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200',
            chipBg:
              'border-rose-200/70 bg-rose-100/70 text-rose-900 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-100',
            calloutClass:
              'border-rose-200 bg-rose-50/90 text-rose-900 dark:border-rose-400/25 dark:bg-rose-500/12 dark:text-rose-100',
            accentText: 'text-rose-700 dark:text-rose-300',
            nextTab: 'moderat' as AppTab,
            nextLabel: 'Vezi privirea moderată',
            sections: [
              {
                id: 'sabotaj',
                title: 'Cum te sabotezi cel mai des',
                body: archetype.shadow.deepDive.cumTeSabotezi,
              },
              {
                id: 'incomod',
                title: 'Ce nu vrei să auzi, dar merită verificat',
                body: archetype.shadow.deepDive.ceNuVreiSaAuzi,
              },
              {
                id: 'declansatori',
                title: 'Declanșatori de stres și reacții automate',
                body: archetype.shadow.deepDive.declansatoriStres,
              },
              {
                id: 'aparare',
                title: 'Mecanismele tale de apărare',
                body: archetype.shadow.deepDive.mecanismeAparare,
              },
            ] satisfies DeepSection[],
          }
        : {
            title: 'Privire moderată',
            eyebrow: '3. Echilibrul real',
            Icon: Scale,
            cardBorder: 'border-indigo-200/90 dark:border-indigo-500/30',
            heroBg:
              'bg-gradient-to-br from-indigo-50/90 via-white to-white dark:from-[#19203a] dark:via-[#161c30] dark:to-[#131b29]',
            badgeBg:
              'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-200',
            chipBg:
              'border-indigo-200/70 bg-indigo-100/70 text-indigo-900 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-100',
            calloutClass:
              'border-indigo-200 bg-indigo-50/90 text-indigo-900 dark:border-indigo-400/25 dark:bg-indigo-500/12 dark:text-indigo-100',
            accentText: 'text-indigo-700 dark:text-indigo-300',
            nextTab: 'integrare' as AppTab,
            nextLabel: 'Deschide planul de integrare',
            sections: [
              {
                id: 'paradox',
                title: 'Paradoxul tău principal',
                body: archetype.moderate.deepDive.paradoxulTau,
              },
              {
                id: 'compromis',
                title: 'Compromisul cotidian',
                body: archetype.moderate.deepDive.compromisulCotidian,
              },
              {
                id: 'mediu',
                title: 'Unde funcționezi cel mai bine',
                body: archetype.moderate.deepDive.undeFunctioneziCelMaiBine,
              },
              {
                id: 'sfat',
                title: 'Un sfat pragmatic pe care îl poți aplica azi',
                body: archetype.moderate.deepDive.sfatPragmatic,
              },
            ] satisfies DeepSection[],
          };

  const Icon = meta.Icon;

  return (
    <div className="space-y-5">
      {/* Antet perspectivă */}
      <section
        className={`rounded-3xl border p-6 shadow-xs sm:p-8 ${meta.cardBorder} ${meta.heroBg}`}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] ${meta.badgeBg}`}
              >
                <Icon className="h-3.5 w-3.5" />
                {meta.eyebrow}
              </span>
              <span className="text-[12px] font-semibold text-slate-500 dark:text-slate-400">
                {archetype.name}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {meta.title}
            </h1>
            <p className="mt-1.5 text-[14px] font-medium text-slate-600 dark:text-slate-300">
              {computed.subtitle}
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200">
              {computed.narrative}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {computed.chips.map((chip) => (
                <span
                  key={chip}
                  className={`rounded-lg border px-2.5 py-1 text-[12px] font-semibold ${meta.chipBg}`}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3 md:items-end">
            <CircularGauge
              value={computed.score}
              label={computed.badge}
              perspective={perspective}
              size={126}
              strokeWidth={10}
            />
            <div
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-[12px] max-w-[260px] ${meta.calloutClass}`}
            >
              {perspective === 'shadow' ? (
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              ) : perspective === 'moderate' ? (
                <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              ) : (
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              )}
              <span>
                <strong>{computed.calloutLabel}:</strong> {computed.calloutText}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Grila: Acordioane detaliate + Distribuția pe axe */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Analiza detaliată cu React Aria Disclosure */}
        <section className="space-y-3 lg:col-span-7">
          <h2 className="px-1 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
            Lectură în profunzime
          </h2>
          {meta.sections.map((section, idx) => (
            <Disclosure
              key={section.id}
              defaultExpanded={idx < 2}
              className="rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#131b29]"
            >
              {({ isExpanded }) => (
                <>
                  <Heading>
                    <Button
                      slot="trigger"
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-[14.5px] font-bold text-slate-900 transition hover:text-indigo-700 dark:text-white dark:hover:text-indigo-300"
                    >
                      <span>{section.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </Button>
                  </Heading>
                  <DisclosurePanel
                    className={
                      isExpanded
                        ? 'border-t border-slate-100 px-5 pb-5 pt-3.5 text-[14px] leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300'
                        : 'hidden'
                    }
                  >
                    {section.body}
                  </DisclosurePanel>
                </>
              )}
            </Disclosure>
          ))}
        </section>

        {/* Scorurile pe cele 6 axe pentru această perspectivă */}
        <aside className="space-y-4 lg:col-span-5">
          <h2 className="px-1 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
            Harta pe cele 6 axe
          </h2>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
            <p className="mb-4 text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Valorile reflectă exclusiv afirmațiile din această perspectivă,
              calculate din răspunsurile tale.
            </p>
            <div className="space-y-4">
              {AXIS_ORDER.map((axisId) => {
                const axis = AXES_META[axisId];
                const caption =
                  perspective === 'light'
                    ? axis.lightLabel
                    : perspective === 'shadow'
                      ? axis.shadowLabel
                      : axis.moderateLabel;
                return (
                  <div key={axisId}>
                    <MetricBar
                      label={axis.label}
                      value={axisBreakdown[axisId]}
                      perspective={perspective}
                    />
                    <p className="mt-1 text-[11.5px] text-slate-500 dark:text-slate-400">
                      {caption}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sub-metricile esențiale ale arhetipului */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#131b29]">
            <h3 className="mb-3.5 text-[12.5px] font-extrabold uppercase tracking-[0.05em] text-slate-700 dark:text-slate-200">
              Indicatori-cheie · {archetype.name}
            </h3>
            <div className="space-y-3">
              {computed.metrics.map((metric) => (
                <MetricBar
                  key={metric.id}
                  label={metric.label}
                  value={metric.value}
                  perspective={perspective}
                  compact
                />
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Navigare jos */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <Button
          onPress={() => onNavigateTab('rezumat')}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Înapoi la rezumat
        </Button>

        <Button
          onPress={() => onNavigateTab(meta.nextTab)}
          className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-bold transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 ${meta.accentText}`}
        >
          {meta.nextLabel}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
