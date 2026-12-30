import { describe, expect, it } from 'vitest';
import { ARCHETYPES } from '../data/archetypes';
import { DEMO_ANSWERS } from '../data/demo';
import { QUESTIONS, getQuestionsForMode } from '../data/questions';
import { TRAIT_ORDER } from '../data/traits';
import { computeReport, normalizeAnswer, pickVisible } from '../engine/scoring';
import { decodeSharePayload, encodeSharePayload } from '../engine/shareCodec';
import type { Question, TraitId } from '../types/personality';

const answerAll = (fn: (q: Question) => number) =>
  Object.fromEntries(QUESTIONS.map((q) => [q.id, fn(q)]));

const clampLikert = (v: number) => Math.max(1, Math.min(5, Math.round(v)));

/** Un om cu pozițiile date, plus o eventuală tendință de a zice „da” la orice. */
const answersFor = (profile: Partial<Record<TraitId, number>>, agree = 0) =>
  answerAll((q) =>
    clampLikert(
      3 + agree + (q.pole === 'high' ? 2 : -2) * (profile[q.trait] ?? 0),
    ),
  );

describe('normalizeAnswer', () => {
  it('mapează scala 1..5 la 0..1', () => {
    expect([1, 3, 5].map(normalizeAnswer)).toEqual([0, 0.5, 1]);
  });
});

describe('sliderele', () => {
  const traitOf = (value: number) =>
    computeReport(answersFor({ oameni: value }), 'complet').traits.find((t) => t.id === 'oameni')!;

  it('merg de la 0% la 100%, cu 50% la mijloc', () => {
    expect([-1, 0, 1].map((v) => traitOf(v).percentHigh)).toEqual([0, 50, 100]);
  });

  it('spun în cuvinte cât de departe ești de mijloc', () => {
    expect(traitOf(0).verdict).toBe('La mijloc');
    expect(traitOf(0.25).verdict).toBe('Mai degrabă aproape');
    expect(traitOf(0.5).verdict).toBe('Clar aproape');
    expect(traitOf(-1).verdict).toBe('Clar cu distanță');
  });

  it('nu se mișcă dacă zici „da” la orice', () => {
    expect(computeReport(answerAll(() => 5), 'complet').traits.every((t) => t.percentHigh === 50)).toBe(true);
  });
});

describe('alegerea profilului', () => {
  it('are câte un profil pentru fiecare capăt al fiecărei trăsături', () => {
    for (const trait of TRAIT_ORDER) {
      for (const pole of ['low', 'high'] as const) {
        const expected = ARCHETYPES.find((a) => a.trait === trait && a.pole === pole);
        const answers = answersFor({ [trait]: pole === 'high' ? 1 : -1 });
        for (const mode of ['rapid', 'complet'] as const) {
          const report = computeReport(answers, mode);
          expect(report.archetype).toBe(expected);
          expect(report.secondaryArchetype).toBeNull();
        }
      }
    }
  });

  it('pomenește și a doua trăsătură, dacă se vede clar', () => {
    const report = computeReport(answersFor({ ritm: -1, sinceritate: 0.5 }), 'complet');
    expect(report.archetype.id).toBe('motanul-de-pe-calorifer');
    expect(report.secondaryArchetype?.id).toBe('sincerul-de-serviciu');
  });

  it('nu inventează un profil când răspunsurile nu trag în nicio direcție', () => {
    for (const value of [1, 2, 3, 4, 5]) {
      const report = computeReport(answerAll(() => value), 'complet');
      expect(report.archetype.id).toBe('cameleonul');
      expect(report.notes).toHaveLength(1);
    }
  });

  it('nu se lasă influențată de cine zice „da” la orice', () => {
    const profile = { gandire: 0.5, oameni: -0.5, independenta: 0.5, schimbare: 0, ritm: 0, sinceritate: 0.5 };
    const calm = computeReport(answersFor(profile), 'complet');
    const agreeable = computeReport(answersFor(profile, 1), 'complet');
    expect(agreeable.archetype.id).toBe(calm.archetype.id);
    for (const t of calm.traits) {
      const other = agreeable.traits.find((x) => x.id === t.id);
      expect(other?.position).toBe(t.position);
    }
  });
});

