import type { ArchetypeDefinition } from '../types/personality';

/**
 * Câte un personaj pentru fiecare capăt al fiecărei trăsături mari. E o
 * etichetă de ținut minte, nu un diagnostic: îl primești pe cel al trăsăturii
 * care iese cel mai tare în evidență, deci textul vorbește numai despre ea.
 */
export const ARCHETYPES: ArchetypeDefinition[] = [
  {
    id: 'motorul-gastii',
    domain: 'extraversie',
    pole: 'high',
    name: 'Motorul găștii',
    tagline: 'Pornește primul și îi trage și pe ceilalți după el',
    intro:
      'Unde apari tu, se întâmplă ceva. Vorbești, propui, pui lucrurile în mișcare, iar tăcerile lungi le rezolvi personal. Doar că, la volum mare, îi acoperi uneori pe cei care aveau și ei ceva de zis.',
    quote: 'Cel mai greu lucru la o petrecere e să observi cine tace.',
    closing:
      'Energia asta e bună, păstreaz-o. Apasă doar din când în când pe pauză. În liniștea aia, de multe ori, spune cineva exact ce trebuia auzit.',
  },
  {
    id: 'observatorul-din-colt',
    domain: 'extraversie',
    pole: 'low',
    name: 'Observatorul din colț',
    tagline: 'Vede tot, spune puțin',
    intro:
      'Stai puțin mai la o parte, te uiți, asculți și pleci acasă cu o imagine mai clară decât cei care au vorbit toată seara. Numai că imaginea asta rămâne la tine.',
    quote: 'Oamenii nu citesc gânduri. Dacă ai unul bun, spune-l.',
    closing:
      'Nu trebuie să devii sufletul petrecerii. Ajunge să spui cu voce tare un sfert din ce observi. O să te surprindă câți așteptau să zică cineva asta.',
  },
  {
    id: 'numarul-de-urgenta',
    domain: 'agreabilitate',
    pole: 'high',
    name: 'Numărul de urgență',
    tagline: 'Îl sună toată lumea, dar nu-l întreabă nimeni ce mai face',
    intro:
      'Când cineva are o problemă, pe tine te caută. Asculți, ajuți, nu te grăbești, și abia după ce închizi telefonul îți amintești că aveai și tu una.',
    quote:
      'Un «nu» spus la timp ține o prietenie mai mult decât zece «da» spuse printre dinți.',
    closing:
      'Nu devii un om rău dacă refuzi ceva. Cine ține la tine o să țină și după. Iar cine nu, venea pentru servicii.',
  },
  {
    id: 'avocatul-diavolului',
    domain: 'agreabilitate',
    pole: 'low',
    name: 'Avocatul diavolului',
    tagline: 'Pune întrebarea care strică atmosfera și, uneori, salvează ziua',
    intro:
      'Nu crezi pe nimeni pe cuvânt, nu îndulcești și nu te înmoi repede. Când toată lumea dă din cap, tu întrebi ce nu se leagă. De multe ori chiar nu se leagă. Doar că oamenii țin minte mai ales cum ai întrebat.',
    quote: 'Poți să ai dreptate și să rămâi fără companie.',
    closing:
      'Lumea are nevoie de cineva care nu înghite orice. Dar dreptatea ta ajunge mai departe când omul din față simte că nu ești împotriva lui. Începe cu ce e bun. Durează trei secunde.',
  },
  {
    id: 'omul-cu-lista',
    domain: 'constiinciozitate',
    pole: 'high',
    name: 'Omul cu lista',
    tagline: 'A bifat tot și acum face altă listă',
    intro:
      'Ce zici că faci, faci. Pe tine se poate conta cum se contează pe trenurile din Elveția. Numai că, după ce bifezi tot, nu te oprești. Găsești tu încă ceva.',
    quote: 'Cele mai bune zile din viață rareori au fost pe listă.',
    closing:
      'Nu te lăsa de liste, că se dărâmă jumătate din lumea din jurul tău. Dar trece pe ele și câte un rând gol. Rândul gol e pentru tine.',
  },
  {
    id: 'maestrul-improvizatiei',
    domain: 'constiinciozitate',
    pole: 'low',
    name: 'Maestrul improvizației',
    tagline: 'Nu are plan, dar are o idee și încă douăzeci de minute',
    intro:
      'Unde alții se blochează pentru că nu scrie nicăieri ce urmează, tu încerci ceva și vezi. Talentul ăsta e adevărat. La fel și factura uitată, și noaptea dinaintea termenului.',
    quote: 'Improvizația iese cel mai bine când știi unde ai pus cheile.',
    closing:
      'Nu trebuie să te apuci de tabele. Alege trei lucruri care chiar contează și dă-le un loc și o oră. La restul, improvizează mai departe.',
  },
  {
    id: 'seismograful',
    domain: 'neliniste',
    pole: 'high',
    name: 'Seismograful',
    tagline: 'Simte cutremurul cu o zi înainte și încă două după',
    intro:
      'La tine ajunge tot: un ton ridicat, un mesaj prea scurt, o tăcere prea lungă. Știi că s-a supărat cineva înainte să afle și el. Prețul e că alarma rămâne pornită și în zilele în care nu se întâmplă nimic.',
    quote: 'Nu orice tremur e cutremur.',
    closing:
      'Nu e un defect din fabrică și nu se repară cu „nu te mai gândi”. Află ce îți dă volumul mai încet, un om, o plimbare, o noapte dormită, și folosește-l înainte să ai mare nevoie.',
  },
  {
    id: 'paratrasnetul',
    domain: 'neliniste',
    pole: 'low',
    name: 'Paratrăsnetul',
    tagline: 'Fulgeră, tună, iar el își termină supa',
    intro:
      'Când toată lumea ridică vocea, tu o cobori. Nu te aprinzi din orice, nu te perpelești nopțile și, la necaz, întrebi ce e de făcut. Pe furtună, oamenii se adună lângă tine. Doar că uită să te întrebe dacă te-a lovit și pe tine.',
    quote: 'Și paratrăsnetul trebuie verificat din când în când.',
    closing:
      'Calmul tău îi ține pe picioare și pe alții. Spune totuși cu voce tare când ceva te atinge. Altfel, lumea o să creadă că nu te atinge nimic.',
  },
  {
    id: 'exploratorul-fara-astampar',
    domain: 'deschidere',
    pole: 'high',
    name: 'Exploratorul fără astâmpăr',
    tagline: 'Are zece idei până la cafea și încă zece după',
    intro:
      'Unde alții văd un gard, tu cauți poarta. Te iei după o întrebare și te întorci peste trei ore, cu încă patru. Partea grea e ziua obișnuită, aia în care nu e nimic de descoperit.',
    quote:
      'E ușor să iubești o idee nouă. Se vede cât ții la ea abia când devine plictisitoare.',
    closing:
      'Ai curiozitate cât pentru trei oameni. Las-o o după-amiază să se uite și la ce ai deja. S-ar putea să fie mai multe de descoperit acolo decât crezi.',
  },
  {
    id: 'paznicul-linistii',
    domain: 'deschidere',
    pole: 'low',
    name: 'Paznicul liniștii',
    tagline: 'Stâlpul casei, cu condiția să nu-l muți',
    intro:
      'Știi ce-ți place și nu simți nevoia să schimbi ce merge. Vrei lucruri clare și verificate, fără teorii. Numai că uneori păzești și lucruri care s-au stricat demult.',
    quote: 'Portul e bun, dar nimeni nu-și ia barcă pentru port.',
    closing:
      'Ce ții tu în picioare nu e puțin lucru și nimeni nu-ți cere să dărâmi. Deschide doar puțin geamul, să intre și altceva.',
  },
  {
    id: 'cameleonul',
    domain: null,
    pole: null,
    name: 'Cameleonul',
    tagline: 'Depinde de zi, de om și de cât a dormit',
    intro:
      'Nu tragi tare în nicio direcție, și asta nu înseamnă că nu ai personalitate. Înseamnă că te porți într-un fel cu șeful, altfel cu mama și cu totul altfel cu vecinul de la trei. Uneori nici tu nu știi care variantă e cea adevărată.',
    quote:
      'Să te potrivești oriunde e un talent. Să știi unde vrei să stai e altul.',
    closing:
      'Testul nu te-a putut pune într-un sertar, și poate nici n-ar trebui. Întreabă pe cineva care te știe de mult cum ești când nu te vede nimeni. E mai de încredere decât noi.',
  },
];
