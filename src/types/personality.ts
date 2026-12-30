export type TraitId =
  | 'gandire'
  | 'oameni'
  | 'independenta'
  | 'schimbare'
  | 'ritm'
  | 'sinceritate';

/** Fiecare trăsătură are două capete, niciunul „bun” sau „rău” în sine. */
export type Pole = 'low' | 'high';

/** Fiecare capăt are o parte care ajută și una care încurcă. */
export type Side = 'strength' | 'pitfall';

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
  | 'strategul-grabit'
  | 'numarul-de-urgenta'
  | 'observatorul-din-colt'
  | 'omul-orchestra'
  | 'coechipierul-de-nadejde'
  | 'exploratorul-nelinistit'
  | 'paznicul-linistii'
  | 'perfectionistul-nedormit'
  | 'motanul-de-pe-calorifer'
  | 'sincerul-de-serviciu'
  | 'mediatorul-obosit'
  | 'cameleonul';

export interface TraitMeta {
  id: TraitId;
  label: string;
  /** Numele celor două capete, afișate la marginile barei. */
  poles: Record<Pole, string>;
  /** Cum arată trăsătura zi de zi, după locul în care te așezi. */
  everyday: Record<Pole | 'middle', string>;
}

export interface Question {
  id: string;
  trait: TraitId;
  pole: Pole;
  side: Side;
  /** Face parte și din varianta rapidă. */
  rapid: boolean;
  text: string;
}

export interface ActionStep {
  title: string;
  description: string;
  frequency: string;
}

export interface ReflectionPrompt {
  question: string;
  hint: string;
}

export interface StrengthContent {
  title: string;
  text: string;
}

export interface PitfallContent extends StrengthContent {
  step: ActionStep;
  prompt: ReflectionPrompt;
}

export interface ArchetypeDefinition {
  id: ArchetypeId;
  /** Trăsătura pe care o descrie; `null` = nicio trăsătură nu iese în evidență. */
  trait: TraitId | null;
  pole: Pole | null;
  name: string;
  tagline: string;
  intro: string;
  quote: string;
  closing: string;
}

/** Răspunsul concret pe care se sprijină o afirmație din rezultat. */
export interface Evidence {
  question: string;
  answer: string;
}

export interface Insight {
  /** Stabil între sesiuni, ex. `gandire-high`. */
  id: string;
  trait: TraitId;
  pole: Pole;
  title: string;
  text: string;
  /** Cât de mult te-ai regăsit în întrebările despre asta, 0..100. */
  score: number;
  level: string;
  evidence: Evidence[];
}

export interface PitfallInsight extends Insight {
  step: ActionStep;
  prompt: ReflectionPrompt;
}

export interface TraitResult {
  id: TraitId;
  /** -100 = complet la capătul din stânga, 100 = complet la cel din dreapta. */
  position: number;
  lean: Pole | 'middle';
  /** Cât la sută spre capătul `high`; restul e spre `low`. */
  percentHigh: number;
  /** „La mijloc”, „Mai degrabă aproape”, „Clar pe șleau”. */
  verdict: string;
  text: string;
}

export interface ReportResult {
  mode: TestMode;
  answeredCount: number;
  totalQuestions: number;
  archetype: ArchetypeDefinition;
  /** Personajul celei de-a doua trăsături, dacă se vede și ea clar. */
  secondaryArchetype: ArchetypeDefinition | null;
  /** Câte o calitate per trăsătură, ordonate de la cea mai evidentă. */
  strengths: Insight[];
  /** Câte un cusur per trăsătură, ordonate de la cel mai evident. */
  pitfalls: PitfallInsight[];
  /** Cele 6 trăsături, ordonate după cât de departe ești de mijloc. */
  traits: TraitResult[];
  /** Avertismente sincere despre felul în care ai răspuns. */
  notes: string[];
}

export interface StoredState {
  answers: Record<string, number>;
  mode: TestMode;
  theme: ThemeMode;
  completedSteps: string[];
  reflections: Record<string, string>;
  isDemo: boolean;
}
