export type AxisId =
  | 'claritate'
  | 'empatie'
  | 'autonomie'
  | 'adaptabilitate'
  | 'intensitate'
  | 'autenticitate';

export type PerspectiveKind = 'light' | 'shadow' | 'moderate';

export type TestMode = 'rapid' | 'complet';

export type ThemeMode = 'light' | 'dark';

export type AppTab =
  | 'rezumat'
  | 'test'
  | 'lumini'
  | 'umbre'
  | 'moderat'
  | 'integrare';

export type ArchetypeId =
  | 'arhitectul-sceptic'
  | 'mediatorul-obosit'
  | 'strategul-neimblanzit'
  | 'exploratorul-nelinistit'
  | 'paznicul-linistii'
  | 'lucidul-distant'
  | 'perfectionistul-tacut'
  | 'catalizatorul-sincer';

export interface AxisMeta {
  id: AxisId;
  label: string;
  shortLabel: string;
  lightLabel: string;
  shadowLabel: string;
  moderateLabel: string;
  description: string;
}

export interface Question {
  id: string;
  axis: AxisId;
  perspective: PerspectiveKind;
  rapid: boolean;
  reverse?: boolean;
  text: string;
  context: string;
}

export interface MetricDefinition {
  id: string;
  label: string;
  weights: Partial<Record<AxisId, number>>;
  perspectiveBias: PerspectiveKind;
}

export interface ComputedMetric {
  id: string;
  label: string;
  value: number;
}

export interface LightDeepDive {
  inMunca: string;
  inRelatii: string;
  subPresiune: string;
  superputereAscunsa: string;
}

export interface ShadowDeepDive {
  cumTeSabotezi: string;
  ceNuVreiSaAuzi: string;
  declansatoriStres: string;
  mecanismeAparare: string;
}

export interface ModerateDeepDive {
  paradoxulTau: string;
  compromisulCotidian: string;
  undeFunctioneziCelMaiBine: string;
  sfatPragmatic: string;
}

export interface PerspectiveContent<TDeepDive> {
  subtitle: string;
  chips: [string, string, string, string];
  narrative: string;
  calloutLabel: string;
  calloutText: string;
  metrics: [MetricDefinition, MetricDefinition, MetricDefinition];
  deepDive: TDeepDive;
}

export interface IntegrationStep {
  id: string;
  title: string;
  description: string;
  frequency: string;
  target: PerspectiveKind;
}

export interface ReflectionPrompt {
  id: string;
  question: string;
  hint: string;
}

export interface ArchetypeDefinition {
  id: ArchetypeId;
  name: string;
  tagline: string;
  shortSummary: string;
  axisProfile: Record<AxisId, number>;
  light: PerspectiveContent<LightDeepDive>;
  shadow: PerspectiveContent<ShadowDeepDive>;
  moderate: PerspectiveContent<ModerateDeepDive>;
  conclusionQuote: string;
  conclusionPersonal: string;
  integrationSteps: IntegrationStep[];
  reflectionPrompts: ReflectionPrompt[];
}

export interface ComputedPerspective {
  score: number;
  badge: string;
  subtitle: string;
  chips: [string, string, string, string];
  narrative: string;
  calloutLabel: string;
  calloutText: string;
  metrics: [ComputedMetric, ComputedMetric, ComputedMetric];
}

export interface ReportResult {
  mode: TestMode;
  answeredCount: number;
  totalQuestions: number;
  archetype: ArchetypeDefinition;
  secondaryArchetype: ArchetypeDefinition;
  archetypeMatch: number;
  axisScores: Record<AxisId, number>;
  perspectiveAxisScores: Record<PerspectiveKind, Record<AxisId, number>>;
  light: ComputedPerspective;
  shadow: ComputedPerspective;
  moderate: ComputedPerspective;
  lightScore: number;
  shadowScore: number;
  moderateScore: number;
  balanceIndex: number;
  polarizationIndex: number;
}

export interface StoredState {
  answers: Record<string, number>;
  mode: TestMode;
  theme: ThemeMode;
  completedSteps: string[];
  reflections: Record<string, string>;
  isDemo: boolean;
}
