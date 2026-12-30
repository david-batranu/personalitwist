import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ARCHETYPES } from '../data/archetypes';
import { PITFALLS } from '../data/pitfalls';
import { QUESTIONS, getQuestionsForMode } from '../data/questions';
import { STRENGTHS } from '../data/strengths';
import { TRAIT_ORDER, TRAITS } from '../data/traits';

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

const RESULT_TEXTS = collectStrings([ARCHETYPES, STRENGTHS, PITFALLS, TRAITS]);

describe('întrebările', () => {
  it('sunt 48, dintre care 24 rapide, împărțite egal', () => {
    expect(QUESTIONS).toHaveLength(48);
    expect(getQuestionsForMode('rapid')).toHaveLength(24);
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(48);
    expect(new Set(QUESTIONS.map((q) => q.text)).size).toBe(48);

    for (const trait of TRAIT_ORDER) {
      for (const pole of ['low', 'high'] as const) {
        for (const side of ['strength', 'pitfall'] as const) {
          const cell = QUESTIONS.filter(
            (q) => q.trait === trait && q.pole === pole && q.side === side,
          );
          expect(cell).toHaveLength(2);
          expect(cell.filter((q) => q.rapid)).toHaveLength(1);
        }
      }
    }
  });

  it('sunt scurte: o frază, cel mult 80 de caractere', () => {
    const tooLong = QUESTIONS.filter((q) => q.text.length > 80 || /[;:]/.test(q.text));
    expect(tooLong.map((q) => q.text)).toEqual([]);
  });

  it('nu vin două la rând despre aceeași trăsătură', () => {
    const repeated = QUESTIONS.filter((q, i) => i > 0 && QUESTIONS[i - 1].trait === q.trait);
    expect(repeated).toEqual([]);
  });
});

describe('textele', () => {
  it('titlurile încap pe etichete', () => {
    const titles = [STRENGTHS, PITFALLS].flatMap((set) =>
      TRAIT_ORDER.flatMap((t) => [set[t].low.title, set[t].high.title]),
    );
    expect(new Set(titles).size).toBe(24);
    expect(titles.filter((t) => t.length > 28)).toEqual([]);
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
