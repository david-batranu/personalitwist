import type { FacetId, PitfallContent, Pole } from '../types/personality';

/** Ce încurcă la fiecare capăt al fiecărui detaliu, plus un exercițiu legat de o metodă studiată. */
export const PITFALLS: Record<FacetId, Record<Pole, PitfallContent>> = {
  sociabilitate: {
    high: {
      title: 'Te împarți la prea mulți',
      text: 'Ai patru invitații sâmbătă și ai zis „vin” la toate. Știi pe toată lumea, dar cu puțini ai vorbit de curând mai mult de zece minute. Iar când rămâi o seară fără oameni, pui mâna pe telefon înainte să te întrebi dacă aveai nevoie.',
      step: {
        title: 'O seară cu un singur om',
        plan: 'Dacă îți faci planuri pentru weekend, păstrează o seară pentru un singur om. Întreabă-l ceva la care nu se răspunde cu „bine”.',
        method: 'conversatii',
      },
    },
    low: {
      title: 'Te retragi prea ușor',
      text: 'Zici „poate vin” și știi din prima că nu vii. Fiecare refuz, luat separat, are sens. Adunate, îi învață pe ceilalți să nu te mai cheme. Îți e bine în liniște, doar că într-o zi o să vrei să suni pe cineva și s-ar putea să nu mai știi pe cine.',
      step: {
        title: 'Un mesaj din senin',
        plan: 'Dacă îți trece cineva prin minte, scrie-i pe loc un rând: „mi-am amintit de tine, ce mai faci?”.',
        method: 'mesaj',
      },
    },
  },
  initiativa: {
    high: {
      title: 'Conduci și când nu trebuie',
      text: 'Cineva povestește o problemă și tu ai făcut deja lista de pași. Nu ți-o ceruse. Într-un grup iei volanul din reflex, iar ceilalți se obișnuiesc să tacă, pentru că oricum hotărăști tu. Apoi te întrebi de ce nu mai vine nimeni cu idei.',
      step: {
        title: 'Vorbește la urmă',
        plan: 'Dacă se hotărăște ceva în grup, așteaptă să spună fiecare ceva și abia apoi zi ce crezi.',
        method: 'dacaAtunci',
      },
    },
    low: {
      title: 'Taci când ai ceva de zis',
      text: 'Ai avut ideea bună de la început. Ai zis-o în gând. După o jumătate de oră a spus-o altcineva, cu voce tare, și a primit laudele. În umbră e comod, dar acolo nu te vede nimeni, nici când ai dreptate.',
      step: {
        title: 'O părere cu voce tare',
        plan: 'Dacă ai o părere și simți că o înghiți, spune măcar prima frază. Merge și cu „poate greșesc, dar…” în față.',
        method: 'asertivitate',
      },
    },
  },
  ritm: {
    high: {
      title: 'Nu știi să stai',
      text: 'Răspunzi la mesaje pe scări și, când se anulează ceva, pui altceva în loc. Spui că n-ai timp, dar, dacă primești o oră liberă, o umpli în cinci minute. Ziua a fost plină. Cu ce anume, seara e mai greu de zis.',
      step: {
        title: 'O oră fără nimic',
        plan: 'Dacă se anulează ceva, nu pune altceva în loc. Lasă ora goală și telefonul în altă cameră.',
        method: 'desprindere',
      },
    },
    low: {
      title: 'O iei prea încet',
      text: '„Acuși mă ridic.” Ai spus asta la prânz. Ție îți e bine așa, dar ceilalți așteaptă la ușă, cu gecile pe ei. Unele lucruri trec pe lângă tine nu pentru că n-ai fi vrut, ci pentru că se terminau la ora cinci.',
      step: {
        title: 'Întâi ce nu așteaptă',
        plan: 'Dacă ți-ai terminat cafeaua, fă întâi lucrul care are oră fixă. Restul, în ritmul tău.',
        method: 'dacaAtunci',
      },
    },
  },
  empatie: {
    high: {
      title: 'Te lași la urmă',
      text: '„Nu-i nimic, mă descurc.” De câte ori ai zis asta luna asta? Te ocupi de problemele tuturor, iar ale tale stau la coadă. Cu timpul, ceilalți au învățat că, dacă așteaptă destul, rezolvi tu. Și rezolvi.',
      step: {
        title: 'Întâi „îți zic mâine”',
        plan: 'Dacă ți se cere ceva care îți ia timp, spune „mă uit și îți zic mâine”. E un răspuns complet.',
        method: 'asertivitate',
      },
    },
    low: {
      title: 'Pare că nu-ți pasă',
      text: 'Cineva îți povestește cu ochii în lacrimi ce a pățit, iar tu te uiți la ceas. Sau îi dai soluția în două cuvinte. Pentru tine, treaba e rezolvată. Omul, în schimb, pleacă de parcă ar fi vorbit cu un ghișeu.',
      step: {
        title: 'O întrebare în plus',
        plan: 'Dacă cineva îți spune că îi e greu, întreabă „și tu cum ești?” și ascultă până la capăt, fără soluții.',
        method: 'intreaba',
      },
    },
  },
  blandete: {
    high: {
      title: 'Taci și aduni',
      text: 'Te-a supărat ceva? „Nu, totul e în regulă.” Apoi răspunzi la mesaje cu „ok.” și aștepți să-și dea cineva seama. Nu-și dă. Eviți cearta de azi, dar o pui la păstrare, iar într-o joi iese toată din cauza unei farfurii nespălate.',
      step: {
        title: 'Spune-o cât e mică',
        plan: 'Dacă te-a deranjat ceva, spune-o în aceeași zi, într-o singură frază: „m-a supărat că…”.',
        method: 'asertivitate',
      },
    },
    low: {
      title: 'Dai cu barda',
      text: '„Eu spun lucrurilor pe nume.” De obicei, fraza asta vine imediat după ce s-a făcut liniște la masă. Adevărul îți iese din gură cu colțuri cu tot, iar dacă te-a atins cineva, i-o întorci cu dobândă. Omul rămâne cu tonul. Ce voiai să spui nu mai aude.',
      step: {
        title: 'Pe cine ajută?',
        plan: 'Dacă îți stă pe limbă ceva tăios, respiră rar de câteva ori și întreabă-te: îl ajută pe celălalt sau mă răcorește pe mine?',
        method: 'calmare',
      },
    },
  },
  incredere: {
    high: {
      title: 'Crezi prea ușor',
      text: 'I-ai împrumutat bani cuiva „până vineri”. N-a zis care vineri. Vezi ce e bun în oameni chiar și când ei fac eforturi să arate altceva și le dai a treia șansă fără să fi verificat ce au făcut cu primele două.',
      step: {
        title: 'O întrebare concretă',
        plan: 'Dacă ți se cer bani, timp sau o cheie, întreabă înainte să dai: până când și ce facem dacă nu iese?',
        method: 'dacaAtunci',
      },
    },
    low: {
      title: 'Cauți ce se ascunde',
      text: 'Cineva îți aduce o prăjitură și tu te întrebi ce vrea. Uneori chiar vrea ceva. De cele mai multe ori i-a ieșit prea mult aluat. Cu garda sus nu te păcălește nimeni, dar nici nu te poate îmbrățișa nimeni ca lumea.',
      step: {
        title: 'O șansă pe gratis',
        plan: 'Dacă te întrebi ce vrea cineva de la tine, pornește o dată de la ideea că vrea binele. Apoi uită-te la ce a făcut, nu la ce ai bănuit.',
        method: 'incredere',
      },
    },
  },
  ordine: {
    high: {
      title: 'Nu suporți haosul altora',
      text: 'Musafirii sunt încă pe canapea și tu aranjezi deja pernele. Știi unde e totul și te apucă ceva când nu pune cineva foarfeca la loc. E ordine, nimic de zis. Întrebarea e cine mai are curaj să se așeze.',
      step: {
        title: 'Lasă ceva nestrâns',
        plan: 'Dacă vezi un lucru lăsat aiurea, lasă-l acolo până mâine și vezi ce se întâmplă. De obicei, nimic.',
        method: 'dacaAtunci',
      },
    },
    low: {
      title: 'Îți tot cauți cheile',
      text: 'Cheile sunt în casă, asta e clar. La fel și buletinul, încărcătorul și factura scadentă ieri. Pierzi câte zece minute pe zi căutând ce ai pus „undeva la îndemână”. Iar cine locuiește cu tine dă peste lucruri, de obicei, cu talpa.',
      step: {
        title: 'Un loc pentru chei',
        plan: 'Dacă ai intrat în casă, pune cheile în același loc, înainte de orice altceva. Doar cheile. Restul poate rămâne cum e.',
        method: 'obicei',
      },
    },
  },
  disciplina: {
    high: {
      title: 'Treaba trece înaintea ta',
      text: '„Întâi termin, apoi mă odihnesc.” Numai că lista nu se termină niciodată, așa că odihna se tot mută pe săptămâna viitoare. Duci la capăt și lucruri care nu mai au rost, doar pentru că ți le-ai propus. Cine te așteaptă la cină a început să mănânce fără tine.',
      step: {
        title: 'Gata pe azi',
        plan: 'Dacă s-a făcut ora la care ai zis că te oprești, oprește-te, chiar dacă a mai rămas ceva. Notează doar de unde continui.',
        method: 'desprindere',
      },
    },
    low: {
      title: 'Lași totul pe ultima sută',
      text: 'Termenul e vineri, așa că luni faci ordine în sertare, marți te documentezi, iar joi noaptea bei cafea și promiți că e ultima oară. Dacă nu te zorește nimeni, mai poate aștepta. Treaba iese, de obicei. Doar că iese cu palpitații, ale tale și ale celor care depind de tine.',
      step: {
        title: 'Primele zece minute',
        plan: 'Dacă te prinzi că amâni, lucrează zece minute la lucrul ăla. Apoi ai voie să te oprești. De multe ori n-o să mai vrei.',
        method: 'amanare',
      },
    },
  },
  chibzuinta: {
    high: {
      title: 'Te gândești prea mult',
      text: 'Găsești atâtea motive pentru care n-o să meargă, încât nu mai începi. Apoi vine altcineva, cu jumătate din pregătirea ta și de două ori mai mult tupeu, și o face. Nu perfect, dar o face. Între timp, tu rescrii a patra oară un mesaj de trei rânduri.',
      step: {
        title: 'Hotărăște până diseară',
        plan: 'Dacă te întorci a treia oară la aceeași decizie, ia-o până diseară, cu ce știi acum.',
        method: 'dacaAtunci',
      },
    },
    low: {
      title: 'Te arunci și apoi vezi',
      text: 'Zici „mă bag” și abia în mașină te întrebi la ce te-ai băgat. Ai prin casă și dovezile: aparatul de făcut paste, hamacul, abonamentul la sală. Pe moment, totul pare o idee excelentă. Factura, în bani sau în nopți nedormite, vine mai târziu.',
      step: {
        title: 'Noaptea e un sfetnic bun',
        plan: 'Dacă un „da” te costă bani sau mai mult de o zi din viață, spune-l abia mâine dimineață.',
        method: 'dacaAtunci',
      },
    },
  },
  griji: {
    high: {
      title: 'Te frămânți din orice',
      text: '„Luni trebuie să vorbim”, scrie șeful vineri la cinci, și weekendul s-a dus. Era vorba de zilele tale de concediu. Îți faci griji pentru ce s-ar putea întâmpla, apoi pentru că îți faci prea multe griji. Multe dintre necazurile tale s-au întâmplat numai la tine în cap.',
      step: {
        title: 'Griji cu program',
        plan: 'Dacă te apucă o grijă peste zi, scrie-o și las-o pentru ora șase. Atunci stai cu toate un sfert de oră și scrie ce poți face mâine cu fiecare.',
        method: 'grija',
      },
    },
    low: {
      title: 'Nu te alarmezi la timp',
      text: '„Lasă, se rezolvă.” Mașina face un zgomot de trei săptămâni și tu dai radioul mai tare. Liniștea ta e bună, dar îi costă uneori pe ceilalți, care își fac griji și în locul tău. Unele lucruri chiar nu se rezolvă dacă le lași.',
      step: {
        title: 'Ia o grijă în serios',
        plan: 'Dacă te auzi zicând „lasă, se rezolvă”, alege pe loc ziua în care verifici dacă s-a rezolvat.',
        method: 'dacaAtunci',
      },
    },
  },
  nervi: {
    high: {
      title: 'Îți sare repede țandăra',
      text: 'Internetul merge greu, cineva mestecă tare și ai ridicat vocea înainte să te gândești dacă merită. Ție poate că îți trece repede. Celuilalt, nu. El o să țină minte tonul mult după ce tu ai uitat de la ce a pornit.',
      step: {
        title: 'Un minut pe hol',
        plan: 'Dacă simți că te apucă nervii, ieși un minut din cameră și respiră rar. Apoi spune același lucru cu jumătate de voce.',
        method: 'calmare',
      },
    },
    low: {
      title: 'Nu se vede unde ți-e limita',
      text: 'Ți-a luat cineva locul de parcare, apoi ideea, apoi concediul din august. Tu ai zis „nu-i nimic” de trei ori. Oamenii învață din asta: dacă nimic nu te supără, nimeni nu știe unde să se oprească.',
      step: {
        title: 'Spune „până aici”',
        plan: 'Dacă cineva întrece măsura, spune-i. Nu trebuie să te enervezi ca să fie adevărat.',
        method: 'asertivitate',
      },
    },
  },
  presiune: {
    high: {
      title: 'Te blochezi când e mult',
      text: 'Vin trei lucruri deodată, iar mintea ta face ca un calculator vechi: deschide toate ferestrele și se blochează. Te apuci de unul, te sperie al doilea, îl verifici pe al treilea. Seara ai oboseala de la zece lucruri și niciunul terminat.',
      step: {
        title: 'Fiecare treabă cu ziua ei',
        plan: 'Dacă s-au adunat prea multe treburi, scrie-le pe toate și pune lângă fiecare ziua în care te ocupi de ea. Apoi începe cu prima.',
        method: 'plan',
      },
    },
    low: {
      title: 'Duci mai mult decât trebuie',
      text: '„Am trecut prin mai rele.” Așa e. Dar, pentru că nu te plângi, lumea îți mai pune câte ceva în spate. Și, pentru că ție îți rămâne capul limpede, nu înțelegi mereu de ce alții intră în panică pentru atât de puțin. Pentru ei nu e puțin.',
      step: {
        title: 'Cere ajutor din timp',
        plan: 'Dacă îți vine să zici „mă descurc”, cere totuși cuiva un lucru mic.',
        method: 'ajutor',
      },
    },
  },
  curiozitate: {
    high: {
      title: 'Complici lucruri simple',
      text: 'Te-a întrebat cineva cât e ceasul și i-ai explicat fusul orar. Îți place atât de mult problema, încât uneori uiți că trebuia și rezolvată. Cât tu citeai al treilea articol despre cum se alege un aspirator, s-a mai pus un strat de praf.',
      step: {
        title: 'Răspunde într-o frază',
        plan: 'Dacă te întreabă cineva ceva, răspunde întâi într-o singură frază. Restul, doar dacă vrea.',
        method: 'dacaAtunci',
      },
    },
    low: {
      title: 'Sari peste explicații',
      text: 'Când cineva începe cu „teoretic vorbind”, tu ai ochii deja pe telefon. De cele mai multe ori nu pierzi nimic. Dar uneori fix acolo, în partea plictisitoare, era motivul pentru care lucrul ăla se tot strică.',
      step: {
        title: 'Explică-i cuiva',
        plan: 'Dacă se strică același lucru a doua oară, explică-i cuiva, pas cu pas, cum merge. Unde te încurci, acolo caută.',
        method: 'explica',
      },
    },
  },
  frumos: {
    high: {
      title: 'Alegi cu ochii',
      text: 'Ai cumpărat scaunul frumos. Nu stă nimeni pe el, pentru că nu se poate. Ce e urât te obosește mai tare decât recunoști: o lumină rece, un afiș, un cartier întreg. Iar cine nu vede ce vezi tu înțelege greu de ce ați întârziat din nou.',
      step: {
        title: 'Întâi la ce folosește',
        plan: 'Dacă îți face cu ochiul ceva din vitrină, spune cu voce tare când l-ai folosi. Dacă trebuie să te gândești mult, lasă-l acolo.',
        method: 'dacaAtunci',
      },
    },
    low: {
      title: 'Treci pe lângă frumos',
      text: 'Cineva îți arată un apus și tu întrebi unde ați parcat. Nu e o crimă. Dar când omul de lângă tine îți arată ceva frumos, de obicei nu-ți cere părerea despre nori. Îți cere să stai puțin cu el acolo.',
      step: {
        title: 'Un minut întreg',
        plan: 'Dacă cineva îți arată un cântec, o poză sau un loc, stai un minut cu el înainte să zici ceva.',
        method: 'savurare',
      },
    },
  },
  noutate: {
    high: {
      title: 'Te plictisește ce merge bine',
      text: 'Totul e în regulă, și tocmai asta te neliniștește. Schimbi ceva care mergea, doar pentru că de prea mult timp mergea la fel. Cine vrea să știe ce urmează abia ține pasul cu tine. Iar ideea nouă nu e mereu mai bună. Uneori e doar nouă.',
      step: {
        title: 'Așteaptă o lună',
        plan: 'Dacă îți vine să schimbi ceva care merge, notează ideea și uită-te la ea peste o lună. Dacă încă o vrei, schimbă.',
        method: 'dacaAtunci',
      },
    },
    low: {
      title: 'Nu-ți plac schimbările',
      text: 'S-a mutat întâlnirea cu o oră și ți s-a dus ziua. Rămâi la ce știi chiar și când nu mai e bine, pentru că măcar știi unde scârțâie. Iar când vine cineva cu ceva nou, zici „vedem”. Toată lumea știe deja că „vedem” înseamnă „nu”.',
      step: {
        title: 'O schimbare cât un deget',
        plan: 'Dacă te auzi zicând „ca de obicei”, alege o dată altceva: alt drum, altă cafenea, alt fel de mâncare. Nu trebuie să-ți placă.',
        method: 'dacaAtunci',
      },
    },
  },
};
