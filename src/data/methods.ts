import type { MethodId, MethodMeta } from '../types/personality';

/**
 * Metodele studiate de la care pornesc exercițiile. `idea` spune doar ce susține
 * sursa. Exercițiile sunt scrise pentru test și nu au fost studiate ca atare.
 */
export const METHODS: Record<MethodId, MethodMeta> = {
  dacaAtunci: {
    name: 'Planul „dacă… atunci…”',
    idea: 'Când legi dinainte un moment anume de o acțiune anume, sunt șanse mai mari să o și faci.',
    source: 'Gollwitzer și Sheeran, 2006',
    url: 'https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes',
  },
  conversatii: {
    name: 'Discuții mai adânci',
    idea: 'Discuțiile serioase ies mai puțin stânjenitoare și mai plăcute decât ne așteptăm.',
    source: 'Kardas, Kumar și Epley, 2021',
    url: 'https://www.apa.org/news/press/releases/2021/09/deep-conversations-strangers',
  },
  mesaj: {
    name: 'Un semn din senin',
    idea: 'Oamenii se bucură de un mesaj neașteptat mai mult decât crede cel care îl trimite.',
    source: 'Liu și colegii, 2023',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35816566/',
  },
  asertivitate: {
    name: 'Antrenament de asertivitate',
    idea: 'Să spui direct ce vrei, fără atac, se învață exersând, ca orice altceva.',
    source: 'Speed, Goldstein și Goldfried, 2018',
    url: 'https://doi.org/10.1111/cpsp.12216',
  },
  desprindere: {
    name: 'Desprinderea de treabă',
    idea: 'Să lași treaba deoparte se învață. Programele studiate ajută, dar nu fac minuni.',
    source: 'Karabinski și colegii, 2021',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34096763/',
  },
  intreaba: {
    name: 'Întreabă, nu ghici',
    idea: 'Afli ce e în mintea cuiva dacă îl întrebi, nu dacă te pui în locul lui.',
    source: 'Eyal, Steffel și Epley, 2018',
    url: 'https://cris.iucc.ac.il/en/publications/perspective-mistaking-accurately-understanding-the-mind-of-anothe/',
  },
  calmare: {
    name: 'Întâi scade tensiunea',
    idea: 'Nervii trec când te liniștești, de exemplu când respiri rar. Să te descarci pe ceva nu ajută.',
    source: 'Kjærvik și Bushman, 2024',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38518585/',
  },
  incredere: {
    name: 'Încredere pusă la probă',
    idea: 'Îi credem pe oameni mai puțin de încredere decât sunt. Dacă nu riscăm niciodată, nici nu aflăm.',
    source: 'Fetchenhauer și Dunning, 2010',
    url: 'https://www.psychologicalscience.org/journals/psychological-science/0956797609358586/',
  },
  obicei: {
    name: 'Același gest, același loc',
    idea: 'Un gest repetat în același context ajunge, cu timpul, să se facă de la sine. Uneori durează luni.',
    source: 'Lally și colegii, 2010',
    url: 'https://openresearch.surrey.ac.uk/esploro/outputs/99783513802346',
  },
  amanare: {
    name: 'Antrenament contra amânării',
    idea: 'Programele împotriva amânării ajută, mai ales cele bazate pe terapia cognitiv-comportamentală.',
    source: 'van Eerde și Klingsieck, 2018',
    url: 'https://dare.uva.nl/id/12627c11-4b2f-401a-b9fc-1a7ee4d7cf91',
  },
  grija: {
    name: 'Griji la oră fixă',
    idea: 'Grijile lăsate pentru o oră fixă ocupă ceva mai puțin din zi. Efectul e mic, dar apare în mai multe studii.',
    source: 'Dippel, Brosschot și Verkuil, 2024',
    url: 'https://scholarlypublications.universiteitleiden.nl/handle/1887/4105122',
  },
  plan: {
    name: 'Un plan pentru ce a rămas',
    idea: 'O treabă neterminată îți bâzâie mai puțin în cap dacă știi exact când te ocupi de ea.',
    source: 'Masicampo și Baumeister, 2011',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21688924/',
  },
  ajutor: {
    name: 'Cere, că se bucură',
    idea: 'Oamenii ajută mai bucuroși decât își închipuie cel care cere.',
    source: 'Zhao și Epley, 2022',
    url: 'https://journals.sagepub.com/doi/10.1177/09567976221097615',
  },
  explica: {
    name: 'Explică pas cu pas',
    idea: 'De multe ori credem că știm cum merge un lucru, până încercăm să-l explicăm.',
    source: 'Rozenblit și Keil, 2002',
    url: 'https://en.wikipedia.org/wiki/Illusion_of_explanatory_depth',
  },
  savurare: {
    name: 'Stai cu ce e frumos',
    idea: 'Când te oprești dinadins la un moment plăcut, te bucuri mai mult de el.',
    source: 'Klibert și colegii, 2022',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8978832/',
  },
};
