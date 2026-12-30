import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ARCHETYPES } from '../data/archetypes';
import { AXIS_ORDER, AXES_META } from '../data/axes';
import { QUESTIONS, getQuestionsForMode } from '../data/questions';

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const st = statSync(fullPath);
    if (st.isDirectory()) {
      results.push(...collectSourceFiles(fullPath));
    } else if (/\.(ts|tsx|css|html)$/.test(entry)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe('Calitate și structură conținut în limba română', () => {
  it('conține exact 36 de întrebări echilibrate pe cele 6 axe și 3 perspective', () => {
    expect(QUESTIONS).toHaveLength(36);
    expect(getQuestionsForMode('rapid')).toHaveLength(18);

    for (const axis of AXIS_ORDER) {
      const axisItems = QUESTIONS.filter((q) => q.axis === axis);
      expect(axisItems, `Axa ${axis} trebuie să aibă 6 întrebări`).toHaveLength(6);

      for (const p of ['light', 'shadow', 'moderate'] as const) {
        const pItems = axisItems.filter((q) => q.perspective === p);
        expect(pItems, `Axa ${axis}, perspectiva ${p}`).toHaveLength(2);
        const rapidItems = pItems.filter((q) => q.rapid);
        expect(rapidItems, `Axa ${axis}, ${p} rapid`).toHaveLength(1);
      }
    }

    // Cel puțin 4 itemi inversați pentru echilibru psihometric
    expect(QUESTIONS.filter((q) => q.reverse).length).toBeGreaterThanOrEqual(4);
    // Metadate complete pentru axe
    expect(Object.keys(AXES_META)).toHaveLength(6);
  });

  it('conține exact 8 arhetipuri complete cu toate perspectivele și exercițiile', () => {
    expect(ARCHETYPES).toHaveLength(8);
    const ids = new Set(ARCHETYPES.map((a) => a.id));
    expect(ids.size).toBe(8);

    for (const arch of ARCHETYPES) {
      expect(arch.name.length).toBeGreaterThan(3);
      expect(arch.tagline.length).toBeGreaterThan(10);
      expect(arch.light.chips).toHaveLength(4);
      expect(arch.shadow.chips).toHaveLength(4);
      expect(arch.moderate.chips).toHaveLength(4);
      expect(arch.light.metrics).toHaveLength(3);
      expect(arch.shadow.metrics).toHaveLength(3);
      expect(arch.moderate.metrics).toHaveLength(3);
      expect(arch.integrationSteps).toHaveLength(5);
      expect(arch.reflectionPrompts).toHaveLength(3);
    }
  });

  it('nu conține diacritice greșite cu cedilă (ş, ţ, Ş, Ţ) sau forme neconforme DOOM3 în src/', () => {
    const srcDir = join(process.cwd(), 'src');
    const files = collectSourceFiles(srcDir).filter(
      (f) => !f.endsWith('romanianContent.test.ts'),
    );
    const badChars = /[\u015F\u0163\u015E\u0162]/g; // ş, ţ, Ş, Ţ
    const badForms =
      /\b(auto-sabotaj|auto-cunoaștere|auto-critică|auto-critica|auto-suficiență|auto-neglijare|auto-presiune|auto-exigență|hiper-critic|improvisație)\b/gi;
    const violations: string[] = [];

    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      const charMatches = content.match(badChars);
      if (charMatches) {
        violations.push(`${file} [cedile]: ${charMatches.join(', ')}`);
      }
      const formMatches = content.match(badForms);
      if (formMatches) {
        violations.push(`${file} [DOOM3/typo]: ${formMatches.join(', ')}`);
      }
    }

    expect(violations, `Probleme lingvistice găsite:\n${violations.join('\n')}`).toEqual([]);
  });
});
