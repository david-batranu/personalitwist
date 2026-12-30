import {
  ArrowRight,
  Clock,
  Eye,
  Lock,
  MoonStar,
  Scale,
  Sparkles,
  SunMedium,
} from 'lucide-react';
import { Button, Radio, RadioGroup } from 'react-aria-components';
import type { TestMode } from '../types/personality';

interface LandingViewProps {
  mode: TestMode;
  onModeChange: (mode: TestMode) => void;
  answeredCount: number;
  totalQuestions: number;
  isUserComplete: boolean;
  hasDemo: boolean;
  onStart: () => void;
  onOpenReport: () => void;
  onOpenDemo: () => void;
}

export function LandingView({
  mode,
  onModeChange,
  answeredCount,
  totalQuestions,
  isUserComplete,
  hasDemo,
  onStart,
  onOpenReport,
  onOpenDemo,
}: LandingViewProps) {
  const hasProgress = !hasDemo && answeredCount > 0 && answeredCount < totalQuestions;

  return (
    <main className="mx-auto max-w-[1140px] px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      {/* Secțiunea Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.09em] text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/10 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          Test de personalitate · 3 perspective
        </div>

        <h1 className="mt-5 text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.08] dark:text-white">
          Personalitatea ta,{' '}
          <span className="bg-gradient-to-r from-emerald-600 via-indigo-600 to-rose-600 bg-clip-text text-transparent dark:from-emerald-400 dark:via-indigo-400 dark:to-rose-400">
            fără filtru
          </span>
          .
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-pretty text-[16px] leading-relaxed text-slate-600 sm:text-[17.5px] dark:text-slate-300">
          Majoritatea testelor online te flatează și îți vând doar jumătate din
          poveste. Același set de răspunsuri îți arată aici toate cele trei
          fațete: <strong>ce te ridică</strong>, <strong>ce te sabotează</strong>{' '}
          și <strong>cine ești de fapt zi de zi</strong>.
        </p>
      </section>

      {/* Previzualizare: cele 3 perspective */}
      <section
        className="mt-10 grid gap-4 md:grid-cols-3"
        aria-label="Cele trei perspective ale raportului"
      >
        <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50/90 to-white p-5 dark:border-emerald-500/25 dark:from-emerald-950/45 dark:to-[#131c28]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              <SunMedium className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-emerald-700 dark:text-emerald-300">
                1. Aspecte pozitive
              </div>
              <div className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">
                Lumini reale, fără lingușire
              </div>
            </div>
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
            Punctele forte care chiar se văd sub presiune — cum gândești, ce îi
            stabilizează pe cei din jur și unde poți avea încredere în tine.
          </p>
        </div>

        <div className="rounded-2xl border border-rose-200/80 bg-gradient-to-b from-rose-50/90 to-white p-5 dark:border-rose-500/25 dark:from-rose-950/45 dark:to-[#1a1824]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
              <MoonStar className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-rose-700 dark:text-rose-300">
                2. Aspecte negative
              </div>
              <div className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">
                Umbre și tipare de autosabotaj
              </div>
            </div>
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
            Partea incomodă pe care alte teste o ocolesc: mecanismele tale de
            apărare, ce refuzi să auzi și felul în care îți pui singur piedici.
          </p>
        </div>

        <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/90 to-white p-5 dark:border-indigo-500/25 dark:from-indigo-950/45 dark:to-[#151b2d]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <Scale className="h-5 w-5" />
            </span>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-indigo-700 dark:text-indigo-300">
                3. Privire moderată
              </div>
              <div className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">
                Echilibrul real, între extreme
              </div>
            </div>
          </div>
          <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
            Nici erou, nici ticălos: cum negociezi compromisurile cotidiene,
            unde funcționezi cel mai bine și ce merită păstrat ca atare.
          </p>
        </div>
      </section>

      {/* Selector durată și CTA */}
      <section className="mx-auto mt-10 max-w-2xl rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#131b29]">
        <RadioGroup
          value={mode}
          onChange={(val) => {
            if (val === 'complet' || val === 'rapid') onModeChange(val);
          }}
          aria-label="Alege durata testului"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="text-[13px] font-bold text-slate-900 dark:text-white">
              Alege varianta de test
            </span>
            <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5" />
              Poți schimba oricând fără să pierzi răspunsurile
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Radio
              value="complet"
              className="group relative flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-4 transition hover:border-indigo-300 selected:border-indigo-500 selected:bg-indigo-50/60 selected:ring-1 selected:ring-indigo-500/40 dark:border-slate-700/80 dark:bg-slate-800/40 dark:hover:border-indigo-500/50 dark:selected:border-indigo-400 dark:selected:bg-indigo-500/12"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-bold text-slate-900 dark:text-white">
                  Test complet
                </span>
                <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-[10.5px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  Recomandat
                </span>
              </div>
              <div className="mt-1 tabular-nums text-[12.5px] font-semibold text-slate-600 dark:text-slate-300">
                36 de afirmații · ~6 minute
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                Profil detaliat pe toate cele 6 axe, cu indicatori mai preciși
                și verificare încrucișată.
              </p>
            </Radio>

            <Radio
              value="rapid"
              className="group relative flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-4 transition hover:border-indigo-300 selected:border-indigo-500 selected:bg-indigo-50/60 selected:ring-1 selected:ring-indigo-500/40 dark:border-slate-700/80 dark:bg-slate-800/40 dark:hover:border-indigo-500/50 dark:selected:border-indigo-400 dark:selected:bg-indigo-500/12"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-bold text-slate-900 dark:text-white">
                  Test rapid
                </span>
                <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10.5px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  Esențial
                </span>
              </div>
              <div className="mt-1 tabular-nums text-[12.5px] font-semibold text-slate-600 dark:text-slate-300">
                18 afirmații · ~3 minute
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
                Acoperă toate cele 6 axe și 3 perspective, apoi îl poți extinde
                oricând la varianta completă.
              </p>
            </Radio>
          </div>
        </RadioGroup>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          {isUserComplete ? (
            <>
              <Button
                onPress={onOpenReport}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-[14.5px] font-bold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                Vezi raportul tău
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                onPress={onStart}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Revizuiește răspunsurile
              </Button>
            </>
          ) : (
            <>
              <Button
                onPress={onStart}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 text-[14.5px] font-bold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                {hasProgress
                  ? `Continuă testul (${answeredCount}/${totalQuestions})`
                  : 'Începe testul'}
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                onPress={onOpenDemo}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-[14px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <Eye className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                Vezi un profil demonstrativ
              </Button>
            </>
          )}
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[12px] text-slate-500 dark:text-slate-400">
          <Lock className="h-3.5 w-3.5 shrink-0" />
          100% client-side, fără cont. Răspunsurile rămân exclusiv pe dispozitivul tău.
        </p>
      </section>

      {/* Nota metodologică discretă */}
      <p className="mx-auto mt-8 max-w-2xl text-center text-[12px] leading-relaxed text-slate-500 dark:text-slate-400">
        VERITAS este un instrument de reflecție și autocunoaștere, nu un
        diagnostic clinic. Răspunde după cum reacționezi de obicei, nu după cum
        ai vrea să pari.
      </p>
    </main>
  );
}
