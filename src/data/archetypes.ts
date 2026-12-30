import type { ArchetypeDefinition, ArchetypeId } from '../types/personality';
import { ARCHETYPES_PART_1 } from './archetypesPart1';
import { ARCHETYPES_PART_2 } from './archetypesPart2';

export const ARCHETYPES: ArchetypeDefinition[] = [
  ...ARCHETYPES_PART_1,
  ...ARCHETYPES_PART_2,
];

export const ARCHETYPES_BY_ID: Record<ArchetypeId, ArchetypeDefinition> =
  ARCHETYPES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<ArchetypeId, ArchetypeDefinition>,
  );

/**
 * Răspunsuri demonstrative predefinite (profil: Arhitectul sceptic,
 * scoruri aproximative: Lumini ~74%, Umbre ~62%, Privire moderată ~68%).
 */
export const DEMO_ANSWERS: Record<string, number> = {
  // Claritate (ridicată)
  q01: 5,
  q02: 2, // reverse -> 4
  q03: 4,
  q04: 3,
  q05: 4,
  q06: 4,
  // Empatie (echilibrată)
  q07: 4,
  q08: 4,
  q09: 4,
  q10: 3, // reverse -> 3
  q11: 4,
  q12: 3,
  // Autonomie (ridicată)
  q13: 5,
  q14: 4,
  q15: 4,
  q16: 3,
  q17: 3,
  q18: 4,
  // Adaptabilitate (moderată)
  q19: 3,
  q20: 3, // reverse -> 3
  q21: 4,
  q22: 3,
  q23: 4,
  q24: 4,
  // Intensitate (moderată-ridicată)
  q25: 4,
  q26: 4,
  q27: 4,
  q28: 4,
  q29: 3,
  q30: 3,
  // Autenticitate (ridicată)
  q31: 5,
  q32: 4,
  q33: 4,
  q34: 3, // reverse -> 3
  q35: 4,
  q36: 4,
};
