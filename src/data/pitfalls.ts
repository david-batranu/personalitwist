import type { PitfallContent, Pole, TraitId } from '../types/personality';

/** Ce încurcă la fiecare capăt al fiecărei trăsături, plus un exercițiu și o întrebare. */
export const PITFALLS: Record<TraitId, Record<Pole, PitfallContent>> = {
  gandire: {
    high: {
      title: 'Te gândești prea mult',
      text: 'Găsești atâtea motive pentru care n-o să meargă, încât nu mai începi. Apoi vine altcineva, cu jumătate din mintea ta și de două ori mai mult tupeu, și o face. Nu perfect, dar o face. Iar când te hotărăști și tu, în sfârșit, stai noaptea și te întrebi dacă nu era mai bună cealaltă variantă.',
      step: {
        title: 'Hotărăște până diseară',
        description:
          'Alege o decizie de mărime medie și ia-o azi, cu ce știi acum. Fără încă o rundă de păreri de pe internet.',
        frequency: 'O dată pe săptămână',
      },
      prompt: {
        question: 'Ce decizie amâni de mai mult de o lună?',
        hint: 'Ce informație îți lipsește cu adevărat? Dacă nu găsești niciuna, e și ăsta un răspuns.',
      },
    },
    low: {
      title: 'Te arunci și apoi vezi',
      text: 'Zici „mă bag” și abia în mașină te întrebi la ce te-ai băgat. Ai prin casă și dovezile: aparatul de făcut paste, hamacul, abonamentul la sală. Pe moment, totul pare o idee excelentă. Factura, în bani sau în nopți nedormite, vine mai târziu.',
      step: {
        title: 'Noaptea e un sfetnic bun',
        description:
          'Orice „da” care te costă bani sau mai mult de o zi din viață așteaptă până dimineața.',
        frequency: 'De câte ori îți vine să te arunci',
      },
      prompt: {
        question: 'Care e ultimul lucru în care te-ai băgat prea repede?',
        hint: 'Ce întrebare ți-ar fi prins bine înainte?',
      },
    },
  },
  oameni: {
    high: {
      title: 'Te lași la urmă',
      text: '„Nu-i nimic, mă descurc.” De câte ori ai zis asta luna asta? Spui „da” cu gura și „nu” cu tot restul corpului. Te ocupi de problemele tuturor, iar ale tale stau la coadă. Cu timpul, ceilalți au învățat că, dacă așteaptă destul, rezolvi tu.',
      step: {
        title: 'Întâi „îți zic mâine”',
        description:
          'Când ți se cere ceva care îți ia timp, nu răspunde pe loc. „Mă uit și îți zic mâine” e un răspuns complet.',
        frequency: 'De câte ori ți se cere ceva',
      },
      prompt: {
        question: 'Cui i-ai zis „da” de curând, deși voiai să zici „nu”?',
        hint: 'Ce te-a oprit? Scrie primul lucru care îți vine.',
      },
    },
    low: {
      title: 'Nu spui că îți pasă',
      text: 'Cineva îți povestește cu ochii în lacrimi ce a pățit, iar tu îi faci o analiză. Corectă, de altfel. Ții la oameni, dar asta știi doar tu: lor le-ai spus ultima dată acum vreo trei ani. Din afară, grija ta seamănă foarte bine cu nepăsarea.',
      step: {
        title: 'Spune un lucru bun cuiva',
        description:
          'Alege un om și spune-i ce îți place la el. „Se subînțelege” nu se subînțelege.',
        frequency: 'O dată pe săptămână',
      },
      prompt: {
        question: 'Cine crede că nu-ți pasă, deși îți pasă?',
        hint: 'Ce i-ai putea scrie chiar azi, într-un rând?',
      },
    },
  },
  independenta: {
    high: {
      title: 'Nu ceri ajutor',
      text: 'Cari canapeaua pe scări și, când te întreabă cineva dacă ai nevoie de o mână de ajutor, zici „nu, e ușoară”. Suni pe cineva abia când nu mai ai încotro. Iar dacă lași o treabă altcuiva, stai cu ochii pe ea și la final o mai aranjezi puțin. Apoi te miri că le duci pe toate în spate.',
      step: {
        title: 'Cere ajutor din timp',
        description:
          'Roagă pe cineva să te ajute cât încă te descurci, nu când ai ajuns la capătul puterilor. Se pune și dacă e un lucru mărunt.',
        frequency: 'O dată pe săptămână',
      },
      prompt: {
        question: 'Când ai refuzat ultima dată un ajutor care ți-ar fi prins bine?',
        hint: 'Ce ți-a fost teamă că se întâmplă dacă accepți?',
      },
    },
    low: {
      title: 'Aștepți aprobare',
      text: 'Îți place bluza până când zice cineva „hm”. O singură sprânceană ridicată ajunge ca să crezi că greșești tu. Așa că mai întrebi un om, și încă unul, până când decizia nu mai e a ta, ci a grupului. Iar grupul nici măcar nu trebuie să trăiască cu ea.',
      step: {
        title: 'O decizie fără sondaj',
        description:
          'Alege ceva mic, un film, o bluză, o ieșire la munte, și hotărăște fără să întrebi pe nimeni.',
        frequency: 'De două ori pe săptămână',
      },
      prompt: {
        question: 'Ce ai alege dacă n-ar afla nimeni ce ai ales?',
        hint: 'Scrie răspunsul înainte să te gândești ce ar zice lumea.',
      },
    },
  },
  schimbare: {
    high: {
      title: 'Începi și nu termini',
      text: 'Undeva în casă există o chitară, un curs online oprit la lecția trei și un caiet cu două pagini scrise. Toate au fost, pe rând, „de data asta e pe bune”. Când începe partea plictisitoare, apare brusc o idee mai bună. De multe ori nu e mai bună. E doar nouă.',
      step: {
        title: 'Maximum două deodată',
        description:
          'Nu începe nimic nou până nu termini sau nu închizi definitiv ceva vechi. „Lasă că revin eu” nu se pune.',
        frequency: 'Verifică o dată pe lună',
      },
      prompt: {
        question: 'Ce lucru neterminat îți stă pe cap de cel mai mult timp?',
        hint: 'Îl termini sau îl lași? Amândouă sunt răspunsuri bune.',
      },
    },
    low: {
      title: 'Nu-ți place să schimbi',
      text: 'S-a mutat întâlnirea cu o oră și ți s-a dus ziua. Telefonul vechi „merge foarte bine”, deși îl ții legat cu elastic. Rămâi la ce știi chiar și când nu mai e bine, pentru că măcar știi unde scârțâie. Iar când vine cineva cu ceva nou, zici „vedem”. Toată lumea știe deja că „vedem” înseamnă „nu”.',
      step: {
        title: 'O schimbare cât un deget',
        description:
          'Fă un lucru altfel decât de obicei: alt drum, altă cafenea, alt fel de mâncare. Nu trebuie să-ți placă.',
        frequency: 'O dată pe săptămână',
      },
      prompt: {
        question: 'Ce păstrezi în viața ta mai mult din obișnuință decât din drag?',
        hint: 'Primul răspuns, înainte să găsești o explicație.',
      },
    },
  },
  ritm: {
    high: {
      title: 'Te cerți pentru orice',
      text: 'Nouă oameni ți-au zis bravo. Al zecelea a zis „e ok” și pe el îl ai în cap de trei zile. Pentru o greșeală mică te pedepsești cum n-ai pedepsi pe nimeni altcineva. Nici odihna nu-ți iese: te așezi pe canapea și în cinci minute te apucă vinovăția.',
      step: {
        title: 'Vorbește-ți ca unui coleg',
        description:
          'Când greșești, scrie observația exact cum i-ai spune-o cuiva pe care îl respecți. Apoi citește-o și mergi mai departe.',
        frequency: 'Când începi să te cerți',
      },
      prompt: {
        question: 'A cui e vocea care îți zice că nu e destul?',
        hint: 'Mai are dreptate azi?',
      },
    },
    low: {
      title: 'Lași pe ultima sută',
      text: 'Termenul e vineri, așa că luni faci ordine în sertare, marți te documentezi, iar joi noaptea bei cafea și promiți că e ultima oară. Dacă nu te zorește nimeni, mai poate aștepta. Treaba iese, de obicei. Doar că iese cu palpitații, ale tale și ale celor care depind de tine.',
      step: {
        title: 'Primele zece minute',
        description:
          'Alege lucrul pe care îl tot amâni și lucrează la el zece minute. Apoi ai voie să te oprești. De multe ori n-o să mai vrei.',
        frequency: 'De trei ori pe săptămână',
      },
      prompt: {
        question: 'Ce amâni chiar acum, în timp ce citești asta?',
        hint: 'E greu, e plictisitor sau nu știi de unde să începi?',
      },
    },
  },
  sinceritate: {
    high: {
      title: 'Tai în carne vie',
      text: '„Eu spun lucrurilor pe nume.” De obicei, fraza asta vine imediat după ce s-a făcut liniște la masă. Nu vrei să rănești pe nimeni, dar adevărul îți iese din gură cu colțuri cu tot, iar la nervi vine și cu o ironie. Omul rămâne cu tonul. Ce voiai să spui nu mai aude.',
      step: {
        title: 'Pe cine ajută?',
        description:
          'Înainte să spui ceva greu, întreabă-te: îl ajută pe celălalt sau mă răcorește pe mine? Dacă e a doua, mai așteaptă o oră.',
        frequency: 'Când îți stă pe limbă',
      },
      prompt: {
        question: 'Cine s-a supărat pe tine într-o discuție în care aveai dreptate?',
        hint: 'Ce ai fi putut spune la fel de adevărat, dar altfel?',
      },
    },
    low: {
      title: 'Taci și aduni',
      text: 'Te-a supărat ceva? „Nu, totul e în regulă.” Apoi răspunzi la mesaje cu „ok.” și aștepți să-și dea cineva seama. Nu-și dă. Ții contabilitatea în cap, cine, când și cât, până într-o joi, când izbucnești din cauza unei farfurii nespălate.',
      step: {
        title: 'Spune-o cât e mică',
        description:
          'Când te deranjează ceva, zi-o în aceeași zi, într-o singură frază: „m-a supărat că…”.',
        frequency: 'Când zici „e în regulă” și nu e',
      },
      prompt: {
        question: 'Ce discuție tot amâni ca să nu strici atmosfera?',
        hint: 'Cum ar suna în două fraze, fără reproșuri?',
      },
    },
  },
};
