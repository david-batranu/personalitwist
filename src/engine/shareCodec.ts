import { QUESTIONS, getQuestionsForMode } from '../data/questions';
import type { TestMode } from '../types/personality';

const PREFIX = 'profil=v1.';

/**
 * Codifică răspunsurile într-un string compact URL-safe (`#profil=v1.c.4532...`).
 * Fiecare întrebare ocupă o singură cifră (1..5), iar '0' marchează lipsa răspunsului.
 */
export function encodeSharePayload(
  answers: Record<string, number>,
  mode: TestMode,
): string {
  const modeChar = mode === 'rapid' ? 'r' : 'c';
  const digits = QUESTIONS.map((q) => {
    const val = answers[q.id];
    if (typeof val === 'number' && val >= 1 && val <= 5) {
      return String(Math.round(val));
    }
    return '0';
  }).join('');

  return `${PREFIX}${modeChar}.${digits}`;
}

export interface DecodedSharePayload {
  mode: TestMode;
  answers: Record<string, number>;
}

/**
 * Decodează hash-ul URL generat de `encodeSharePayload`.
 * Returnează `null` dacă formatul este invalid sau nu conține suficiente răspunsuri.
 */
export function decodeSharePayload(hash: string): DecodedSharePayload | null {
  const cleaned = hash.replace(/^#/, '');
  if (!cleaned.startsWith(PREFIX)) return null;

  const rest = cleaned.slice(PREFIX.length);
  const parts = rest.split('.');
  if (parts.length !== 2) return null;

  const [modeChar, digits] = parts;
  if (modeChar !== 'r' && modeChar !== 'c') return null;
  if (digits.length !== QUESTIONS.length || !/^[0-5]+$/.test(digits)) {
    return null;
  }

  const mode: TestMode = modeChar === 'r' ? 'rapid' : 'complet';
  const answers: Record<string, number> = {};

  for (let i = 0; i < QUESTIONS.length; i++) {
    const val = Number(digits[i]);
    if (val >= 1 && val <= 5) {
      answers[QUESTIONS[i].id] = val;
    }
  }

  const required = getQuestionsForMode(mode);
  const answeredRequired = required.filter(
    (q) => typeof answers[q.id] === 'number',
  ).length;

  if (answeredRequired < required.length) {
    return null;
  }

  return { mode, answers };
}
