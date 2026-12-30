/**
 * Generează src/data/norms.ts din răspunsuri reale la întrebările IPIP.
 *
 *   node scripts/build-norms.mjs <IPIP300.dat> <cheie.tsv>
 *
 * Datele: J. A. Johnson, IPIP-NEO data repository, https://osf.io/tbmh5/
 * (IPIP300.dat). Cheia e lista celor 300 de întrebări, câte una pe rând:
 * număr <tab> +/- <tab> fațetă NEO, scoasă din IPIP-NEO-ItemKey.xls.
 */
import fs from 'node:fs';
import { DOMAIN_FACETS, QUESTIONS } from '../src/data/questions.ts';

const [dataPath, keyPath] = process.argv.slice(2);
const ITEMS = 300;

/** Stabilitatea la repetare după 8 săptămâni, medie BFI-2 (Soto și John, 2017). */
const RETEST = { domain: 0.8, facet: 0.73 };

/** Fațetele NEO din care vin întrebările; restul lor servește la verificare. */
const NEO = {
  sociabilitate: ['E1', 'E2'], initiativa: ['E3'], ritm: ['E4'],
  empatie: ['A3', 'A6'], blandete: ['A4'], incredere: ['A1'],
  ordine: ['C2'], disciplina: ['C5'], chibzuinta: ['C6'],
  griji: ['N1'], nervi: ['N2'], presiune: ['N6'],
  curiozitate: ['O5'], frumos: ['O2'], noutate: ['O4'],
};

const key = new Map(
  fs.readFileSync(keyPath, 'utf8').trim().split('\n').map((line) => {
    const [n, sign, facet] = line.split('\t');
    return [Number(n), { sign, facet }];
  }),
);
for (const q of QUESTIONS) {
  const k = key.get(q.ipip);
  // „Am o vorbă bună pentru oricine” vine din A3, dar ține de cum vorbești.
  if (!NEO[q.facet].includes(k.facet) && q.ipip !== 134)
    throw new Error(`${q.id}: ${k.facet}`);
  if ((k.sign === '-') !== q.reversed)
    throw new Error(`${q.id}: sens greșit`);
}

// --- Citim adulții care au răspuns la toate cele 300 de întrebări.
const buf = fs.readFileSync(dataPath);
const rows = [];
const cells = [];
for (let p = 0; p < buf.length; ) {
  let end = buf.indexOf(10, p);
  if (end < 0) end = buf.length;
  if (end - p >= 33 + ITEMS - 1) {
    const age = Number(buf.toString('latin1', p + 7, p + 9));
    const sex = buf[p + 6] - 48;
    const row = buf.subarray(p + 33, p + 33 + ITEMS);
    if (age >= 18 && (sex === 1 || sex === 2) && row.every((c) => c >= 49 && c <= 53)) {
      rows.push(row);
      cells.push((sex - 1) * 3 + (age < 30 ? 0 : age < 45 ? 1 : 2));
    }
  }
  p = end + 1;
}
const N = rows.length;
// Fiecare combinație sex × vârstă (18–29, 30–44, 45+) contează la fel.
const cellCount = cells.reduce((c, x) => ((c[x] = (c[x] ?? 0) + 1), c), {});
const everyone = Float64Array.from(cells, (c) => 1 / (6 * cellCount[c]));
let weight = everyone;
/** Comparația opțională doar cu femei sau doar cu bărbați, tot egal pe vârste. */
const GROUPS = {
  femei: Float64Array.from(cells, (c) => (c >= 3 ? 1 / (3 * cellCount[c]) : 0)),
  barbati: Float64Array.from(cells, (c) => (c < 3 ? 1 / (3 * cellCount[c]) : 0)),
};

// Fișierul are deja răspunsurile inverse întoarse spre capătul de sus.
const score = (ns) => Float64Array.from(rows, (r) => ns.reduce((s, n) => s + r[n - 1] - 48, 0) / ns.length);
const mean = (a) => a.reduce((s, x, i) => s + x * weight[i], 0);
const cov = (a, b) => {
  const [ma, mb] = [mean(a), mean(b)];
  return a.reduce((s, x, i) => s + (x - ma) * (b[i] - mb) * weight[i], 0);
};
const sd = (a) => Math.sqrt(cov(a, a));
const corr = (a, b) => cov(a, b) / (sd(a) * sd(b));
const alpha = (ns) => {
  const itemVar = ns.reduce((s, n) => { const c = score([n]); return s + cov(c, c); }, 0);
  const total = score(ns);
  const k = ns.length;
  return (k / (k - 1)) * (1 - itemVar / (cov(total, total) * k * k));
};
const round = (x, d = 3) => Number(x.toFixed(d));

