import { getQuestionsForMode } from '../data/questions';
import type { ComparisonGroup, TestMode } from '../types/personality';

const PREFIX = 'profil=v3.';

const GROUP_LETTERS: Record<ComparisonGroup, string> = {
  toti: 't',
  femei: 'f',
  barbati: 'b',
};

/**
 * Codifică răspunsurile într-un text scurt, bun de pus în URL
 * (`#profil=v3.ct.4532...`): varianta testului, grupul de comparație, apoi câte
 * o cifră (1..5) pentru fiecare întrebare. 0 înseamnă „fără răspuns”.
 */
export function encodeSharePayload(
  answers: Record<string, number>,
  mode: TestMode,
  group: ComparisonGroup = 'toti',
): string {
  const digits = getQuestionsForMode(mode)
    .map((q) => {
      const val = answers[q.id];
      return typeof val === 'number' && val >= 1 && val <= 5
        ? String(Math.round(val))
        : '0';
    })
    .join('');
  return `${PREFIX}${mode === 'rapid' ? 'r' : 'c'}${GROUP_LETTERS[group]}.${digits}`;
}

export interface DecodedSharePayload {
  mode: TestMode;
  group: ComparisonGroup;
  answers: Record<string, number>;
}

/** Întoarce `null` dacă linkul e greșit sau îi lipsesc răspunsuri. */
export function decodeSharePayload(hash: string): DecodedSharePayload | null {
  const match = /^#?profil=v3\.([rc])([tfb])\.([1-5]+)$/.exec(hash);
  if (!match) return null;

  const mode: TestMode = match[1] === 'r' ? 'rapid' : 'complet';
  const group = (Object.keys(GROUP_LETTERS) as ComparisonGroup[]).find(
    (g) => GROUP_LETTERS[g] === match[2],
  )!;
  const questions = getQuestionsForMode(mode);
  if (match[3].length !== questions.length) return null;

  const answers = Object.fromEntries(
    questions.map((q, i) => [q.id, Number(match[3][i])]),
  );
  return { mode, group, answers };
}
