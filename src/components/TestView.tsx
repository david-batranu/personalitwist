import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  Button,
  Dialog,
  Disclosure,
  DisclosurePanel,
  Heading,
  Modal,
  ModalOverlay,
  ProgressBar,
  Radio,
  RadioGroup,
  ToggleButton,
  ToggleButtonGroup,
} from 'react-aria-components';
import { AXES_META } from '../data/axes';
import { LIKERT_OPTIONS } from '../data/questions';
import type { Question, TestMode } from '../types/personality';

interface TestViewProps {
  mode: TestMode;
  onModeChange: (mode: TestMode) => void;
  questions: Question[];
  answers: Record<string, number>;
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onAnswer: (questionId: string, value: number) => void;
  onReset: () => void;
  onFinish: () => void;
}

export function TestView({
  mode,
  onModeChange,
  questions,
  answers,
  currentIndex,
  onIndexChange,
  onAnswer,
  onReset,
  onFinish,
}: TestViewProps) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const autoAdvanceTimer = useRef<number | null>(null);

  const safeIndex = Math.max(0, Math.min(currentIndex, questions.length - 1));
  const currentQuestion = questions[safeIndex];
  const currentAxis = AXES_META[currentQuestion.axis];
  const currentValue = answers[currentQuestion.id];

  const answeredCount = questions.filter(
    (q) => typeof answers[q.id] === 'number',
  ).length;
  const allAnswered = answeredCount >= questions.length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current !== null) {
        window.clearTimeout(autoAdvanceTimer.current);
      }
    };
  }, []);

  const handleSelectValue = (val: number) => {
    onAnswer(currentQuestion.id, val);
    if (autoAdvanceTimer.current !== null) {
      window.clearTimeout(autoAdvanceTimer.current);
    }
    if (safeIndex < questions.length - 1) {
      autoAdvanceTimer.current = window.setTimeout(() => {
        onIndexChange(safeIndex + 1);
      }, 220);
    }
  };

  // Suport taste 1-5 și săgeți stânga/dreapta
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmResetOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key >= '1' && e.key <= '5') {
        const num = Number(e.key);
        handleSelectValue(num);
      } else if (e.key === 'ArrowRight' && safeIndex < questions.length - 1) {
        onIndexChange(safeIndex + 1);
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        onIndexChange(safeIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="mx-auto max-w-[820px] space-y-5">
      {/* Bara de sus: mod + progres + reset */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-[#131b29]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToggleButtonGroup
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={new Set([mode])}
            onSelectionChange={(keys) => {
              const first = Array.from(keys)[0];
              if (first === 'rapid' || first === 'complet') {
                onModeChange(first);
              }
            }}
            aria-label="Durata testului"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700/90 dark:bg-slate-900/90"
          >
            <ToggleButton
              id="rapid"
              className="cursor-pointer rounded-lg px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition selected:bg-white selected:text-slate-900 selected:shadow-xs selected:ring-1 selected:ring-slate-200/80 dark:text-slate-400 dark:selected:bg-indigo-500/25 dark:selected:text-white dark:selected:ring-indigo-400/50"
            >
              Rapid (18)
            </ToggleButton>
            <ToggleButton
              id="complet"
              className="cursor-pointer rounded-lg px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition selected:bg-white selected:text-slate-900 selected:shadow-xs selected:ring-1 selected:ring-slate-200/80 dark:text-slate-400 dark:selected:bg-indigo-500/25 dark:selected:text-white dark:selected:ring-indigo-400/50"
            >
              Complet (36)
            </ToggleButton>
          </ToggleButtonGroup>

          <Button
            onPress={() => setConfirmResetOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-rose-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reia de la zero
          </Button>
        </div>

        <ProgressBar
          value={progressPct}
          aria-label="Progresul testului"
          className="mt-4"
        >
          {({ percentage }) => (
            <div>
              <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[12.5px]">
                <span className="tabular-nums font-semibold text-slate-700 dark:text-slate-200">
                  Întrebarea {safeIndex + 1} din {questions.length}
                  <span className="ml-2 font-normal text-slate-500 dark:text-slate-400">
                    ({answeredCount === 1 ? '1 completată' : `${answeredCount} completate`})
                  </span>
                </span>
                <span className="tabular-nums font-bold text-indigo-600 dark:text-indigo-400">
                  {progressPct}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-indigo-500 to-rose-500 transition-all duration-300"
                  style={{ width: `${percentage ?? progressPct}%` }}
                />
              </div>
            </div>
          )}
        </ProgressBar>
      </div>

      {/* Cardul întrebării active */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-9 dark:border-slate-800 dark:bg-[#131b29]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11.5px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
            {currentAxis.label} · {currentQuestion.context}
          </span>
          <span className="hidden text-[11px] font-medium text-slate-400 sm:inline dark:text-slate-500">
            Tastele 1–5 selectează · Săgețile navighează
          </span>
        </div>

        <h2 className="mt-6 text-balance text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl dark:text-white">
          {currentQuestion.text}
        </h2>

        <RadioGroup
          value={currentValue ? String(currentValue) : ''}
          onChange={(val) => handleSelectValue(Number(val))}
          aria-label="Cât de mult te reprezintă afirmația"
          className="mt-7 grid gap-2.5 sm:grid-cols-5"
        >
          {LIKERT_OPTIONS.map((opt) => {
            const isSelected = currentValue === opt.value;
            return (
              <Radio
                key={opt.value}
                value={String(opt.value)}
                className={`group flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition sm:flex-col sm:items-center sm:justify-center sm:gap-2 sm:px-2.5 sm:py-4 sm:text-center ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/90 text-indigo-900 shadow-xs ring-1 ring-indigo-500/40 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-white'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-indigo-300 hover:bg-white dark:border-slate-700/80 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:bg-slate-800/90'
                }`}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full tabular-nums text-[13px] font-bold transition ${
                    isSelected
                      ? 'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 group-hover:ring-indigo-300 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-600'
                  }`}
                >
                  {opt.shortLabel}
                </span>
                <span className="ml-3 flex-1 text-[13px] font-semibold leading-snug sm:ml-0 sm:flex-none sm:text-[11.5px]">
                  {opt.label}
                </span>
              </Radio>
            );
          })}
        </RadioGroup>

        {/* Navigare Înapoi / Înainte */}
        <div className="mt-7 flex items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <Button
            isDisabled={safeIndex === 0}
            onPress={() => onIndexChange(Math.max(0, safeIndex - 1))}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Înapoi
          </Button>

          {allAnswered ? (
            <Button
              onPress={onFinish}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 via-indigo-600 to-rose-600 px-5 text-[13px] font-bold text-white shadow-sm transition hover:opacity-95"
            >
              <Sparkles className="h-4 w-4" />
              Generează raportul fără filtru
            </Button>
          ) : (
            <Button
              isDisabled={safeIndex >= questions.length - 1}
              onPress={() =>
                onIndexChange(Math.min(questions.length - 1, safeIndex + 1))
              }
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-[13px] font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              Înainte
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Card de finalizare când toate afirmațiile au răspuns */}
      {allAnswered && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200/90 bg-emerald-50/80 p-5 sm:flex-row sm:items-center dark:border-emerald-500/30 dark:bg-emerald-950/35">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <div className="text-[14px] font-bold text-slate-900 dark:text-white">
                Ai răspuns la toate cele{' '}
                {questions.length >= 20
                  ? `${questions.length} de`
                  : questions.length}{' '}
                afirmații.
              </div>
              <p className="mt-0.5 text-[12.5px] text-slate-600 dark:text-slate-300">
                Poți revizui orice răspuns mai jos sau poți deschide acum
                raportul complet cu cele 3 perspective.
              </p>
            </div>
          </div>
          <Button
            onPress={onFinish}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 text-[13px] font-bold text-white transition hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
          >
            Vezi raportul
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Grila expandabilă de navigare rapidă */}
      <Disclosure className="rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#131b29]">
        {({ isExpanded }) => (
          <>
            <Heading>
              <Button
                slot="trigger"
                className="flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-left text-[13px] font-semibold text-slate-700 transition hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
              >
                <span>
                  Navigare rapidă pe întrebări ({answeredCount}/{questions.length}{' '}
                  completate)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </Button>
            </Heading>
            <DisclosurePanel
              className={
                isExpanded
                  ? 'border-t border-slate-100 px-5 pb-4 pt-3 dark:border-slate-800'
                  : 'hidden'
              }
            >
              <div className="flex flex-wrap gap-1.5">
                {questions.map((q, idx) => {
                  const answered = typeof answers[q.id] === 'number';
                  const active = idx === safeIndex;
                  return (
                    <Button
                      key={q.id}
                      onPress={() => onIndexChange(idx)}
                      aria-label={`Mergi la întrebarea ${idx + 1}${answered ? ' (completată)' : ' (necompletată)'}`}
                      className={`tabular-nums inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[11.5px] font-bold transition ${
                        active
                          ? 'bg-indigo-600 text-white shadow-xs dark:bg-indigo-400 dark:text-slate-950'
                          : answered
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:hover:bg-emerald-500/30'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </Button>
                  );
                })}
              </div>
            </DisclosurePanel>
          </>
        )}
      </Disclosure>

      {/* Modal de confirmare resetare */}
      <ModalOverlay
        isOpen={confirmResetOpen}
        onOpenChange={setConfirmResetOpen}
        isDismissable
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      >
        <Modal className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl outline-none dark:border-slate-700 dark:bg-[#131b29]">
          <Dialog className="outline-none">
            {({ close }) => (
              <>
                <Heading
                  slot="title"
                  className="text-[17px] font-bold text-slate-900 dark:text-white"
                >
                  Reiei testul de la zero?
                </Heading>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Toate răspunsurile salvate pe acest dispozitiv și bifele din
                  planul de integrare vor fi șterse. Notițele din jurnal rămân
                  păstrate.
                </p>
                <div className="mt-6 flex items-center justify-end gap-2.5">
                  <Button
                    onPress={close}
                    className="h-9 cursor-pointer rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Anulează
                  </Button>
                  <Button
                    onPress={() => {
                      onReset();
                      close();
                    }}
                    className="h-9 cursor-pointer rounded-xl bg-rose-600 px-4 text-[13px] font-bold text-white hover:bg-rose-700"
                  >
                    Șterge și reia
                  </Button>
                </div>
              </>
            )}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </div>
  );
}