describe('ce apare în rezultat', () => {
  it('fiecare listă are câte o intrare pe trăsătură, ordonată descrescător', () => {
    const report = computeReport(DEMO_ANSWERS, 'complet');
    for (const list of [report.strengths, report.pitfalls]) {
      expect(new Set(list.map((i) => i.trait)).size).toBe(TRAIT_ORDER.length);
      const scores = list.map((i) => i.score);
      expect(scores).toEqual([...scores].sort((a, b) => b - a));
    }
  });

  it('alege capătul în care te-ai regăsit, nu pe cel pe care l-ai negat', () => {
    const yes = 'independenta-high-pitfall';
    const no = 'independenta-low-pitfall';
    const report = computeReport(
      answerAll((q) => (q.id.startsWith(yes) ? 5 : q.id.startsWith(no) ? 1 : 3)),
      'complet',
    );
    expect(report.pitfalls[0].id).toBe('independenta-high');
    expect(report.pitfalls[0].evidence.map((e) => e.answer)).toEqual(['Exact eu', 'Exact eu']);
  });

  it('nu afirmă pe larg lucruri pe care le-ai respins, dincolo de primele două', () => {
    const report = computeReport(
      answerAll((q) => (q.side === 'pitfall' ? 1 : 4)),
      'complet',
    );
    const visible = pickVisible(report.pitfalls);
    expect(visible).toHaveLength(2);
    expect(visible.every((p) => p.level === 'Rareori')).toBe(true);
  });

  it('semnalează răspunsurile „ca la interviu”', () => {
    const report = computeReport(
      answerAll((q) => (q.side === 'strength' ? (q.pole === 'high' ? 5 : 4) : 1)),
      'complet',
    );
    expect(report.notes[0]).toContain('interviu');
  });

  it('nu pune note când răspunsurile sunt variate', () => {
    expect(computeReport(DEMO_ANSWERS, 'complet').notes).toEqual([]);
  });

  it('ține toate scorurile între 0 și 100', () => {
    for (const value of [1, 3, 5]) {
      const r = computeReport(answerAll((q) => (q.pole === 'high' ? value : 6 - value)), 'complet');
      const all = [...r.strengths, ...r.pitfalls].map((x) => x.score);
      expect(Math.min(...all)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...all)).toBeLessThanOrEqual(100);
    }
  });

  it('profilul demonstrativ e Arhitectul sceptic în ambele variante', () => {
    expect(computeReport(DEMO_ANSWERS, 'rapid').archetype.id).toBe('arhitectul-sceptic');
    expect(computeReport(DEMO_ANSWERS, 'complet').archetype.id).toBe('arhitectul-sceptic');
  });
});

describe('linkul de distribuire', () => {
  it('se decodează înapoi la aceleași răspunsuri', () => {
    for (const mode of ['rapid', 'complet'] as const) {
      const decoded = decodeSharePayload(`#${encodeSharePayload(DEMO_ANSWERS, mode)}`);
      expect(decoded?.mode).toBe(mode);
      const expected = Object.fromEntries(
        getQuestionsForMode(mode).map((q) => [q.id, DEMO_ANSWERS[q.id]]),
      );
      expect(decoded?.answers).toEqual(expected);
    }
  });

  it('respinge linkurile greșite, incomplete sau din versiunea veche', () => {
    for (const bad of [
      '',
      '#profil=v2.x.123',
      `#profil=v2.c.${'0'.repeat(48)}`,
      `#profil=v2.c.${'9'.repeat(48)}`,
      `#profil=v2.c.${'3'.repeat(24)}`,
      `#profil=v1.c.${'3'.repeat(36)}`,
    ]) {
      expect(decodeSharePayload(bad)).toBeNull();
    }
  });
});
