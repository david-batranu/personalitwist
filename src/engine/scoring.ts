import { ARCHETYPES } from '../data/archetypes';
import { DOMAIN_ORDER, DOMAINS } from '../data/domains';
import { FACETS } from '../data/facets';
import { GROUP_NORMS, NORMS } from '../data/norms';
import { PITFALLS } from '../data/pitfalls';
import {
  DOMAIN_FACETS,
  LIKERT_OPTIONS,
  getQuestionsForMode,
} from '../data/questions';
import { STRENGTHS } from '../data/strengths';
import type {
  ArchetypeDefinition,
  ComparisonGroup,
  DomainId,
  DomainResult,
  Evidence,
  FacetId,
  Insight,
  PitfallInsight,
  Pole,
  Question,
  ReportResult,
  ScaleId,
  ScaleMeta,
  ScaleResult,
  TestMode,
} from '../types/personality';

type Answers = Record<string, number>;

/** Între percentilele 35 și 65 spunem „la mijloc”. */
const MIDDLE_LEVEL = 0.385;
/** De la percentila 80 în sus (sau 20 în jos) spunem „clar”. */
const CLEAR_LEVEL = 0.84;
/** Sub atât la toate trăsăturile, nimic nu iese în evidență. */
const NO_PROFILE_LEVEL = 0.5;
/** 80% dintr-o distribuție normală stau la cel mult 1,28 abateri de centru. */
const BAND_80 = 1.2816;
/**
 * Capătul lăudat de obicei cântărește mai mult la calități, celălalt mai mult la
 * cusururi. E o alegere de ton, nu una statistică: schimbă ordinea textelor, nu
 * și pozițiile de pe slidere.
 */
const SECONDARY_WEIGHT = 0.75;

const DOMAIN_IDS = new Set<ScaleId>(DOMAIN_ORDER);

