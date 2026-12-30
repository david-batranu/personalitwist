import { describe, expect, it } from 'vitest';
import { ARCHETYPES, DEMO_ANSWERS } from '../data/archetypes';
import { AXIS_ORDER } from '../data/axes';
import { QUESTIONS, getQuestionsForMode } from '../data/questions';
import { computeReport, normalizeAnswer } from '../engine/scoring';
import { decodeSharePayload, encodeSharePayload } from '../engine/shareCodec';
import type { ArchetypeDefinition } from '../types/personality';

function buildAnswersForArchetype(
  target: ArchetypeDefinition,
): Record<string, number> {
  const answers: Record<string, number> = {};
  for (const q of QUESTIONS) {
    const axisScore = target.axisProfile[q.axis];
    // Convertim scorul țintă 0..100 în 1..5
    let raw: number;
    if (q.perspective === 'light') {
      raw = Math.round(1 + (axisScore / 100) * 4);
    } else if (q.perspective === 'moderate') {
      raw = Math.round(2 + (axisScore / 100) * 2.5);
    } else {
      const highAxes = ['claritate', 'intensitate', 'autonomie', 'autenticitate'];
      const effective = highAxes.includes(q.axis) ? axisScore : 100 - axisScore;
      raw = Math.round(1 + (effective / 100) * 4);
    }
    raw = Math.max(1, Math.min(5, raw));
    if (q.reverse) {
      raw = 6 - raw;
    }
    answers[q.id] = raw;
  }
  return answers;
}

describe('normalizeAnswer', () => {
  it('mapează corect scala 1..5 la 0..100', () => {
    expect(normalizeAnswer(1)).toBe(0);
    expect(normalizeAnswer(3)).toBe(50);
    expect(normalizeAnswer(5)).toBe(100);
  });

  it('inversează corect itemii cu reverse=true', () => {
    expect(normalizeAnswer(1, true)).toBe(100);
    expect(normalizeAnswer(2, true)).toBe(75);
    expect(normalizeAnswer(4, true)).toBe(25);
    expect(normalizeAnswer(5, true)).toBe(0);
  });
});

describe('computeReport', () => {
  it('produce Arhitectul sceptic și scoruri realiste pentru DEMO_ANSWERS', () => {
    const report = computeReport(DEMO_ANSWERS, 'complet');
    expect(report.archetype.id).toBe('arhitectul-sceptic');
    expect(report.lightScore).toBeGreaterThanOrEqual(65);
    expect(report.lightScore).toBeLessThanOrEqual(85);
    expect(report.shadowScore).toBeGreaterThanOrEqual(52);
    expect(report.shadowScore).toBeLessThanOrEqual(75);
    expect(report.moderateScore).toBeGreaterThanOrEqual(58);
    expect(report.moderateScore).toBeLessThanOrEqual(80);
    expect(report.answeredCount).toBe(36);
    expect(report.totalQuestions).toBe(36);
  });

  it('funcționează corect atât în modul rapid (18) cât și în modul complet (36)', () => {
    const rapid = computeReport(DEMO_ANSWERS, 'rapid');
    const complet = computeReport(DEMO_ANSWERS, 'complet');

    expect(rapid.totalQuestions).toBe(18);
    expect(rapid.answeredCount).toBe(18);
    expect(complet.totalQuestions).toBe(36);
    expect(Math.abs(rapid.lightScore - complet.lightScore)).toBeLessThanOrEqual(15);
    expect(Math.abs(rapid.shadowScore - complet.shadowScore)).toBeLessThanOrEqual(15);
    expect(Math.abs(rapid.moderateScore - complet.moderateScore)).toBeLessThanOrEqual(15);
  });

  it('păstrează toate scorurile și sub-metricile în intervalul [0, 100]', () => {
    const allOnes = Object.fromEntries(QUESTIONS.map((q) => [q.id, 1]));
    const allFives = Object.fromEntries(QUESTIONS.map((q) => [q.id, 5]));

    for (const sample of [allOnes, allFives, DEMO_ANSWERS]) {
      const report = computeReport(sample, 'complet');
      expect(report.lightScore).toBeGreaterThanOrEqual(0);
      expect(report.lightScore).toBeLessThanOrEqual(100);
      expect(report.shadowScore).toBeGreaterThanOrEqual(0);
      expect(report.shadowScore).toBeLessThanOrEqual(100);
      expect(report.moderateScore).toBeGreaterThanOrEqual(0);
      expect(report.moderateScore).toBeLessThanOrEqual(100);

      for (const axis of AXIS_ORDER) {
        expect(report.axisScores[axis]).toBeGreaterThanOrEqual(0);
        expect(report.axisScores[axis]).toBeLessThanOrEqual(100);
      }

      for (const p of [report.light, report.shadow, report.moderate]) {
        for (const m of p.metrics) {
          expect(m.value).toBeGreaterThanOrEqual(0);
          expect(m.value).toBeLessThanOrEqual(100);
        }
      }
    }
  });

  it('distinge clar majoritatea arhetipurilor pe profiluri sintetice diferite', () => {
    const matchedIds = new Set<string>();
    for (const arch of ARCHETYPES) {
      const report = computeReport(buildAnswersForArchetype(arch), 'complet');
      matchedIds.add(report.archetype.id);
    }
    expect(matchedIds.size).toBeGreaterThanOrEqual(6);
  });

  it('răspunsurile inverse influențează efectiv scorul final', () => {
    const base = { ...DEMO_ANSWERS, q02: 1 }; // reverse -> 100
    const flipped = { ...DEMO_ANSWERS, q02: 5 }; // reverse -> 0
    const rBase = computeReport(base, 'complet');
    const rFlipped = computeReport(flipped, 'complet');
    expect(rBase.perspectiveAxisScores.light.claritate).toBeGreaterThan(
      rFlipped.perspectiveAxisScores.light.claritate,
    );
  });
});

describe('shareCodec', () => {
  it('face round-trip complet pentru modul complet și rapid', () => {
    const fullEncoded = encodeSharePayload(DEMO_ANSWERS, 'complet');
    const fullDecoded = decodeSharePayload(`#${fullEncoded}`);
    expect(fullDecoded).not.toBeNull();
    expect(fullDecoded?.mode).toBe('complet');
    expect(fullDecoded?.answers).toEqual(DEMO_ANSWERS);

    const rapidAnswers: Record<string, number> = {};
    for (const q of getQuestionsForMode('rapid')) {
      rapidAnswers[q.id] = DEMO_ANSWERS[q.id];
    }
    const rapidEncoded = encodeSharePayload(rapidAnswers, 'rapid');
    const rapidDecoded = decodeSharePayload(`#${rapidEncoded}`);
    expect(rapidDecoded).not.toBeNull();
    expect(rapidDecoded?.mode).toBe('rapid');
    expect(Object.keys(rapidDecoded?.answers ?? {}).length).toBe(18);
  });

  it('respinge hash-uri invalide sau incomplete', () => {
    expect(decodeSharePayload('')).toBeNull();
    expect(decodeSharePayload('#profil=v1.x.123')).toBeNull();
    expect(decodeSharePayload('#profil=v1.c.' + '0'.repeat(36))).toBeNull();
    expect(decodeSharePayload('#profil=v1.c.' + '9'.repeat(36))).toBeNull();
  });
});
