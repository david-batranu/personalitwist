import { Lock } from 'lucide-react';
import { Button, Tooltip, TooltipTrigger } from 'react-aria-components';

export function PrivacyBadge() {
  return (
    <TooltipTrigger delay={150} closeDelay={100}>
      <Button
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50 px-3 py-1.5 text-left transition hover:border-slate-300 hover:bg-slate-100/80 dark:border-slate-700/80 dark:bg-slate-800/70 dark:hover:border-slate-600 dark:hover:bg-slate-800"
        aria-label="Informații despre confidențialitate"
      >
        <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-300" />
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-bold tracking-tight text-slate-700 dark:text-slate-100">
            Date locale · Fără cont
          </span>
          <span className="hidden text-[10px] text-slate-500 sm:inline dark:text-slate-400">
            100% pe dispozitivul tău
          </span>
        </span>
      </Button>
      <Tooltip
        offset={8}
        className="z-50 max-w-xs rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[12px] leading-relaxed text-slate-700 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      >
        Răspunsurile, notițele și progresul tău rămân exclusiv în browserul tău
        (<code className="font-mono text-[11px]">localStorage</code>). Nu există
        server, cont sau trimitere automată de date.
      </Tooltip>
    </TooltipTrigger>
  );
}
