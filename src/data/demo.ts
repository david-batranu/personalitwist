import type { FacetId } from '../types/personality';
import { QUESTIONS } from './questions';

/**
 * Răspunsurile unui om inventat, pentru exemplu (Omul cu lista). Pe rând:
 * cele două întrebări spre capătul de sus, apoi cele două spre cel de jos.
 */
const DEMO: Record<FacetId, [number, number, number, number]> = {
  sociabilitate: [2, 2, 4, 3],
  initiativa: [4, 4, 2, 2],
  ritm: [4, 4, 2, 3],
  empatie: [4, 4, 2, 2],
  blandete: [2, 3, 5, 3],
  incredere: [3, 3, 4, 4],
  ordine: [5, 5, 1, 1],
  disciplina: [4, 5, 1, 2],
  chibzuinta: [4, 5, 1, 1],
  griji: [4, 4, 2, 1],
  nervi: [3, 3, 3, 4],
  presiune: [2, 1, 4, 5],
  curiozitate: [5, 4, 2, 1],
  frumos: [3, 2, 4, 4],
  noutate: [2, 3, 4, 4],
};

export const DEMO_ANSWERS: Record<string, number> = Object.fromEntries(
  QUESTIONS.map((q) => [
    q.id,
    DEMO[q.facet][(q.reversed ? 2 : 0) + (q.rapid ? 0 : 1)],
  ]),
);
