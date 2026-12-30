import { describe, expect, it } from 'vitest';
import { ARCHETYPES } from '../data/archetypes';
import { DEMO_ANSWERS } from '../data/demo';
import { DOMAIN_ORDER } from '../data/domains';
import { GROUP_NORMS, NORMS } from '../data/norms';
import {
  DOMAIN_FACETS,
  QUESTIONS,
  getQuestionsForMode,
} from '../data/questions';
import {
  answerConsistency,
  computeReport,
  normalCdf,
  pickVisible,
} from '../engine/scoring';
import { decodeSharePayload, encodeSharePayload } from '../engine/shareCodec';
import type { ComparisonGroup, DomainId, Question } from '../types/personality';

const MODES = ['rapid', 'complet'] as const;

const answerAll = (fn: (q: Question) => number) =>
  Object.fromEntries(QUESTIONS.map((q) => [q.id, fn(q)]));

const clampLikert = (v: number) => Math.max(1, Math.min(5, v));

/**
 * Un om aflat la `z` abateri de medie pe trăsăturile date și exact la medie pe
 * restul, plus o eventuală tendință de a zice „da” la orice.
 */
const personAt = (profile: Partial<Record<DomainId, number>>, agree = 0) =>
  answerAll((q) => {
    const norm = NORMS.complet[q.facet];
    const keyed = norm.mean + norm.sd * (profile[q.domain] ?? 0);
    return clampLikert((q.reversed ? 6 - keyed : keyed) + agree);
  });

const domainOf = (answers: Record<string, number>, id: DomainId) =>
  computeReport(answers, 'complet').domains.find((d) => d.id === id)!;

describe('normalCdf', () => {
  it('dă valorile din tabele', () => {
    const table: [number, number][] = [
      [0, 0.5],
      [1, 0.8413],
      [-1.96, 0.025],
      [2.5, 0.9938],
    ];
    for (const [x, p] of table) expect(normalCdf(x)).toBeCloseTo(p, 4);
  });
});

describe('sliderele', () => {
  it('omul de mijloc iese la mijloc peste tot', () => {
    const report = computeReport(personAt({}), 'complet');
    for (const scale of report.domains.flatMap((d) => [d, ...d.facets])) {
      expect(scale.percentile).toBe(50);
      expect(scale.verdict).toBe('Undeva la mijloc');
      expect(scale.comparison).toBe('cam ca toată lumea');
    }
    expect(report.archetype.id).toBe('cameleonul');
  });

  it('urcă odată cu răspunsurile și spun în cuvinte cât de departe ești', () => {
    const verdicts = [-1.5, -0.6, 0, 0.6, 1.5].map(
      (z) => domainOf(personAt({ constiinciozitate: z }), 'constiinciozitate').verdict,
    );
    expect(verdicts).toEqual([
      'Clar din mers',
      'Mai degrabă din mers',
      'Undeva la mijloc',
      'Mai degrabă cu plan',
      'Clar cu plan',
    ]);
  });

  it('nu se mișcă dacă cineva înclină să zică „da” la orice', () => {
    const profile = { agreabilitate: -0.5, neliniste: 0.5 };
    const plain = computeReport(personAt(profile), 'complet');
    const agreeing = computeReport(personAt(profile, 0.4), 'complet');
    plain.domains.forEach((d, i) =>
      expect(agreeing.domains[i].level).toBeCloseTo(d.level, 1),
    );
  });

  it('arată un interval mai larg la varianta rapidă și la detalii', () => {
    const width = ([a, b]: [number, number]) => b - a;
    const [rapid, full] = MODES.map((m) => computeReport(personAt({}), m).domains[0]);
    expect(width(rapid.range)).toBeGreaterThan(width(full.range));
    expect(width(full.facets[0].range)).toBeGreaterThan(width(full.range));
  });

  it('spun că detaliile trag în părți opuse, când media ascunde asta', () => {
    const answers = answerAll((q) => {
      const up = q.facet === 'sociabilitate' ? 1 : q.facet === 'initiativa' ? 5 : 3;
      return q.reversed ? 6 - up : up;
    });
    const domain = domainOf(answers, 'extraversie');
    expect(domain.lean).toBe('middle');
    expect(domain.text).toContain('Unde ți-e bine? Clar în cerc mic.');
    expect(domain.text).toContain('Unde stai într-un grup? Clar la volan.');
  });

  it('procentele rămân între 1 și 99', () => {
    for (const up of [1, 5]) {
      const report = computeReport(answerAll((q) => (q.reversed ? 6 - up : up)), 'complet');
      for (const s of report.domains.flatMap((d) => [d, ...d.facets])) {
        expect(Math.min(s.percentile, ...s.range)).toBeGreaterThanOrEqual(1);
        expect(Math.max(s.percentile, ...s.range)).toBeLessThanOrEqual(99);
      }
    }
  });
});

