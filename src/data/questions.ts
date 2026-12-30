import type { Pole, Question, Side, TestMode, TraitId } from '../types/personality';

export const LIKERT_OPTIONS = [
  { value: 1, label: 'Deloc' },
  { value: 2, label: 'Mai degrabă nu' },
  { value: 3, label: 'Depinde' },
  { value: 4, label: 'Mai degrabă da' },
  { value: 5, label: 'Exact eu' },
] as const;

/**
 * Reguli pentru întrebări: o singură idee, o situație concretă, cuvinte de zi
 * cu zi, fără forme care presupun genul celui care răspunde.
 *
 * Fiecare trăsătură are 8 întrebări: 2 capete × (2 calități + 2 cusururi).
 * Prima din fiecare pereche intră și în varianta rapidă.
 */
const POOL: Record<TraitId, Record<Pole, Record<Side, [string, string]>>> = {
  gandire: {
    high: {
      strength: [
        'Înainte să mă apuc de ceva, mă gândesc ce ar putea merge prost.',
        'Când cumpăr ceva mai scump, citesc și compar până mă lămuresc.',
      ],
      pitfall: [
        'Am pierdut ocazii bune pentru că m-am gândit prea mult.',
        'După ce iau o decizie, tot mă întreb dacă nu era mai bună cealaltă.',
      ],
    },
    low: {
      strength: [
        'Mă hotărăsc repede, fără să mă chinui.',
        'Am încredere în prima mea impresie.',
      ],
      pitfall: [
        'Mă bag în câte ceva și abia apoi îmi dau seama ce presupune.',
        'Cumpăr lucruri din impuls și după aceea îmi pare rău.',
      ],
    },
  },
  oameni: {
    high: {
      strength: [
        'Când le e greu, prietenii pe mine mă sună.',
        'Îmi dau seama când cineva zice „sunt bine” și, de fapt, nu e.',
      ],
      pitfall: [
        'Zic „da” când, de fapt, aș vrea să zic „nu”.',
        'Mă ocup de problemele altora și le las pe ale mele la urmă.',
      ],
    },
    low: {
      strength: [
        'Pot să ascult o problemă grea fără să o iau cu mine acasă.',
        'Judec o situație la rece, chiar dacă țin la oamenii implicați.',
      ],
      pitfall: [
        'Țin la oameni, dar le spun rar lucrul ăsta.',
        'Mi s-a zis că par rece sau greu de citit.',
      ],
    },
  },
  independenta: {
    high: {
      strength: [
        'Când se strică ceva, întâi încerc să rezolv pe cont propriu.',
        'Dacă eu cred într-o decizie, mă țin de ea și când ceilalți strâmbă din nas.',
      ],
      pitfall: [
        'Cer ajutor abia când nu mai am încotro.',
        'Mai bine fac eu decât să las pe altcineva și să iasă altfel decât vreau.',
      ],
    },
    low: {
      strength: [
        'Înainte de o decizie importantă, cer părerea cuiva.',
        'Îmi iese treaba mai bine când lucrez împreună cu cineva.',
      ],
      pitfall: [
        'Când cineva nu e de acord cu mine, încep să cred că greșesc eu.',
        'Îmi e greu să mă hotărăsc până nu-mi zice cineva că e bine.',
      ],
    },
  },
  schimbare: {
    high: {
      strength: [
        'Când se strică planul în ultima clipă, găsesc repede altă variantă.',
        'Îmi place să încerc lucruri pe care nu le-am mai făcut.',
      ],
      pitfall: [
        'Încep multe lucruri și termin puține.',
        'Mă plictisesc repede și de lucruri care la început îmi plăceau mult.',
      ],
    },
    low: {
      strength: [
        'Dacă am zis că vin la șapte, la șapte sunt acolo.',
        'Mă țin de un obicei bun luni sau chiar ani la rând.',
      ],
      pitfall: [
        'O schimbare de ultim moment îmi strică toată ziua.',
        'Rămân la ce știu, chiar și când nu mai merge prea bine.',
      ],
    },
  },
  ritm: {
    high: {
      strength: [
        'Dacă îmi pasă de ceva, fac mai mult decât mi se cere.',
        'Când se îngroașă gluma, mă adun și duc treaba până la capăt.',
      ],
      pitfall: [
        'Mă cert zile întregi pentru greșeli pe care altcuiva i le-aș ierta pe loc.',
        'Când stau degeaba, mă apucă vinovăția.',
      ],
    },
    low: {
      strength: [
        'Pot să iau o pauză fără să mă gândesc la ce am de făcut.',
        'Nu mă agit pentru lucruri mărunte.',
      ],
      pitfall: [
        'Las lucrurile pe ultima sută de metri.',
        'Dacă nu mă zorește nimeni, amân.',
      ],
    },
  },
  sinceritate: {
    high: {
      strength: [
        'Când mă deranjează ceva, spun.',
        'Zic și lucrul pe care toți îl gândesc, dar nu-l spune nimeni.',
      ],
      pitfall: [
        'Am rănit oameni pentru că am spus lucrurile prea dur.',
        'Când nu sunt de acord cu cineva, îmi scapă câte o ironie.',
      ],
    },
    low: {
      strength: [
        'Dacă am de spus ceva greu, aștept momentul potrivit.',
        'Reușesc să spun un lucru neplăcut fără să se supere omul.',
      ],
      pitfall: [
        'Când mă supără cineva, tac și aștept să-și dea seama.',
        'Ca să nu iasă scandal, zic că e în regulă și când nu e.',
      ],
    },
  },
};

const TRAIT_SEQUENCE: TraitId[] = [
  'schimbare',
  'gandire',
  'oameni',
  'ritm',
  'independenta',
  'sinceritate',
];

/**
 * Ordinea în care apar combinațiile capăt/parte. O rotim de la o trăsătură la
 * alta, ca să nu vină două întrebări înrudite una după alta.
 */
const CELL_SEQUENCE: [Pole, Side][] = [
  ['high', 'strength'],
  ['low', 'pitfall'],
  ['low', 'strength'],
  ['high', 'pitfall'],
];

function buildQuestions(): Question[] {
  const result: Question[] = [];
  for (const variant of [0, 1] as const) {
    for (let round = 0; round < CELL_SEQUENCE.length; round++) {
      TRAIT_SEQUENCE.forEach((trait, i) => {
        const [pole, side] = CELL_SEQUENCE[(round + i) % CELL_SEQUENCE.length];
        result.push({
          id: `${trait}-${pole}-${side}-${variant + 1}`,
          trait,
          pole,
          side,
          rapid: variant === 0,
          text: POOL[trait][pole][side][variant],
        });
      });
    }
  }
  return result;
}

/** Primele 24 formează varianta rapidă; următoarele 24 o completează. */
export const QUESTIONS: Question[] = buildQuestions();

export function getQuestionsForMode(mode: TestMode): Question[] {
  return mode === 'rapid' ? QUESTIONS.filter((q) => q.rapid) : QUESTIONS;
}
