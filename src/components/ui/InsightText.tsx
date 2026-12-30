import type { Insight } from '../../types/personality';

/** În română, ghilimelele din interiorul altor ghilimele se scriu «așa». */
export function innerQuotes(text: string): string {
  return text.replace(/„/g, '«').replace(/”/g, '»');
}

export const FAINT_INTRO = 'La tine se vede puțin. Când se vede, arată cam așa: ';

interface InsightTextProps {
  insight: Insight;
  className?: string;
}

/** Textul, plus răspunsurile pe care se bazează și, dacă există, cel care îl contrazice. */
export function InsightText({ insight, className = '' }: InsightTextProps) {
  const supporting = insight.evidence.filter((e) => e.support > 0).slice(0, 3);
  const contrary = insight.evidence.filter((e) => e.support < 0).at(-1);

  return (
    <div className={className}>
      <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
        {insight.faint && <em>{FAINT_INTRO}</em>}
        {insight.text}
      </p>
      <ul className="mt-3 space-y-1 border-l-2 border-slate-200 pl-3 text-[12.5px] leading-snug text-slate-500 dark:border-slate-700 dark:text-slate-400">
        {supporting.map((e) => (
          <li key={e.question}>
            Ai răspuns <strong className="font-semibold">„{e.answer}”</strong> la
            „{innerQuotes(e.question)}”
          </li>
        ))}
        {contrary && (
          <li>
            {supporting.length > 0 ? 'Dar ai răspuns ' : 'Ai răspuns '}
            <strong className="font-semibold">„{contrary.answer}”</strong> la „
            {innerQuotes(contrary.question)}”
            {supporting.length === 0 &&
              ', numai că cei mai mulți oameni sunt și mai hotărâți aici'}
          </li>
        )}
        {supporting.length === 0 && !contrary && (
          <li>Aici ai răspuns numai „Așa și așa”.</li>
        )}
      </ul>
    </div>
  );
}