describe('comparația cu femei sau cu bărbați', () => {
  const answers = personAt({ neliniste: 0.9, agreabilitate: 0.7, constiinciozitate: -0.8 });
  const [all, women, men] = (['toti', 'femei', 'barbati'] as ComparisonGroup[]).map((g) =>
    computeReport(answers, 'complet', g),
  );

  it('mută sliderele în direcția diferenței dintre medii', () => {
    for (const mode of MODES) {
      expect(GROUP_NORMS.femei[mode].neliniste.mean).toBeGreaterThan(NORMS[mode].neliniste.mean);
      expect(GROUP_NORMS.barbati[mode].neliniste.mean).toBeLessThan(NORMS[mode].neliniste.mean);
    }
    const nervous = [women, all, men].map(
      (r) => r.domains.find((d) => d.id === 'neliniste')!.percentile,
    );
    expect(nervous).toEqual([...nervous].sort((a, b) => a - b));
    expect(new Set(nervous).size).toBe(3);
    expect(women.domains[3].comparison).toMatch(/de femei$/);
    expect(men.domains[3].comparison).toMatch(/de bărbați$/);
  });

  it('nu schimbă numele, textele sau ordinea lor', () => {
    const texts = (r: typeof all) => ({
      archetype: r.archetype,
      secondary: r.secondaryArchetype,
      strengths: r.strengths,
      pitfalls: r.pitfalls,
      notes: r.notes,
      domains: r.domains.map((d) => [d.text, d.aside, d.prominence]),
    });
    expect(texts(women)).toEqual(texts(all));
    expect(texts(men)).toEqual(texts(all));
  });

  it('spune unde lumea judecă diferit, doar la capătul potrivit', () => {
    const aside = (z: number) => domainOf(personAt({ constiinciozitate: z }), 'constiinciozitate').aside;
    expect(aside(-1.5)).toContain('femeie');
    expect(aside(1.5)).toBeNull();
    expect(aside(0)).toBeNull();
  });
});

describe('numele', () => {
  it('are câte un personaj pentru fiecare capăt al fiecărei trăsături', () => {
    for (const domain of DOMAIN_ORDER) {
      for (const pole of ['low', 'high'] as const) {
        const expected = ARCHETYPES.find((a) => a.domain === domain && a.pole === pole);
        const answers = personAt({ [domain]: pole === 'high' ? 1.5 : -1.5 });
        const report = computeReport(answers, 'complet');
        expect(report.archetype).toBe(expected);
        expect(report.secondaryArchetype).toBeNull();
      }
    }
  });

  it('pomenește și a doua trăsătură, dacă se vede', () => {
    const report = computeReport(personAt({ extraversie: -1.5, deschidere: 1 }), 'complet');
    expect(report.archetype.id).toBe('observatorul-din-colt');
    expect(report.secondaryArchetype?.id).toBe('exploratorul-fara-astampar');
  });

  it('exemplul e Omul cu lista în ambele variante', () => {
    for (const mode of MODES) {
      expect(computeReport(DEMO_ANSWERS, mode).archetype.id).toBe('omul-cu-lista');
    }
  });
});

