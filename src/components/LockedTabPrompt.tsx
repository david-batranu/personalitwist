import { ArrowRight, Eye, Lock } from 'lucide-react';
import { Button } from 'react-aria-components';

interface LockedTabPromptProps {
  answeredCount: number;
  totalQuestions: number;
  onResumeTest: () => void;
  onOpenDemo: () => void;
}

export function LockedTabPrompt({
  answeredCount,
  totalQuestions,
  onResumeTest,
  onOpenDemo,
}: LockedTabPromptProps) {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-slate-200/90 bg-white p-8 text-center shadow-xs dark:border-slate-800 dark:bg-[#131b29]">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <Lock className="h-5 w-5" />
      </span>
      <h2 className="mt-4 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Raportul se deblochează la finalul testului
      </h2>
      <p className="mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
        Ai completat{' '}
        <strong className="tabular-nums">
          {answeredCount} din {totalQuestions}
        </strong>{' '}
        afirmații. Continuă răspunsurile pentru profilul tău real sau
        explorează un profil demonstrativ.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
        <Button
          onPress={onResumeTest}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-[13.5px] font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
        >
          {answeredCount > 0 ? 'Continuă testul' : 'Începe testul'}
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button
          onPress={onOpenDemo}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-[13.5px] font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Eye className="h-4 w-4" />
          Vezi profilul demonstrativ
        </Button>
      </div>
    </div>
  );
}