const norms = {};
const report = [];
for (const mode of ['rapid', 'complet']) {
  const pool = QUESTIONS.filter((q) => mode === 'complet' || q.rapid);
  const asked = new Set(QUESTIONS.map((q) => q.ipip));
  const ids = (fn) => pool.filter(fn).map((q) => q.ipip);
  norms[mode] = {};
  for (const [domain, facets] of Object.entries(DOMAIN_FACETS)) {
    const own = ids((q) => q.domain === domain);
    const ownScore = score(own);
    const held = facets.flatMap((f) => [...key].filter(([n, k]) => NEO[f].includes(k.facet) && !asked.has(n)).map(([n]) => n));
    const validity = corr(ownScore, score(held)) ** 2 / alpha(held);
    norms[mode][domain] = { mean: round(mean(ownScore)), sd: round(sd(ownScore)), raw: validity };
    report.push([mode, domain, own.length, alpha(own).toFixed(2), corr(ownScore, score(held)).toFixed(2)]);
    for (const facet of facets) {
      const mine = ids((q) => q.facet === facet);
      const rest = ids((q) => q.domain === domain && q.facet !== facet);
      const target = [...key].filter(([n, k]) => NEO[facet].includes(k.facet) && !asked.has(n)).map(([n]) => n);
      const [m, r, t] = [score(mine), score(rest), score(target)];
      // Regresie: cât spune detaliul despre sine și cât adaugă restul trăsăturii.
      const [mt, rt, mr] = [corr(m, t), corr(r, t), corr(m, r)];
      const b1 = (mt - rt * mr) / (1 - mr * mr);
      const b2 = (rt - mt * mr) / (1 - mr * mr);
      norms[mode][facet] = {
        mean: round(mean(m)), sd: round(sd(m)), restMean: round(mean(r)), restSd: round(sd(r)),
        b1, b2, raw: (b1 * mt + b2 * rt) / alpha(target), r2: b1 * mt + b2 * rt,
      };
      report.push([mode, '  ' + facet, mine.length, alpha(mine).toFixed(2), Math.sqrt(b1 * mt + b2 * rt).toFixed(2)]);
    }
  }
}
// Siguranța (cât la sută din scorul adevărat prindem) nu poate depăși
// stabilitatea trăsăturii în timp. Varianta rapidă scade proporțional.
for (const id of Object.keys(norms.complet)) {
  const full = norms.complet[id];
  const cap = id in DOMAIN_FACETS ? RETEST.domain : RETEST.facet;
  const certainty = Math.min(full.raw, cap);
  for (const mode of ['complet', 'rapid']) {
    const n = norms[mode][id];
    const c = mode === 'complet' ? certainty : Math.min(certainty, certainty * (n.raw / full.raw));
    const scale = n.b1 === undefined ? 0 : Math.sqrt(c / n.r2);
    norms[mode][id] = n.b1 === undefined
      ? { mean: n.mean, sd: n.sd, weight: round(Math.sqrt(c)), certainty: round(c) }
      : { mean: n.mean, sd: n.sd, weight: round(n.b1 * scale), restMean: n.restMean, restSd: n.restSd, restWeight: round(n.b2 * scale), certainty: round(c) };
  }
}

const groupNorms = {};
for (const [group, groupWeight] of Object.entries(GROUPS)) {
  weight = groupWeight;
  groupNorms[group] = {};
  for (const mode of ['rapid', 'complet']) {
    const ids = (fn) => QUESTIONS.filter((q) => (mode === 'complet' || q.rapid) && fn(q)).map((q) => q.ipip);
    const stats = (ns) => { const s = score(ns); return [round(mean(s)), round(sd(s))]; };
    const out = (groupNorms[group][mode] = {});
    for (const [domain, facets] of Object.entries(DOMAIN_FACETS)) {
      const [m, d] = stats(ids((q) => q.domain === domain));
      out[domain] = { mean: m, sd: d };
      for (const facet of facets) {
        const [fm, fs_] = stats(ids((q) => q.facet === facet));
        const [rm, rs] = stats(ids((q) => q.domain === domain && q.facet !== facet));
        out[facet] = { mean: fm, sd: fs_, restMean: rm, restSd: rs };
      }
    }
  }
}
weight = everyone;

