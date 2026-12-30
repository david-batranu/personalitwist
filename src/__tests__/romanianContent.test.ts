import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ARCHETYPES } from '../data/archetypes';
import { DOMAINS } from '../data/domains';
import { FACETS } from '../data/facets';
import { METHODS } from '../data/methods';
import { PITFALLS } from '../data/pitfalls';
import {
  DOMAIN_FACETS,
  QUESTIONS,
  getQuestionsForMode,
} from '../data/questions';
import { STRENGTHS } from '../data/strengths';

function collectSourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) return collectSourceFiles(fullPath);
    return /\.(ts|tsx|css|html)$/.test(entry) ? [fullPath] : [];
  });
}

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

const FACET_IDS = Object.values(DOMAIN_FACETS).flat();

const RESULT_TEXTS = collectStrings([
  ARCHETYPES,
  DOMAINS,
  FACETS,
  METHODS,
  PITFALLS,
  STRENGTHS,
]);

describe('întrebările', () => {
  it('sunt 60, dintre care 30 rapide, cu tot atâtea directe câte inverse', () => {
    expect(QUESTIONS).toHaveLength(60);
    expect(getQuestionsForMode('rapid')).toHaveLength(30);
    for (const key of ['id', 'text', 'ipip'] as const) {
      expect(new Set(QUESTIONS.map((q) => q[key])).size).toBe(60);
    }
    for (const facet of FACET_IDS) {
      for (const reversed of [false, true]) {
        const cell = QUESTIONS.filter((q) => q.facet === facet && q.reversed === reversed);
        expect(cell).toHaveLength(2);
        expect(cell.filter((q) => q.rapid)).toHaveLength(1);
      }
    }
  });

  it('sunt scurte: o frază, cel mult 80 de caractere', () => {
    const tooLong = QUESTIONS.filter((q) => q.text.length > 80 || /[;:]/.test(q.text));
    expect(tooLong.map((q) => q.text)).toEqual([]);
  });

  it('nu vin două la rând despre aceeași trăsătură', () => {
    const repeated = QUESTIONS.filter((q, i) => i > 0 && QUESTIONS[i - 1].domain === q.domain);
    expect(repeated).toEqual([]);
  });
});

describe('textele', () => {
  it('titlurile încap pe etichete', () => {
    const titles = [STRENGTHS, PITFALLS].flatMap((set) =>
      FACET_IDS.flatMap((f) => [set[f].low.title, set[f].high.title]),
    );
    expect(new Set(titles).size).toBe(60);
    expect(titles.filter((t) => t.length > 28)).toEqual([]);
  });

  it('exercițiile au forma „dacă…, …” și o metodă cu sursă', () => {
    const steps = FACET_IDS.flatMap((f) => [PITFALLS[f].low.step, PITFALLS[f].high.step]);
    expect(steps.filter((s) => !/^Dacă [^.]+, /.test(s.plan)).map((s) => s.plan)).toEqual([]);
    expect(new Set(steps.map((s) => s.method))).toEqual(new Set(Object.keys(METHODS)));
    for (const { source, url } of Object.values(METHODS)) {
      expect(source).toMatch(/, (19|20)\d\d$/);
      expect(url).toMatch(/^https:\/\//);
    }
  });

  it('nu presupun genul cititorului', () => {
    const gendered =
      /\b(ești|fii|te simți|rămâi|pari|devii|singur ai) (un |o )?(mai |foarte |prea )?(singur|obosit|atent|sigur|sincer|direct|calm|bun|prins|luat|pregătit|corect|liniștit|vinovat|nervos|ocupat)\b|\bde unul singur ești\b|\bte lași (dus|călcat|luat)\b/i;
    const offenders = [...RESULT_TEXTS, ...QUESTIONS.map((q) => q.text)].filter((t) =>
      gendered.test(t),
    );
    expect(offenders).toEqual([]);
  });

  it('citatele nu au ghilimele „” înăuntru, fiindcă sunt afișate între ghilimele', () => {
    expect(ARCHETYPES.filter((a) => /[„”]/.test(a.quote))).toEqual([]);
  });

  it('nu conțin diacritice cu sedilă (ş, ţ) nicăieri în src/', () => {
    const violations = collectSourceFiles(join(process.cwd(), 'src'))
      .filter((f) => !f.endsWith('romanianContent.test.ts'))
      .filter((f) => /[\u015F\u0163\u015E\u0162]/.test(readFileSync(f, 'utf8')));
    expect(violations).toEqual([]);
  });
});