describe('calitățile și cusururile', () => {
  const report = computeReport(DEMO_ANSWERS, 'complet');

  it('au câte o intrare pentru fiecare detaliu, cele abia vizibile la urmă', () => {
    for (const list of [report.strengths, report.pitfalls]) {
      expect(new Set(list.map((i) => i.facet)).size).toBe(15);
      const order = list.map((i) => (i.faint ? 0 : 100) + i.score);
      expect(order).toEqual([...order].sort((a, b) => b - a));
    }
  });

  it('se sprijină pe răspunsuri care chiar spun asta', () => {
    for (const insight of [...pickVisible(report.strengths), ...pickVisible(report.pitfalls)]) {
      expect(insight.faint).toBe(false);
      expect(insight.evidence[0].support).toBeGreaterThan(0);
    }
  });

  it('nu te acuză de ceva doar pentru că alții au răspuns mai hotărât', () => {
    // „Mai degrabă da” la empatie e sub medie, dar tot „da” rămâne.
    const answers = answerAll((q) => (q.facet === 'empatie' ? (q.reversed ? 2 : 4) : 3));
    const empathy = computeReport(
      { ...personAt({}), ...Object.fromEntries(Object.entries(answers).filter(([id]) => id.startsWith('empatie'))) },
      'complet',
    ).pitfalls.find((i) => i.facet === 'empatie')!;
    expect(empathy.faint).toBe(true);
  });

  it('rămân măcar două de citit, chiar și pentru omul de mijloc', () => {
    const middle = computeReport(personAt({}), 'complet');
    expect(pickVisible(middle.strengths)).toHaveLength(2);
    expect(pickVisible(middle.pitfalls).every((i) => i.faint)).toBe(true);
  });
});

describe('avertismentele', () => {
  const noteFor = (answers: Record<string, number>) =>
    computeReport(answers, 'complet').notes[0] ?? '';

  it('apar la același răspuns peste tot', () => {
    for (const v of [1, 2, 3, 4, 5]) {
      expect(noteFor(answerAll(() => v))).toContain('același răspuns');
    }
  });

  it('apar la prea multe „Așa și așa”', () => {
    let i = 0;
    expect(noteFor(answerAll(() => (i++ % 5 < 3 ? 3 : 4)))).toContain('Așa și așa');
  });

  it('apar când răspunsurile se bat cap în cap', () => {
    const facets = Object.values(DOMAIN_FACETS).flat();
    const answers = answerAll((q) => (facets.indexOf(q.facet) % 2 ? 5 : 1));
    expect(answerConsistency(QUESTIONS, answers)).toBeCloseTo(-1, 5);
    expect(noteFor(answers)).toContain('cap în cap');
  });

  it('apar când cineva iese bine la toate', () => {
    const best = answerAll((q) => ((q.domain === 'neliniste') !== q.reversed ? 1 : 5));
    expect(noteFor(best)).toContain('interviu');
  });

  it('lipsesc când răspunsurile sunt în regulă', () => {
    for (const mode of MODES) {
      expect(computeReport(DEMO_ANSWERS, mode).notes).toEqual([]);
    }
  });
});

describe('linkul de distribuire', () => {
  it('se decodează înapoi la aceleași răspunsuri', () => {
    const groups: ComparisonGroup[] = ['toti', 'femei', 'barbati'];
    for (const [mode, group] of MODES.flatMap((m) => groups.map((g) => [m, g] as const))) {
      const decoded = decodeSharePayload(`#${encodeSharePayload(DEMO_ANSWERS, mode, group)}`);
      expect(decoded?.mode).toBe(mode);
      expect(decoded?.group).toBe(group);
      const expected = Object.fromEntries(
        getQuestionsForMode(mode).map((q) => [q.id, DEMO_ANSWERS[q.id]]),
      );
      expect(decoded?.answers).toEqual(expected);
    }
  });

  it('respinge linkurile greșite, incomplete sau din versiunea veche', () => {
    for (const bad of [
      '',
      '#profil=v3.xt.123',
      `#profil=v3.cx.${'3'.repeat(60)}`,
      `#profil=v3.ct.${'0'.repeat(60)}`,
      `#profil=v3.ct.${'9'.repeat(60)}`,
      `#profil=v3.ct.${'3'.repeat(30)}`,
      `#profil=v2.c.${'3'.repeat(48)}`,
    ]) {
      expect(decodeSharePayload(bad)).toBeNull();
    }
  });
});
