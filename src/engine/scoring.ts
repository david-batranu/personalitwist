import { ARCHETYPES } from '../data/archetypes';
import { PITFALLS } from '../data/pitfalls';
import { LIKERT_OPTIONS, getQuestionsForMode } from '../data/questions';
import { STRENGTHS } from '../data/strengths';
import { TRAIT_ORDER, TRAITS } from '../data/traits';
import type {
  ArchetypeDefinition,
  Evidence,
  Insight,
  PitfallInsight,
  Pole,
  Question,
  ReportResult,
  Side,
  TestMode,
  TraitId,
  TraitResult,
} from '../types/personality';

type Answers = Record<string, number>;
type Positions = Record<TraitId, number>;

/** Sub pragul ăsta, o trăsătură e considerată „la mijloc”. */
const MIDDLE_BAND = 0.15;
/** De aici în sus spunem „clar”, nu „mai degrabă”. */
const CLEAR_LEAN = 0.5;

const POLES: Pole[] = ['low', 'high'];

const UNDEFINED_PROFILE = ARCHETYPES.find((a) => a.trait === null)!;

function mean(values: number[], fallback: number): number {
  if (values.length === 0) return fallback;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

/** Transformă un răspuns 1..5 în 0..1. */
export function normalizeAnswer(raw: number): number {
  return (Math.max(1, Math.min(5, raw)) - 1) / 4;
}

function meanAnswer(questions: Question[], answers: Answers): number {
  return mean(
    questions
      .filter((q) => typeof answers[q.id] === 'number')
      .map((q) => normalizeAnswer(answers[q.id])),
    0.5,
  );
}

/**
 * Poziția pe fiecare trăsătură: cât te-ai regăsit într-un capăt minus cât te-ai
 * regăsit în celălalt. Cine zice „da” la orice se anulează singur, pentru că
 * ambele capete cresc la fel.
 */
function computePositions(questions: Question[], answers: Answers): Positions {
  const positions = {} as Positions;
  for (const trait of TRAIT_ORDER) {
    const [low, high] = POLES.map((pole) =>
      meanAnswer(
        questions.filter((q) => q.trait === trait && q.pole === pole),
        answers,
      ),
    );
    positions[trait] = high - low;
  }
  return positions;
}

/**
 * Scorul unei calități sau al unui cusur. Contează mai ales răspunsurile la
 * întrebările despre exact lucrul ăla (70%), apoi poziția pe trăsătură (30%),
 * care are de patru ori mai multe întrebări în spate și reduce zgomotul.
 */
function computeInsightScore(
  cellQuestions: Question[],
  answers: Answers,
  position: number,
  pole: Pole,
): number {
  const direct = meanAnswer(cellQuestions, answers);
  const towardsPole = (1 + (pole === 'high' ? position : -position)) / 2;
  return Math.round((direct * 0.7 + towardsPole * 0.3) * 100);
}

function describeFrequency(score: number): string {
  if (score >= 75) return 'Foarte des';
  if (score >= 55) return 'Des';
  if (score >= 40) return 'Uneori';
  return 'Rareori';
}

function collectEvidence(questions: Question[], answers: Answers): Evidence[] {
  return questions
    .filter((q) => typeof answers[q.id] === 'number')
    .sort((a, b) => answers[b.id] - answers[a.id])
    .map((q) => ({
      question: q.text,
      answer: LIKERT_OPTIONS[answers[q.id] - 1].label,
    }));
}

/** Pentru fiecare trăsătură păstrăm capătul care se vede mai tare, apoi ordonăm. */
function rankInsights<T extends Insight>(
  side: Side,
  questions: Question[],
  answers: Answers,
  positions: Positions,
  decorate: (base: Omit<Insight, 'title' | 'text'>) => T,
): T[] {
  return TRAIT_ORDER.map((trait) => {
    const [low, high] = POLES.map((pole) => {
      const cell = questions.filter(
        (q) => q.trait === trait && q.pole === pole && q.side === side,
      );
      const score = computeInsightScore(cell, answers, positions[trait], pole);
      return { cell, pole, score };
    });
    const winner = high.score >= low.score ? high : low;
    return decorate({
      id: `${trait}-${winner.pole}`,
      trait,
      pole: winner.pole,
      score: winner.score,
      level: describeFrequency(winner.score),
      evidence: collectEvidence(winner.cell, answers),
    });
  }).sort((a, b) => b.score - a.score);
}

/**
 * Ce merită arătat pe larg: cel mult 4, dar numai ce apare măcar uneori.
 * Primele două rămân mereu, ca să existe ceva de citit în fiecare perspectivă.
 */
export function pickVisible<T extends Insight>(ranked: T[]): T[] {
  return ranked.slice(0, 4).filter((item, i) => i < 2 || item.score >= 45);
}

function describeLean(
  id: TraitId,
  value: number,
  lean: TraitResult['lean'],
): string {
  if (lean === 'middle') return 'La mijloc';
  const pole = TRAITS[id].poles[lean];
  const strength = Math.abs(value) >= CLEAR_LEAN ? 'Clar' : 'Mai degrabă';
  return `${strength} ${pole.charAt(0).toLowerCase()}${pole.slice(1)}`;
}

/**
 * Trăsăturile, de la cea mai pronunțată. La egalitate câștigă cea cu răspunsuri
 * mai hotărâte la calități și cusururi, nu cea care apare prima în listă.
 */
function describeTraits(
  positions: Positions,
  insights: Insight[],
): TraitResult[] {
  const conviction = (id: TraitId) =>
    insights
      .filter((i) => i.trait === id)
      .reduce((sum, i) => sum + i.score, 0);
  return TRAIT_ORDER.map((id): TraitResult => {
    const value = positions[id];
    const lean =
      Math.abs(value) < MIDDLE_BAND ? 'middle' : value > 0 ? 'high' : 'low';
    return {
      id,
      position: Math.round(value * 100),
      lean,
      percentHigh: Math.round((value + 1) * 50),
      verdict: describeLean(id, value, lean),
      text: TRAITS[id].everyday[lean],
    };
  }).sort(
    (a, b) =>
      Math.abs(b.position) - Math.abs(a.position) ||
      conviction(b.id) - conviction(a.id),
  );
}

/**
 * Personajul e dat de trăsătura cea mai puternică, deci nu poate contrazice
 * răspunsurile. Dacă nicio trăsătură nu trece de mijloc, o spunem pe față.
 */
function pickArchetypes(traits: TraitResult[]): {
  archetype: ArchetypeDefinition;
  secondary: ArchetypeDefinition | null;
} {
  const find = (trait: TraitResult) =>
    ARCHETYPES.find((a) => a.trait === trait.id && a.pole === trait.lean);
  const [first, second] = traits;
  const archetype = find(first);
  if (!archetype) {
    return { archetype: UNDEFINED_PROFILE, secondary: null };
  }
  return { archetype, secondary: find(second) ?? null };
}

/** Spunem pe față când felul în care ai răspuns face rezultatul mai puțin sigur. */
function buildNotes(
  questions: Question[],
  answers: Answers,
  light: number,
  shadow: number,
): string[] {
  const values = questions
    .map((q) => answers[q.id])
    .filter((v): v is number => typeof v === 'number');
  const count = (v: number) => values.filter((x) => x === v).length;
  const total = values.length;
  if (total === 0) return [];

  const neutral = count(3);
  const mostRepeated = Math.max(...[1, 2, 4, 5].map(count));

  if (mostRepeated / total >= 0.8) {
    return [
      'Ai dat aproape același răspuns peste tot, așa că rezultatul nu are pe ce să se sprijine. Dacă vrei ceva mai aproape de tine, mai fă o tură și folosește toată scala.',
    ];
  }
  if (neutral / total >= 0.5) {
    return [
      `Ai răspuns „Depinde” la ${neutral} din ${total} de întrebări. E cinstit, dar rezultatul e mai mult o schiță decât un portret.`,
    ];
  }
  if (light >= 75 && shadow <= 38) {
    return [
      'Ai răspuns cam ca la un interviu de angajare: aproape toate calitățile, aproape niciun cusur. Se poate să fie chiar așa. Dacă ai înfrumusețat puțin, refă testul cu gândul la săptămâna trecută, nu la varianta ta ideală.',
    ];
  }
  return [];
}

export function computeReport(answers: Answers, mode: TestMode): ReportResult {
  const questions = getQuestionsForMode(mode);
  const positions = computePositions(questions, answers);

  const strengths = rankInsights<Insight>(
    'strength',
    questions,
    answers,
    positions,
    (base) => ({ ...base, ...STRENGTHS[base.trait][base.pole] }),
  );
  const pitfalls = rankInsights<PitfallInsight>(
    'pitfall',
    questions,
    answers,
    positions,
    (base) => ({ ...base, ...PITFALLS[base.trait][base.pole] }),
  );

  const light = mean(strengths.map((s) => s.score), 50);
  const shadow = mean(pitfalls.map((s) => s.score), 50);

  const traits = describeTraits(positions, [...strengths, ...pitfalls]);
  const { archetype, secondary } = pickArchetypes(traits);

  return {
    mode,
    answeredCount: questions.filter((q) => typeof answers[q.id] === 'number')
      .length,
    totalQuestions: questions.length,
    archetype,
    secondaryArchetype: secondary,
    strengths,
    pitfalls,
    traits,
    notes: buildNotes(questions, answers, light, shadow),
  };
}
