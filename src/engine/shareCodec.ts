import { getQuestionsForMode } from '../data/questions';
import type { TestMode } from '../types/personality';

const PREFIX = 'profil=v2.';

/**
 * Codifică răspunsurile într-un text scurt, bun de pus în URL
 * (`#profil=v2.c.4532...`). Fiecare întrebare ocupă o cifră (1..5), iar 0
 * înseamnă „fără răspuns”.
 */
export function encodeSharePayload(
  answers: Record<string, number>,
  mode: TestMode,
): string {
  const digits = getQuestionsForMode(mode)
    .map((q) => {
      const val = answers[q.id];
      return typeof val === 'number' && val >= 1 && val <= 5
        ? String(Math.round(val))
        : '0';
    })
    .join('');
  return `${PREFIX}${mode === 'rapid' ? 'r' : 'c'}.${digits}`;
}

export interface DecodedSharePayload {
  mode: TestMode;
  answers: Record<string, number>;
}

/** Întoarce `null` dacă linkul e greșit sau îi lipsesc răspunsuri. */
export function decodeSharePayload(hash: string): DecodedSharePayload | null {
  const match = /^#?profil=v2\.([rc])\.([1-5]+)$/.exec(hash);
  if (!match) return null;

  const mode: TestMode = match[1] === 'r' ? 'rapid' : 'complet';
  const questions = getQuestionsForMode(mode);
  if (match[2].length !== questions.length) return null;

  const answers = Object.fromEntries(
    questions.map((q, i) => [q.id, Number(match[2][i])]),
  );
  return { mode, answers };
}
