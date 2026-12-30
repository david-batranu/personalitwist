import type { Insight } from '../../types/personality';

/** În română, ghilimelele din interiorul altor ghilimele se scriu «așa». */
export function innerQuotes(text: string): string {
  return text.replace(/„/g, '«').replace(/”/g, '»');
}

/** Răspunsurile care susțin textul; dacă niciunul nu e de acord, îl arătăm pe cel mai apropiat. */
export function relevantEvidence(insight: Insight) {
  const agreeing = insight.evidence.filter(
    (e) => e.answer !== 'Deloc' && e.answer !== 'Mai degrabă nu',
  );
  return agreeing.length > 0 ? agreeing : insight.evidence.slice(0, 1);
}

interface InsightTextProps {
  insight: Insight;
  className?: string;
}

export function InsightText({ insight, className = '' }: InsightTextProps) {
  return (
    <div className={className}>
      <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
        {insight.level === 'Rareori' && (
          <em>La tine se întâmplă rar. Când se întâmplă, arată cam așa: </em>
        )}
        {insight.text}
      </p>
      <ul className="mt-3 space-y-1 border-l-2 border-slate-200 pl-3 text-[12.5px] leading-snug text-slate-500 dark:border-slate-700 dark:text-slate-400">
        {relevantEvidence(insight).map((e) => (
          <li key={e.question}>
            Ai răspuns <strong className="font-semibold">„{e.answer}”</strong> la
            „{innerQuotes(e.question)}”
          </li>
        ))}
      </ul>
    </div>
  );
}