/** Funcția de repartiție normală (Abramowitz și Stegun 26.2.17, eroare < 1e-7). */
export function normalCdf(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const tail =
    Math.exp((-x * x) / 2) *
    0.3989422804014327 *
    t *
    (0.31938153 +
      t *
        (-0.356563782 +
          t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - tail : tail;
}

function toPercentile(level: number): number {
  return Math.max(1, Math.min(99, Math.round(normalCdf(level) * 100)));
}

/** Media răspunsurilor, cu întrebările inverse întoarse spre capătul de sus. */
function keyedMean(questions: Question[], answers: Answers): number | null {
  const values = questions
    .filter((q) => typeof answers[q.id] === 'number')
    .map((q) => (q.reversed ? 6 - answers[q.id] : answers[q.id]));
  if (values.length === 0) return null;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

/**
 * Poziția estimată față de ceilalți oameni, în abateri standard. Scorul brut e
 * comparat cu media, apoi tras spre mijloc cu atât mai mult cu cât se bazează pe
 * mai puține întrebări: un scor mare din două răspunsuri e, în parte, noroc.
 * La detalii ajută și restul întrebărilor din aceeași trăsătură.
 */
function estimateLevel(
  id: ScaleId,
  questions: Question[],
  answers: Answers,
  mode: TestMode,
  group: ComparisonGroup,
): number {
  const { weight, restWeight } = NORMS[mode][id];
  const norm = group === 'toti' ? NORMS[mode][id] : GROUP_NORMS[group][mode][id];
  const isDomain = DOMAIN_IDS.has(id);
  const own = keyedMean(
    questions.filter((q) => (isDomain ? q.domain : q.facet) === id),
    answers,
  );
  if (own === null) return 0;
  let level = (weight * (own - norm.mean)) / norm.sd;

  if (norm.restMean !== undefined && norm.restSd && restWeight) {
    const domain = questions.find((q) => q.facet === id)!.domain;
    const rest = keyedMean(
      questions.filter((q) => q.domain === domain && q.facet !== id),
      answers,
    );
    if (rest !== null) {
      level += (restWeight * (rest - norm.restMean)) / norm.restSd;
    }
  }
  return level;
}

function leanOf(level: number): ScaleResult['lean'] {
  if (Math.abs(level) < MIDDLE_LEVEL) return 'middle';
  return level > 0 ? 'high' : 'low';
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function describeScale(
  id: ScaleId,
  meta: ScaleMeta,
  level: number,
  mode: TestMode,
  group: ComparisonGroup,
): ScaleResult {
  const lean = leanOf(level);
  const percentile = toPercentile(level);
  const margin = BAND_80 * Math.sqrt(1 - NORMS[mode][id].certainty);
  return {
    id,
    label: meta.label,
    poles: meta.poles,
    level,
    percentile,
    range: [toPercentile(level - margin), toPercentile(level + margin)],
    lean,
    comparison: compareWithOthers(lean, percentile, group),
    verdict:
      lean === 'middle'
        ? 'Undeva la mijloc'
        : `${Math.abs(level) >= CLEAR_LEVEL ? 'Clar' : 'Mai degrabă'} ${lowerFirst(meta.poles[lean])}`,
  };
}

const GROUP_WORDS: Record<ComparisonGroup, { middle: string; many: string }> = {
  toti: { middle: 'cam ca toată lumea', many: 'oameni' },
  femei: { middle: 'cam ca majoritatea femeilor', many: 'femei' },
  barbati: { middle: 'cam ca majoritatea bărbaților', many: 'bărbați' },
};

/** „mai mult decât 84 din 100 de oameni”, spre capătul în care te afli. */
function compareWithOthers(
  lean: ScaleResult['lean'],
  percentile: number,
  group: ComparisonGroup,
): string {
  if (lean === 'middle') return GROUP_WORDS[group].middle;
  const beyond = lean === 'high' ? percentile : 100 - percentile;
  return `mai mult decât ${beyond} din 100 de ${GROUP_WORDS[group].many}`;
}

/**
 * Când detaliile trag în părți opuse, media iese la mijloc fără să descrie pe
 * nimeni. Atunci spunem ce trage și încotro. Etichetele sunt toate întrebări.
 */
function describeSplit(facets: ScaleResult[]): string | null {
  const sorted = [...facets].sort((a, b) => a.level - b.level);
  const ends = [sorted[0], sorted[sorted.length - 1]];
  if (ends[0].lean !== 'low' || ends[1].lean !== 'high') return null;
  const details = ends.map((f) => `${f.label}? ${f.verdict}.`).join(' ');
  return `În medie, la mijloc. Numai că detaliile trag în părți opuse. ${details}`;
}

function describeDomain(
  id: DomainId,
  levels: Record<ScaleId, number>,
  mode: TestMode,
  group: ComparisonGroup,
): DomainResult {
  const meta = DOMAINS[id];
  const base = describeScale(id, meta, levels[id], mode, group);
  const facets = DOMAIN_FACETS[id].map((f) =>
    describeScale(f, FACETS[f], levels[f], mode, group),
  );
  const split = base.lean === 'middle' ? describeSplit(facets) : null;
  const judged = facets.find(
    (f) => FACETS[f.id as FacetId].doubleStandard?.pole === f.lean,
  );
  return {
    ...base,
    id,
    science: meta.science,
    text: split ?? meta.everyday[base.lean],
    aside: judged ? FACETS[judged.id as FacetId].doubleStandard!.text : null,
    prominence: Math.abs(base.level),
    facets,
  };
}

/** Răspunsurile din spatele unui text: întâi cele care îl susțin, apoi cele care îl contrazic. */
function collectEvidence(
  facet: FacetId,
  pole: Pole,
  questions: Question[],
  answers: Answers,
): Evidence[] {
  return questions
    .filter((q) => q.facet === facet && typeof answers[q.id] === 'number')
    .map((q) => ({
      question: q.text,
      answer: LIKERT_OPTIONS[Math.round(answers[q.id]) - 1].label,
      support: (answers[q.id] - 3) * (q.reversed === (pole === 'low') ? 1 : -1),
    }))
    .sort((a, b) => b.support - a.support);
}

/** Detaliile, de la cel care te deosebește cel mai mult; cele abia vizibile, la urmă. */
function rankInsights<T extends Insight>(
  side: 'strength' | 'pitfall',
  facets: ScaleResult[],
  questions: Question[],
  answers: Answers,
  decorate: (base: Omit<Insight, 'title' | 'text'>) => T,
): T[] {
  return facets
    .map((facet) => {
      const id = facet.id as FacetId;
      const pole: Pole = facet.level >= 0 ? 'high' : 'low';
      const isTypical = (pole === FACETS[id].valued) === (side === 'strength');
      const evidence = collectEvidence(id, pole, questions, answers);
      const support = evidence.reduce((sum, e) => sum + e.support, 0);
      return decorate({
        id: `${id}-${pole}`,
        facet: id,
        pole,
        score: Math.abs(facet.level) * (isTypical ? 1 : SECONDARY_WEIGHT),
        // Comparația cu ceilalți nu ajunge: trebuie să o spună și răspunsurile.
        faint: facet.lean === 'middle' || support <= 0,
        evidence,
      });
    })
    .sort((a, b) => Number(a.faint) - Number(b.faint) || b.score - a.score);
}

/**
 * Ce merită arătat pe larg: cel mult cinci și numai ce te deosebește de omul de
 * mijloc. Primele două rămân mereu, ca să existe ceva de citit.
 */
export function pickVisible<T extends Insight>(ranked: T[]): T[] {
  return ranked.slice(0, 5).filter((item, i) => i < 2 || !item.faint);
}

function pickArchetypes(domains: DomainResult[]): {
  archetype: ArchetypeDefinition;
  secondary: ArchetypeDefinition | null;
} {
  const find = (d: DomainResult) =>
    ARCHETYPES.find(
      (a) => a.domain === d.id && a.pole === (d.level > 0 ? 'high' : 'low'),
    )!;
  const [first, second] = [...domains].sort(
    (a, b) => Math.abs(b.level) - Math.abs(a.level),
  );
  if (Math.abs(first.level) < NO_PROFILE_LEVEL) {
    return {
      archetype: ARCHETYPES.find((a) => a.domain === null)!,
      secondary: null,
    };
  }
  return {
    archetype: find(first),
    secondary:
      Math.abs(second.level) >= NO_PROFILE_LEVEL ? find(second) : null,
  };
}

/**
 * Cât de bine se potrivesc răspunsurile la întrebările directe cu cele la
 * întrebările inverse, pe cele 15 detalii (corelație, -1..1). Cine răspunde la
 * întâmplare ajunge în jur de 0; oamenii reali, în jur de 0,6.
 */
export function answerConsistency(
  questions: Question[],
  answers: Answers,
): number | null {
  const pairs = Object.values(DOMAIN_FACETS)
    .flat()
    .map((facet) => {
      const own = questions.filter((q) => q.facet === facet);
      return [
        keyedMean(own.filter((q) => !q.reversed), answers),
        keyedMean(own.filter((q) => q.reversed), answers),
      ];
    })
    .filter((p): p is [number, number] => p[0] !== null && p[1] !== null);
  if (pairs.length < 3) return null;
  const mean = (i: 0 | 1) =>
    pairs.reduce((s, p) => s + p[i], 0) / pairs.length;
  const [a, b] = [mean(0), mean(1)];
  const cov = pairs.reduce((s, p) => s + (p[0] - a) * (p[1] - b), 0);
  const varA = pairs.reduce((s, p) => s + (p[0] - a) ** 2, 0);
  const varB = pairs.reduce((s, p) => s + (p[1] - b) ** 2, 0);
  return varA && varB ? cov / Math.sqrt(varA * varB) : null;
}

/**
 * Spunem pe față când felul în care ai răspuns face rezultatul mai puțin sigur.
 * Pragurile sunt alese ca să apară la cel mult 2% dintre oamenii reali din
 * datele folosite (vezi scripts/build-norms.mjs).
 */
function buildNotes(
  questions: Question[],
  answers: Answers,
  domains: DomainResult[],
  mode: TestMode,
): string[] {
  const values = questions
    .map((q) => answers[q.id])
    .filter((v): v is number => typeof v === 'number');
  const total = values.length;
  if (total === 0) return [];
  const count = (v: number) => values.filter((x) => x === v).length;

  if (Math.max(...[1, 2, 3, 4, 5].map(count)) / total >= 0.8) {
    return [
      'Ai dat aproape același răspuns peste tot, așa că rezultatul nu are pe ce să se sprijine. Dacă vrei ceva mai aproape de tine, mai fă o tură și folosește toată scala.',
    ];
  }
  if (count(3) / total >= 0.5) {
    return [
      `Ai răspuns „Așa și așa” la ${count(3)} din ${total} de întrebări. E cinstit, dar rezultatul e mai mult o schiță decât un portret.`,
    ];
  }
  const consistency = answerConsistency(questions, answers);
  if (consistency !== null && consistency < (mode === 'rapid' ? -0.15 : 0)) {
    return [
      'Unele răspunsuri se bat cap în cap: ai zis „da” și la un lucru, și la opusul lui. Se întâmplă când te grăbești sau când depinde mult de zi. Ia rezultatul cu mai multă rezervă decât de obicei.',
    ];
  }
  const desirable =
    domains.reduce(
      (sum, d) => sum + (d.id === 'neliniste' ? -d.level : d.level),
      0,
    ) / domains.length;
  if (desirable >= 1.1) {
    return [
      'Ai răspuns cam ca la un interviu de angajare: ai ieșit bine la toate. Se poate să fie chiar așa. Dacă ai înfrumusețat puțin, refă testul cu gândul la săptămâna trecută, nu la varianta ta ideală.',
    ];
  }
  return [];
}

/**
 * Numele, textele și ordinea lor vin mereu din comparația cu toată lumea, ca
 * aceleași răspunsuri să primească același text. `group` mută doar sliderele.
 */
export function computeReport(
  answers: Answers,
  mode: TestMode,
  group: ComparisonGroup = 'toti',
): ReportResult {
  const questions = getQuestionsForMode(mode);
  const scaleIds = [...DOMAIN_ORDER, ...Object.values(DOMAIN_FACETS).flat()];
  const describeAgainst = (against: ComparisonGroup) => {
    const levels = Object.fromEntries(
      scaleIds.map((id) => [
        id,
        estimateLevel(id, questions, answers, mode, against),
      ]),
    ) as Record<ScaleId, number>;
    return DOMAIN_ORDER.map((id) => describeDomain(id, levels, mode, against));
  };

  const domains = describeAgainst('toti');
  const shown =
    group === 'toti'
      ? domains
      : describeAgainst(group).map((d, i) => ({
          ...d,
          text: domains[i].text,
          aside: domains[i].aside,
          prominence: domains[i].prominence,
        }));
  const facets = domains.flatMap((d) => d.facets);
  const { archetype, secondary } = pickArchetypes(domains);

  return {
    mode,
    group,
    totalQuestions: questions.length,
    archetype,
    secondaryArchetype: secondary,
    domains: shown,
    strengths: rankInsights<Insight>(
      'strength',
      facets,
      questions,
      answers,
      (base) => ({ ...base, ...STRENGTHS[base.facet][base.pole] }),
    ),
    pitfalls: rankInsights<PitfallInsight>(
      'pitfall',
      facets,
      questions,
      answers,
      (base) => ({ ...base, ...PITFALLS[base.facet][base.pole] }),
    ),
    notes: buildNotes(questions, answers, domains, mode),
  };
}
