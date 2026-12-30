export type TestMode = 'rapid' | 'complet';

export type ThemeMode = 'light' | 'dark';

export type AppTab =
  | 'rezumat'
  | 'test'
  | 'lumini'
  | 'umbre'
  | 'moderat'
  | 'integrare';

export type PerspectiveKind = 'light' | 'shadow' | 'moderate';

/** Cele cinci trăsături mari (Big Five). */
export type DomainId =
  | 'extraversie'
  | 'agreabilitate'
  | 'constiinciozitate'
  | 'neliniste'
  | 'deschidere';

/** Câte trei detalii pentru fiecare trăsătură mare. */
export type FacetId =
  | 'sociabilitate'
  | 'initiativa'
  | 'ritm'
  | 'empatie'
  | 'blandete'
  | 'incredere'
  | 'ordine'
  | 'disciplina'
  | 'chibzuinta'
  | 'griji'
  | 'nervi'
  | 'presiune'
  | 'curiozitate'
  | 'frumos'
  | 'noutate';

export type ScaleId = DomainId | FacetId;

export type Pole = 'low' | 'high';

export interface Question {
  id: string;
  /** Numărul întrebării în IPIP-NEO-300. */
  ipip: number;
  domain: DomainId;
  facet: FacetId;
  /** „Da” înseamnă capătul de jos al detaliului. */
  reversed: boolean;
  rapid: boolean;
  text: string;
}

/** Cu cine te compară sliderele. */
export type ComparisonGroup = 'toti' | 'femei' | 'barbati';

/** Media și abaterea standard ale unui grup de oameni. */
export interface GroupNorm {
  mean: number;
  sd: number;
  /** Doar la detalii: celelalte întrebări din aceeași trăsătură. */
  restMean?: number;
  restSd?: number;
}

export interface ScaleNorm extends GroupNorm {
  weight: number;
  /** Doar la detalii: cât adaugă celelalte întrebări din aceeași trăsătură. */
  restWeight?: number;
  /** Cât din diferențele reale dintre oameni prinde scorul, 0..1. */
  certainty: number;
}

export interface ScaleMeta {
  label: string;
  poles: Record<Pole, string>;
}

export interface DomainMeta extends ScaleMeta {
  /** Numele din psihologie. */
  science: string;
  everyday: Record<Pole | 'middle', string>;
}

export type MethodId =
  | 'dacaAtunci'
  | 'conversatii'
  | 'mesaj'
  | 'asertivitate'
  | 'desprindere'
  | 'intreaba'
  | 'calmare'
  | 'incredere'
  | 'obicei'
  | 'amanare'
  | 'grija'
  | 'plan'
  | 'ajutor'
  | 'explica'
  | 'savurare';

/** O metodă studiată de la care pornește un exercițiu. */
export interface MethodMeta {
  name: string;
  idea: string;
  source: string;
  url: string;
}

export interface ActionStep {
  title: string;
  /** „Dacă se întâmplă X, fă Y.” */
  plan: string;
  method: MethodId;
}

export interface InsightContent {
  title: string;
  text: string;
}

export interface PitfallContent extends InsightContent {
  step: ActionStep;
}

export interface FacetMeta extends ScaleMeta {
  /** Capătul pe care lumea îl vede, de obicei, ca pe o calitate. */
  valued: Pole;
  /** Unde ceilalți judecă diferit același lucru la o femeie și la un bărbat. */
  doubleStandard?: { pole: Pole; text: string };
}

export interface Evidence {
  question: string;
  answer: string;
  /** Cât susține răspunsul textul: 2 = din plin, -2 = îl contrazice. */
  support: number;
}

export interface ScaleResult extends ScaleMeta {
  id: ScaleId;
  /** Poziția estimată față de omul de mijloc, în abateri standard. */
  level: number;
  /** Câți oameni din 100 sunt mai spre capătul de jos decât tine. */
  percentile: number;
  /** Intervalul în care stă poziția reală în 8 cazuri din 10. */
  range: [number, number];
  lean: Pole | 'middle';
  /** „mai mult decât 84 din 100 de oameni” */
  comparison: string;
  /** „La mijloc”, „Mai degrabă în centru”, „Clar cu plan”. */
  verdict: string;
}

export interface DomainResult extends ScaleResult {
  id: DomainId;
  science: string;
  text: string;
  /** Cât de tare iese în evidență față de toată lumea, oricare ar fi grupul ales. */
  prominence: number;
  /** Unde lumea judecă diferit același lucru la o femeie și la un bărbat. */
  aside: string | null;
  facets: ScaleResult[];
}

export interface Insight extends InsightContent {
  id: string;
  facet: FacetId;
  pole: Pole;
  /** Cât de tare se vede la tine; după el se face ordinea. */
  score: number;
  /** Aproape de mijloc sau contrazis de răspunsuri: textul se potrivește doar puțin. */
  faint: boolean;
  evidence: Evidence[];
}

export interface PitfallInsight extends Insight, PitfallContent {}

export type ArchetypeId =
  | 'motorul-gastii'
  | 'observatorul-din-colt'
  | 'numarul-de-urgenta'
  | 'avocatul-diavolului'
  | 'omul-cu-lista'
  | 'maestrul-improvizatiei'
  | 'seismograful'
  | 'paratrasnetul'
  | 'exploratorul-fara-astampar'
  | 'paznicul-linistii'
  | 'cameleonul';

export interface ArchetypeDefinition {
  id: ArchetypeId;
  /** Trăsătura pe care o descrie; `null` = nicio trăsătură nu iese în evidență. */
  domain: DomainId | null;
  pole: Pole | null;
  name: string;
  tagline: string;
  intro: string;
  quote: string;
  closing: string;
}

export interface ReportResult {
  mode: TestMode;
  group: ComparisonGroup;
  totalQuestions: number;
  archetype: ArchetypeDefinition;
  /** Personajul celei de-a doua trăsături, dacă se vede și ea clar. */
  secondaryArchetype: ArchetypeDefinition | null;
  /** Cele cinci trăsături, în ordinea din test. */
  domains: DomainResult[];
  strengths: Insight[];
  pitfalls: PitfallInsight[];
  notes: string[];
}

export interface StoredState {
  answers: Record<string, number>;
  mode: TestMode;
  theme: ThemeMode;
  completedSteps: string[];
  group: ComparisonGroup;
  isDemo: boolean;
}
