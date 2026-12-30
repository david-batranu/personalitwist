import type { ArchetypeDefinition } from '../types/personality';

/**
 * Câte un personaj pentru fiecare capăt al fiecărei trăsături. Îl primești pe
 * cel al trăsăturii tale celei mai puternice, deci textul de aici vorbește numai
 * despre ea. Restul rezultatului vine din răspunsuri.
 */
export const ARCHETYPES: ArchetypeDefinition[] = [
  {
    id: 'arhitectul-sceptic',
    trait: 'gandire',
    pole: 'high',
    name: 'Arhitectul sceptic',
    tagline: 'Vede crăpătura din perete înainte să vadă casa',
    intro:
      'Ce faci tu ține, pentru că te-ai gândit la toate. Doar că, până să zici „da” unui plan, îl iei la întrebări ca la vamă. Și, de obicei, găsești ceva în bagaj.',
    quote: 'Cine așteaptă planul fără cusur rămâne cu planul.',
    closing:
      'Ochiul tău pentru ce poate merge prost chiar ajută. Doar că, de la un punct încolo, nu mai afli nimic nou, ci doar amâni. Când te prinzi că verifici a treia oară același lucru, ai verificat destul.',
  },
  {
    id: 'strategul-grabit',
    trait: 'gandire',
    pole: 'low',
    name: 'Strategul grăbit',
    tagline: 'Ajunge primul și abia acolo se uită pe hartă',
    intro:
      'Te hotărăști în timp ce alții încă citesc instrucțiunile. De multe ori nimerești, pentru că ai fler. Când nu nimerești, afli repede, că doar ai ajuns deja acolo.',
    quote: 'Graba te duce repede. Nu neapărat unde voiai.',
    closing:
      'Flerul e bun, nu umbla la el. Învață doar unde e frâna. O singură întrebare înainte de „mă bag” te costă zece secunde și te scutește, uneori, de trei luni.',
  },
  {
    id: 'numarul-de-urgenta',
    trait: 'oameni',
    pole: 'high',
    name: 'Numărul de urgență',
    tagline: 'Îl sună toată lumea, dar nu-l întreabă nimeni ce mai face',
    intro:
      'Când cineva are o problemă, pe tine te caută. Asculți, înțelegi, ajuți, și abia după ce închizi telefonul îți amintești că aveai și tu una.',
    quote: 'Un «nu» spus la timp ține o prietenie mai mult decât zece «da» spuse printre dinți.',
    closing:
      'Nu devii un om rău dacă refuzi ceva. Cine ține la tine o să țină și după. Iar cine nu, venea pentru servicii.',
  },
  {
    id: 'observatorul-din-colt',
    trait: 'oameni',
    pole: 'low',
    name: 'Observatorul din colț',
    tagline: 'Înțelege tot, arată puțin',
    intro:
      'Vezi lucrurile limpede, tocmai pentru că nu te ia valul. Dramele altora se opresc la ușa ta. Doar că, de la distanța de la care vezi bine, oamenii nu mai știu dacă îți pasă.',
    quote: 'Oamenii nu citesc gânduri. Dacă ții la cineva, spune-i.',
    closing:
      'Nu trebuie să devii sufletul petrecerii. Ajunge să spui cu voce tare un sfert din ce gândești frumos despre oameni.',
  },
  {
    id: 'omul-orchestra',
    trait: 'independenta',
    pole: 'high',
    name: 'Omul-orchestră',
    tagline: 'Cântă la toate instrumentele și cară și scaunele',
    intro:
      'Dacă e să iasă bine, faci tu. E convingerea ta de-o viață și, de multe ori, chiar se confirmă. Numai că, la sfârșitul concertului, tot tu strângi și scena.',
    quote: 'Ajutorul cerut la timp nu e slăbiciune. E organizare.',
    closing:
      'Nimeni nu se îndoiește că poți. Întrebarea e de ce ar trebui să le poți pe toate, de fiecare dată, fără ajutor. Lasă pe cineva să care măcar scaunele.',
  },
  {
    id: 'coechipierul-de-nadejde',
    trait: 'independenta',
    pole: 'low',
    name: 'Coechipierul de nădejde',
    tagline: 'Decizia îi aparține, dar au votat șapte oameni',
    intro:
      'Cu tine se lucrează ușor. Întrebi, asculți și nu crezi că știi mai bine decât toată lumea la un loc. Doar că uneori, până strângi toate părerile, o pierzi pe a ta.',
    quote: 'E bine să întrebi. E și mai bine să știi când ai întrebat destul.',
    closing:
      'Oamenilor le place să fie în echipă cu tine, și asta nu se învață la curs. Din când în când, spune-ți părerea înainte să o întrebi pe a altora. S-ar putea să fie chiar cea bună.',
  },
  {
    id: 'exploratorul-nelinistit',
    trait: 'schimbare',
    pole: 'high',
    name: 'Exploratorul neliniștit',
    tagline: 'Are zece idei până la cafea și una terminată până la Crăciun',
    intro:
      'Unde alții văd un gard, tu cauți poarta. Te aprinzi repede și îi aprinzi și pe alții. Partea grea vine când trece noutatea și rămâne munca.',
    quote: 'E ușor să iubești o idee nouă. Se vede cât ții la ea abia când devine plictisitoare.',
    closing:
      'Ai curiozitate cât pentru trei oameni. Alege două lucruri, nu zece, și stai cu ele și după ce trece vraja. O să te surprindă cât de departe ajung.',
  },
  {
    id: 'paznicul-linistii',
    trait: 'schimbare',
    pole: 'low',
    name: 'Paznicul liniștii',
    tagline: 'Stâlpul casei, cu condiția să nu-l muți',
    intro:
      'Pe tine se poate conta. Știi unde e garanția de la frigider și ai o lanternă care chiar merge. Numai că uneori păzești și lucruri care s-au stricat demult.',
    quote: 'Portul e bun, dar nimeni nu-și ia barcă pentru port.',
    closing:
      'Ce ții tu în picioare nu e puțin lucru și nimeni nu-ți cere să dărâmi. Deschide doar geamul din când în când, să intre și altceva.',
  },
  {
    id: 'perfectionistul-nedormit',
    trait: 'ritm',
    pole: 'high',
    name: 'Perfecționistul nedormit',
    tagline: 'Aude aplauzele și se gândește la virgula lipsă',
    intro:
      'Faci treabă bună, de obicei mai bună decât ți s-a cerut. Apoi stai noaptea și te gândești la singurul lucru care n-a ieșit.',
    quote: 'Nimeni n-a ținut minte virgula. În afară de tine.',
    closing:
      'Nu coborî ștacheta, dacă ții la ea. Dar când ai trecut-o, bucură-te cinci minute înainte s-o ridici iar. Ai voie.',
  },
  {
    id: 'motanul-de-pe-calorifer',
    trait: 'ritm',
    pole: 'low',
    name: 'Motanul de pe calorifer',
    tagline: 'Se mișcă atunci când chiar trebuie și doarme foarte bine',
    intro:
      'Ai ritmul tău și nu-l negociezi. Te odihnești fără remușcări și nu faci o tragedie din orice. Termenele-limită te găsesc, de obicei, pe canapea.',
    quote: 'Cel mai bine se doarme după ce ai terminat.',
    closing:
      'Puțini oameni știu să se odihnească așa ca tine și n-ar trebui să renunți la asta. Începe doar cu o zi mai devreme lucrurile care contează. Caloriferul rămâne acolo.',
  },
  {
    id: 'sincerul-de-serviciu',
    trait: 'sinceritate',
    pole: 'high',
    name: 'Sincerul de serviciu',
    tagline: 'Spune ce gândesc toți, de obicei cu un minut prea devreme',
    intro:
      'Spui lucrurilor pe nume. Oamenii știu ce crezi, uneori chiar înainte să întrebe. Problema e că adevărul iese câteodată din tine mai repede decât grija.',
    quote: 'Adevărul ajunge mai departe când nu e aruncat.',
    closing:
      'Nu te apuca să-ți înghiți vorbele: e nevoie de ele. Verifică doar temperatura înainte să le servești. Lumea o să vină la tine după adevăr, în loc să se ferească de el.',
  },
  {
    id: 'mediatorul-obosit',
    trait: 'sinceritate',
    pole: 'low',
    name: 'Mediatorul obosit',
    tagline: 'Împacă pe toată lumea și rămâne cu durerea de cap',
    intro:
      'Simți o ceartă cu zece minute înainte să înceapă și știi ce să nu spui ca să n-o pornești. E liniște în jurul tău. În tine, mai puțin.',
    quote: 'Când tace mereu același om, nu se cheamă pace.',
    closing:
      'Tactul tău ține oamenii împreună. Numai că ei n-au cum să țină cont de ce nu știu. Spune și tu o dată ce te-a supărat, cât e încă mic. O să vezi că se poate și fără scandal.',
  },
  {
    id: 'cameleonul',
    trait: null,
    pole: null,
    name: 'Cameleonul',
    tagline: 'Depinde de zi, de om și de cât a dormit',
    intro:
      'Nu tragi tare în nicio direcție, și asta nu înseamnă că nu ai personalitate. Înseamnă că te porți într-un fel cu șeful, altfel cu mama și cu totul altfel cu vecinul de la trei. Uneori nici tu nu știi care variantă e cea adevărată.',
    quote: 'Să te potrivești oriunde e un talent. Să știi unde vrei să stai e altul.',
    closing:
      'Testul nu te-a putut pune într-un sertar, și poate nici n-ar trebui. Întreabă pe cineva care te știe de mult cum ești când nu te vede nimeni. E mai de încredere decât noi.',
  },
];
