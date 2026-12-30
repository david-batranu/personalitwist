import type { Pole, Side, TraitId } from '../types/personality';
import { QUESTIONS } from './questions';

/** Răspunsurile unui om inventat, pentru profilul demonstrativ (Arhitectul sceptic). */
const DEMO: Record<TraitId, Record<Pole, Record<Side, [number, number]>>> = {
  gandire: {
    high: { strength: [5, 5], pitfall: [5, 4] },
    low: { strength: [1, 2], pitfall: [1, 2] },
  },
  oameni: {
    high: { strength: [3, 4], pitfall: [2, 2] },
    low: { strength: [3, 4], pitfall: [5, 4] },
  },
  independenta: {
    high: { strength: [5, 4], pitfall: [4, 4] },
    low: { strength: [3, 2], pitfall: [2, 2] },
  },
  schimbare: {
    high: { strength: [3, 3], pitfall: [2, 2] },
    low: { strength: [5, 4], pitfall: [4, 3] },
  },
  ritm: {
    high: { strength: [5, 4], pitfall: [4, 2] },
    low: { strength: [2, 3], pitfall: [2, 2] },
  },
  sinceritate: {
    high: { strength: [4, 5], pitfall: [3, 5] },
    low: { strength: [2, 3], pitfall: [2, 1] },
  },
};

export const DEMO_ANSWERS: Record<string, number> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, DEMO[q.trait][q.pole][q.side][q.rapid ? 0 : 1]]),
);
