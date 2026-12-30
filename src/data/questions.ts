import type { DomainId, FacetId, Question, TestMode } from '../types/personality';

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Deloc' },
  { value: 2, label: 'Mai degrabă nu' },
  { value: 3, label: 'Așa și așa' },
  { value: 4, label: 'Mai degrabă da' },
  { value: 5, label: 'Exact eu' },
] as const;

/** Trăsăturile mari, în ordinea în care se rotesc întrebările, cu detaliile lor. */
export const DOMAIN_FACETS: Record<DomainId, [FacetId, FacetId, FacetId]> = {
  extraversie: ['sociabilitate', 'initiativa', 'ritm'],
  agreabilitate: ['empatie', 'blandete', 'incredere'],
  constiinciozitate: ['ordine', 'disciplina', 'chibzuinta'],
  neliniste: ['griji', 'nervi', 'presiune'],
  deschidere: ['curiozitate', 'frumos', 'noutate'],
};

type Item = [ipip: number, text: string];

/**
 * Întrebările sunt adaptate după International Personality Item Pool
 * (ipip.ori.org, domeniu public). Numărul e cel din IPIP-NEO-300 și leagă
 * fiecare întrebare de mediile din `norms.ts`.
 *
 * Fiecare detaliu are două întrebări spre capătul de sus și două spre cel de
 * jos, ca să nu conteze dacă cineva zice „da” din obișnuință. Prima din fiecare
 * pereche intră și în varianta rapidă.
 *
 * Reguli: o singură idee, cuvinte de zi cu zi, pe cât se poate fără negații și
 * fără forme care presupun genul celui care răspunde. Dacă schimbi sensul unei
 * întrebări, mediile ei nu mai sunt valabile.
 */
const POOL: Record<FacetId, { up: [Item, Item]; down: [Item, Item] }> = {
  sociabilitate: {
    up: [
      [2, 'Îmi fac prieteni ușor.'],
      [37, 'La petreceri stau de vorbă cu tot felul de oameni.'],
    ],
    down: [
      [157, 'Mi-e mai bine fără lume în jur.'],
      [272, 'Țin oamenii la distanță.'],
    ],
  },
  initiativa: {
    up: [
      [12, 'De obicei, eu preiau comanda.'],
      [42, 'Într-un grup, încerc să conduc eu.'],
    ],
    down: [
      [192, 'De obicei stau în umbră.'],
      [282, 'Îmi țin părerile pentru mine.'],
    ],
  },
  ritm: {
    up: [
      [47, 'Sunt mereu în mișcare.'],
      [17, 'Fac mereu câte ceva.'],
    ],
    down: [
      [167, 'Îmi place să o iau ușor.'],
      [197, 'Îmi place să fac lucrurile fără grabă.'],
    ],
  },
  empatie: {
    up: [
      [74, 'Îmi place mult să ajut oamenii.'],
      [104, 'Îmi pasă de ceilalți.'],
    ],
    down: [
      [194, 'Îmi e indiferent ce simt alții.'],
      [149, 'Problemele altora mă plictisesc.'],
    ],
  },
  blandete: {
    up: [
      [134, 'Am o vorbă bună pentru oricine.'],
      [49, 'Urăsc certurile.'],
    ],
    down: [
      [109, 'Am limba ascuțită.'],
      [259, 'Dacă cineva îmi face rău, i-o plătesc.'],
    ],
  },
  incredere: {
    up: [
      [34, 'Cred că oamenii au, în general, intenții bune.'],
      [4, 'Am încredere în oameni.'],
    ],
    down: [
      [214, 'Mă aștept ca oamenii să aibă intenții ascunse.'],
      [244, 'Stau cu garda sus față de oameni.'],
    ],
  },
  ordine: {
    up: [
      [40, 'Îmi place să fac ordine.'],
      [10, 'Îmi place ca lucrurile să fie la locul lor.'],
    ],
    down: [
      [220, 'Îmi las lucrurile pe unde apuc.'],
      [160, 'Uit des să pun lucrurile la loc.'],
    ],
  },
  disciplina: {
    up: [
      [85, 'Mă apuc de treabă imediat.'],
      [145, 'Duc la capăt ce mi-am propus.'],
    ],
    down: [
      [265, 'Îmi e greu să mă apuc de treabă.'],
      [205, 'Pierd mult timp degeaba.'],
    ],
  },
  chibzuinta: {
    up: [
      [60, 'Îmi aleg cuvintele cu grijă.'],
      [30, 'Am grijă să nu greșesc.'],
    ],
    down: [
      [270, 'Întâi fac, apoi mă gândesc.'],
      [210, 'Mă arunc cu capul înainte.'],
    ],
  },
  griji: {
    up: [
      [91, 'Mă stresez ușor.'],
      [1, 'Îmi fac griji pentru tot felul de lucruri.'],
    ],
    down: [
      [181, 'Sunt o persoană relaxată.'],
      [241, 'Las repede în urmă ce a fost.'],
    ],
  },
  nervi: {
    up: [
      [36, 'Mă enervez ușor.'],
      [126, 'Îmi sare repede țandăra.'],
    ],
    down: [
      [156, 'Rareori mă enervează ceva.'],
      [246, 'Îmi țin firea și când mă supără ceva.'],
    ],
  },
  presiune: {
    up: [
      [56, 'Când se adună multe, simt că nu mai fac față.'],
      [26, 'Intru ușor în panică.'],
    ],
    down: [
      [176, 'Sub presiune, îmi păstrez calmul.'],
      [236, 'Mă descurc bine când e greu.'],
    ],
  },
  curiozitate: {
    up: [
      [53, 'Îmi place să citesc lucruri care îmi pun mintea la treabă.'],
      [23, 'Îmi place să rezolv probleme complicate.'],
    ],
    down: [
      [263, 'Discuțiile teoretice mă plictisesc.'],
      [233, 'Ideile abstracte le înțeleg greu.'],
    ],
  },
  frumos: {
    up: [
      [8, 'Cred că arta e importantă.'],
      [68, 'Văd frumosul în lucruri pe lângă care alții trec.'],
    ],
    down: [
      [218, 'La muzeele de artă mă plictisesc.'],
      [188, 'Poezia mă lasă rece.'],
    ],
  },
  noutate: {
    up: [
      [18, 'Îmi place varietatea mai mult decât rutina.'],
      [108, 'Îmi place să încep lucruri noi.'],
    ],
    down: [
      [168, 'Schimbările mă deranjează.'],
      [138, 'Prefer să rămân la ce știu.'],
    ],
  },
};

/**
 * Rotim trăsăturile și sensul formulării, ca două întrebări înrudite să nu vină
 * una după alta. Primele 30 formează varianta rapidă, următoarele o completează.
 */
function buildQuestions(): Question[] {
  const domains = Object.entries(DOMAIN_FACETS) as [DomainId, FacetId[]][];
  const result: Question[] = [];
  for (const variant of [0, 1]) {
    for (let round = 0; round < 6; round++) {
      domains.forEach(([domain, facets], i) => {
        const facet = facets[round % 3];
        const up = (round + i) % 2 === 0;
        const [ipip, text] = POOL[facet][up ? 'up' : 'down'][variant];
        result.push({
          id: `${facet}-${ipip}`,
          ipip,
          domain,
          facet,
          reversed: !up,
          rapid: variant === 0,
          text,
        });
      });
    }
  }
  return result;
}

export const QUESTIONS: Question[] = buildQuestions();

export function getQuestionsForMode(mode: TestMode): Question[] {
  return mode === 'rapid' ? QUESTIONS.filter((q) => q.rapid) : QUESTIONS;
}
