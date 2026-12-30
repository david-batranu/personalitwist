import { AXIS_ORDER } from '../data/axes';
import { ARCHETYPES } from '../data/archetypes';
import { getQuestionsForMode } from '../data/questions';
import type {
  ArchetypeDefinition,
  AxisId,
  ComputedMetric,
  ComputedPerspective,
  MetricDefinition,
  PerspectiveKind,
  Question,
  ReportResult,
  TestMode,
} from '../types/personality';

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

/**
 * Normalizează un răspuns Likert (1..5) pe scala 0..100,
 * inversând scorul atunci când itemul are `reverse: true`.
 */
export function normalizeAnswer(rawValue: number, reverse?: boolean): number {
  const bounded = Math.max(1, Math.min(5, rawValue));
  const effective = reverse ? 6 - bounded : bounded;
  return ((effective - 1) / 4) * 100;
}

function mean(values: number[], fallback = 50): number {
  if (values.length === 0) return fallback;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function computeAxisProfile(
  questions: Question[],
  answers: Record<string, number>,
): Record<AxisId, number> {
  const profile = {} as Record<AxisId, number>;

  for (const axis of AXIS_ORDER) {
    const axisItems = questions.filter((q) => q.axis === axis);
    const values: number[] = [];

    for (const item of axisItems) {
      const raw = answers[item.id];
      if (typeof raw !== 'number') continue;
      const normalized = normalizeAnswer(raw, item.reverse);
      // Pentru potrivirea arhetipului: itemii `light` și `moderate` arată intensitatea
      // trăsăturii; pentru itemii `shadow` combinăm mai ponderat ca să evităm dublarea.
      if (item.perspective === 'light') {
        values.push(normalized);
      } else if (item.perspective === 'moderate') {
        values.push(normalized * 0.65 + 22);
      } else {
        // Umbra mare indică tensiune pe axă, păstrând diferențierea între arhetipuri
        values.push(axis === 'claritate' || axis === 'intensitate' || axis === 'autonomie' || axis === 'autenticitate'
          ? normalized * 0.55 + 25
          : 100 - normalized * 0.45);
      }
    }

    profile[axis] = clamp(mean(values, 50));
  }

  return profile;
}

function computePerspectiveAxisScores(
  questions: Question[],
  answers: Record<string, number>,
): Record<PerspectiveKind, Record<AxisId, number>> {
  const perspectives: PerspectiveKind[] = ['light', 'shadow', 'moderate'];
  const result = {} as Record<PerspectiveKind, Record<AxisId, number>>;

  for (const perspective of perspectives) {
    const map = {} as Record<AxisId, number>;
    for (const axis of AXIS_ORDER) {
      const items = questions.filter(
        (q) => q.axis === axis && q.perspective === perspective,
      );
      const vals = items
        .map((q) => {
          const raw = answers[q.id];
          return typeof raw === 'number' ? normalizeAnswer(raw, q.reverse) : null;
        })
        .filter((v): v is number => v !== null);
      map[axis] = clamp(mean(vals, 50));
    }
    result[perspective] = map;
  }

  return result;
}

/**
 * Potrivire între vectorul de axe al utilizatorului și vectorul-țintă al arhetipului.
 * Folosim o combinație dintre distanța euclidiană normalizată și corelația de formă,
 * astfel încât toate cele 8 arhetipuri să fie accesibile cu profiluri distincte.
 */
function scoreArchetypeMatch(
  userAxes: Record<AxisId, number>,
  archetype: ArchetypeDefinition,
): number {
  const userVec = AXIS_ORDER.map((a) => userAxes[a]);
  const targetVec = AXIS_ORDER.map((a) => archetype.axisProfile[a]);

  const userMean = mean(userVec);
  const targetMean = mean(targetVec);

  let dot = 0;
  let userNorm = 0;
  let targetNorm = 0;
  let sqDist = 0;

  for (let i = 0; i < AXIS_ORDER.length; i++) {
    const du = userVec[i] - userMean;
    const dt = targetVec[i] - targetMean;
    dot += du * dt;
    userNorm += du * du;
    targetNorm += dt * dt;
    sqDist += (userVec[i] - targetVec[i]) ** 2;
  }

  const rmse = Math.sqrt(sqDist / AXIS_ORDER.length);
  const distSimilarity = Math.max(0, 100 - rmse * 1.45);
  const cosineShape =
    userNorm > 0 && targetNorm > 0
      ? ((dot / Math.sqrt(userNorm * targetNorm) + 1) / 2) * 100
      : 50;

  return distSimilarity * 0.6 + cosineShape * 0.4;
}

function computeMetricValue(
  metric: MetricDefinition,
  perspectiveAxisScores: Record<PerspectiveKind, Record<AxisId, number>>,
  overallPerspectiveScore: number,
  axisScores: Record<AxisId, number>,
): number {
  let weighted = 0;
  let totalWeight = 0;

  for (const [axis, weight] of Object.entries(metric.weights) as [AxisId, number][]) {
    const perspectiveVal = perspectiveAxisScores[metric.perspectiveBias][axis];
    const axisVal = axisScores[axis];
    // Combină scorul exact pe perspectiva aferentă cu tendința generală a axei
    const blended = perspectiveVal * 0.68 + axisVal * 0.32;
    weighted += blended * weight;
    totalWeight += weight;
  }

  const base = totalWeight > 0 ? weighted / totalWeight : overallPerspectiveScore;
  return clamp(base * 0.78 + overallPerspectiveScore * 0.22, 12, 98);
}

function getPerspectiveBadge(perspective: PerspectiveKind, score: number): string {
  if (perspective === 'light') {
    if (score >= 78) return 'Foarte solid';
    if (score >= 58) return 'Pozitiv';
    return 'În creștere';
  }
  if (perspective === 'shadow') {
    if (score >= 72) return 'Intens';
    if (score >= 50) return 'Negativ';
    return 'Temperat';
  }
  if (score >= 72) return 'Echilibrat';
  if (score >= 50) return 'Moderat';
  return 'Polarizat';
}

export function computeReport(
  answers: Record<string, number>,
  mode: TestMode,
): ReportResult {
  const questions = getQuestionsForMode(mode);
  const answeredQuestions = questions.filter(
    (q) => typeof answers[q.id] === 'number',
  );

  const axisScores = computeAxisProfile(questions, answers);
  const perspectiveAxisScores = computePerspectiveAxisScores(questions, answers);

  const lightValues = answeredQuestions
    .filter((q) => q.perspective === 'light')
    .map((q) => normalizeAnswer(answers[q.id], q.reverse));
  const shadowValues = answeredQuestions
    .filter((q) => q.perspective === 'shadow')
    .map((q) => normalizeAnswer(answers[q.id], q.reverse));
  const moderateValues = answeredQuestions
    .filter((q) => q.perspective === 'moderate')
    .map((q) => normalizeAnswer(answers[q.id], q.reverse));

  // Deviația față de mijloc pe axe (polarizarea extremelor amplifică ușor umbra și scade echilibrul)
  const axisDistances = AXIS_ORDER.map((a) => Math.abs(axisScores[a] - 50));
  const avgPolarization = mean(axisDistances); // 0..50
  const polarizationIndex = clamp(avgPolarization * 2);

  const rawLight = mean(lightValues, 50);
  const rawShadow = mean(shadowValues, 50);
  const rawModerate = mean(moderateValues, 50);

  // Calibrare fină: rezultate realiste, nu 100% sau 0% artificial
  const lightScore = clamp(rawLight * 0.88 + mean(AXIS_ORDER.map((a) => axisScores[a])) * 0.12, 18, 96);
  const shadowScore = clamp(rawShadow * 0.85 + polarizationIndex * 0.15, 18, 95);
  const balanceBonus = clamp(100 - polarizationIndex * 0.65);
  const moderateScore = clamp(rawModerate * 0.82 + balanceBonus * 0.18, 22, 95);

  const balanceIndex = clamp(100 - Math.abs(lightScore - shadowScore) * 0.45 - polarizationIndex * 0.35);

  // Clasament arhetipuri
  const ranked = ARCHETYPES.map((arch) => ({
    archetype: arch,
    score: scoreArchetypeMatch(axisScores, arch),
  })).sort((a, b) => b.score - a.score);

  const primary = ranked[0].archetype;
  const secondary = ranked[1].archetype;
  const archetypeMatch = clamp(ranked[0].score, 52, 98);

  const buildPerspective = (
    kind: PerspectiveKind,
    score: number,
  ): ComputedPerspective => {
    const source = primary[kind];
    const metrics = source.metrics.map((m) => ({
      id: m.id,
      label: m.label,
      value: computeMetricValue(m, perspectiveAxisScores, score, axisScores),
    })) as [ComputedMetric, ComputedMetric, ComputedMetric];

    return {
      score,
      badge: getPerspectiveBadge(kind, score),
      subtitle: source.subtitle,
      chips: source.chips,
      narrative: source.narrative,
      calloutLabel: source.calloutLabel,
      calloutText: source.calloutText,
      metrics,
    };
  };

  return {
    mode,
    answeredCount: answeredQuestions.length,
    totalQuestions: questions.length,
    archetype: primary,
    secondaryArchetype: secondary,
    archetypeMatch,
    axisScores,
    perspectiveAxisScores,
    light: buildPerspective('light', lightScore),
    shadow: buildPerspective('shadow', shadowScore),
    moderate: buildPerspective('moderate', moderateScore),
    lightScore,
    shadowScore,
    moderateScore,
    balanceIndex,
    polarizationIndex,
  };
}