console.table(report.map(([mode, scale, items, a, valid]) => ({ mode, scale, items, alpha: a, 'cu întrebări nefolosite': valid })));

// --- Semne că răspunsurile nu sunt de încredere: praguri din oameni reali și din răspunsuri la întâmplare.
const quantile = (values, q) => { const s = Float64Array.from(values).sort(); return s[Math.floor(q * (s.length - 1))]; };
const GOOD = { extraversie: 1, agreabilitate: 1, constiinciozitate: 1, neliniste: -1, deschidere: 1 };
for (const mode of ['rapid', 'complet']) {
  const pool = QUESTIONS.filter((q) => mode === 'complet' || q.rapid);
  const facets = Object.values(DOMAIN_FACETS).flat();
  const idx = facets.map((f) => ({ up: pool.filter((q) => q.facet === f && !q.reversed), down: pool.filter((q) => q.facet === f && q.reversed) }));
  // Corelația, pe cele 15 detalii, dintre întrebările directe și cele inverse:
  // cine citește întrebările răspunde la fel în ambele sensuri.
  const consistency = (keyed) => {
    const a = idx.map(({ up }) => up.reduce((s, q) => s + keyed(q), 0) / up.length);
    const b = idx.map(({ down }) => down.reduce((s, q) => s + keyed(q), 0) / down.length);
    const m = (v) => v.reduce((s, x) => s + x, 0) / v.length;
    const [ma, mb] = [m(a), m(b)];
    const c = (u, v, mu, mv) => u.reduce((s, x, i) => s + (x - mu) * (v[i] - mv), 0);
    const d = Math.sqrt(c(a, a, ma, ma) * c(b, b, mb, mb));
    return d === 0 ? 0 : c(a, b, ma, mb) / d;
  };
  const real = rows.map((r) => consistency((q) => r[q.ipip - 1] - 48));
  const random = Array.from({ length: 20000 }, () => consistency(() => 1 + Math.floor(Math.random() * 5)));
  const mid = rows.map((r) => pool.filter((q) => r[q.ipip - 1] === 51).length / pool.length);
  const good = rows.map((r) => Object.entries(GOOD).reduce((s, [d, sign]) => {
    const own = pool.filter((q) => q.domain === d); const n = norms[mode][d];
    return s + (sign * (own.reduce((a, q) => a + r[q.ipip - 1] - 48, 0) / own.length - n.mean)) / n.sd;
  }, 0) / 5);
  console.log(mode, 'concordanță reali p1/p2/p5/p50', [0.01, 0.02, 0.05, 0.5].map((q) => quantile(real, q).toFixed(2)).join(' '),
    '| la întâmplare p50/p80/p90/p95', [0.5, 0.8, 0.9, 0.95].map((q) => quantile(random, q).toFixed(2)).join(' '),
    '| mijloc p50/p95/p99', [0.5, 0.95, 0.99].map((q) => quantile(mid, q).toFixed(2)).join(' '),
    '| dezirabil p95/p98/p99', [0.95, 0.98, 0.99].map((q) => quantile(good, q).toFixed(2)).join(' '));
}

const literal = (value) =>
  JSON.stringify(value, null, 2)
    .replace(/"([a-zA-Z]+)":/g, '$1:')
    .replace(/\{\n\s+(mean[^}]*?)\n\s+\}/g, (_, body) => `{ ${body.replace(/\n\s+/g, ' ')} }`);

fs.writeFileSync(new URL('../src/data/norms.ts', import.meta.url), `import type {
  ComparisonGroup,
  GroupNorm,
  ScaleId,
  ScaleNorm,
  TestMode,
} from '../types/personality';

/**
 * Generat de scripts/build-norms.mjs. Nu modifica de mână.
 *
 * Medii pe scala 1–5 din răspunsurile a ${N} de adulți (IPIP-NEO-300,
 * J. A. Johnson, https://osf.io/tbmh5/), cu pondere egală pe sexe și vârste.
 */
export const NORM_SAMPLE_SIZE = ${N};

export const NORMS: Record<TestMode, Record<ScaleId, ScaleNorm>> = ${literal(norms)};

/** Aceleași medii, doar pentru femei și doar pentru bărbați. */
export const GROUP_NORMS: Record<
  Exclude<ComparisonGroup, 'toti'>,
  Record<TestMode, Record<ScaleId, GroupNorm>>
> = ${literal(groupNorms)};
`);
console.log('scris src/data/norms.ts, N =', N);
