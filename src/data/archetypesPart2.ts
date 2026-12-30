import type { ArchetypeDefinition } from '../types/personality';

export const ARCHETYPES_PART_2: ArchetypeDefinition[] = [
  {
    id: 'paznicul-linistii',
    name: 'Paznicul liniștii',
    tagline: 'Loial și stabil în furtună, refractar la schimbare, ancorat în concret',
    shortSummary:
      'Oferi temeiul de care oamenii au nevoie ca să respire ușurați, dar uneori confunzi siguranța cu stagnarea.',
    axisProfile: {
      claritate: 70,
      empatie: 72,
      autonomie: 58,
      adaptabilitate: 42,
      intensitate: 56,
      autenticitate: 68,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Loialitate rară',
        'Răbdare constantă',
        'Simț practic',
        'Stabilitate în criză',
      ],
      narrative:
        'Într-o lume grăbită și zgomotoasă, tu ești omul pe care se poate clădi. Nu îți schimbi promisiunile după cum bate vântul, ai grijă de detalii și rămâi prezent atunci când alții se plictisesc și pleacă.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Consecvență și încredere câștigată în timp',
      metrics: [
        {
          id: 'l1',
          label: 'Stabilitate emoțională',
          weights: { intensitate: 0.4, adaptabilitate: 0.2, empatie: 0.4 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Fiabilitate practică',
          weights: { claritate: 0.45, autenticitate: 0.35, autonomie: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Loialitate în relații',
          weights: { empatie: 0.5, autenticitate: 0.35, claritate: 0.15 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Datorită ție sistemele funcționează și lunea dimineață, nu doar în prezentări. Ții minte istoricul deciziilor, previi haosul inutil și oferi calitate constantă fără dramatism.',
        inRelatii:
          'Cei apropiați știu că nu dispari la primul obstacol. Îți exprimi afecțiunea prin prezență constantă, grijă concretă și respectarea cuvântului dat.',
        subPresiune:
          'Nu te lași prins de panică gratuită. Păstrezi ritmul, revii la lucrurile verificate și îi ajuți pe ceilalți să își recapete picioarele pe pământ.',
        superputereAscunsa:
          'Constanța ta discretă bate talentul haotic pe termen lung. Oamenii nu realizează cât de mult contezi până când nu mai ești acolo.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Rezistență la nou',
        'Atașament față de confort',
        'Încăpățânare tăcută',
        'Frică de risc',
      ],
      narrative:
        'Când schimbarea vine neinvitată, devii rigid și defensiv. Rămâi uneori prea mult în situații, obiceiuri sau relații depășite doar pentru că îți sunt familiare și îți dau iluzia controlului.',
      calloutLabel: 'Risc major',
      calloutText: 'Păstrarea stabilității cu prețul propriei evoluții',
      metrics: [
        {
          id: 's1',
          label: 'Rezistență la schimbare',
          weights: { adaptabilitate: 0.6, autonomie: 0.25, claritate: 0.15 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Prudență excesivă',
          weights: { intensitate: 0.4, adaptabilitate: 0.4, autonomie: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Nemulțumire ascunsă',
          weights: { autenticitate: 0.45, empatie: 0.35, adaptabilitate: 0.2 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Aștepți momentul perfect de siguranță ca să faci o mutare importantă, dar viața rareori oferă garanții 100%. Astfel, ratezi oportunități bune nu din lipsă de capacitate, ci din amânare comodă.',
        ceNuVreiSaAuzi:
          'Familiarul nu este automat sănătos. Câteodată apeși frâna spunând că „așa e mai realist”, când de fapt îți este teamă că nu vei mai stăpâni regulile jocului.',
        declansatoriStres:
          'Te consumă schimbările bruște, improvizațiile făcute pe genunchi și oamenii care răstoarnă planul stabilit fără să întrebe.',
        mecanismeAparare:
          'În loc să te opui deschis, spui „vedem” și încetinești schimbarea din umbră. Încăpățânarea devine tăcută și greu de negociat.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Ancorat în concret',
        'Prudență constructivă',
        'Ritm echilibrat',
        'Grijă măsurată',
      ],
      narrative:
        'Nu ești împietrit în trecut. Pur și simplu ceri ca o schimbare să aibă sens și dovezi înainte să arunci pe fereastră ce merge deja bine — o calitate rară într-o cultură obsedată de noutate.',
      calloutLabel: 'Realitate',
      calloutText: 'Înaintezi sigur atunci când vezi concret următorul pas',
      metrics: [
        {
          id: 'm1',
          label: 'Realism aplicat',
          weights: { claritate: 0.45, adaptabilitate: 0.3, autonomie: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Echilibru și măsură',
          weights: { intensitate: 0.4, empatie: 0.35, adaptabilitate: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Integritate cotidiană',
          weights: { autenticitate: 0.5, empatie: 0.3, claritate: 0.2 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Protejezi pacea ca să îți fie bine, dar uneori tocmai evitarea micilor schimbări duce la crize mult mai mari mai târziu.',
        compromisulCotidian:
          'Îți place să testezi lucrurile noi pe scară mică: păstrezi fundația, dar îți dai voie să actualizezi detaliile.',
        undeFunctioneziCelMaiBine:
          'Acolo unde experiența și loialitatea sunt valorizate, iar schimbările sunt explicate clar și implementate în etape.',
        sfatPragmatic:
          'Programează schimbări mici și controlate cât e încă liniște. Când exersezi adaptarea fără panică, schimbările mari nu te mai prind nepregătit.',
      },
    },
    conclusionQuote:
      'Un port sigur nu este făcut ca barca să nu mai iasă în larg, ci ca să poată pleca fără frică.',
    conclusionPersonal:
      'Stabilitatea ta este rară și valoroasă. Păstrează-ți temelia, dar deschide o fereastră mică către risc — acolo te așteaptă creșterea care nu vine din rutină.',
    integrationSteps: [
      {
        id: 'pl-1',
        title: 'Un mic experiment săptămânal',
        description:
          'Schimbă intenționat o rutină minoră — un drum nou, o metodă de lucru diferită sau o conversație cu cineva nou.',
        frequency: 'Săptămânal',
        target: 'shadow',
      },
      {
        id: 'pl-2',
        title: 'Separă riscul real de disconfort',
        description:
          'Când refuzi o oportunitate, scrie pe hârtie două coloane: ce poate merge prost concret și ce e doar neobișnuit.',
        frequency: 'La fiecare decizie importantă',
        target: 'moderate',
      },
      {
        id: 'pl-3',
        title: 'Exprimă obiecția cu voce tare',
        description:
          'În loc să încetinești o schimbare în tăcere, spune clar ce îți lipsește ca să o susții cu încredere.',
        frequency: 'De câte ori e cazul',
        target: 'shadow',
      },
      {
        id: 'pl-4',
        title: 'Valorizează o idee imperfectă a altcuiva',
        description:
          'Încearcă măcar o săptămână o propunere venită din afară înainte să decizi că metoda veche era mai bună.',
        frequency: 'Lunar',
        target: 'light',
      },
      {
        id: 'pl-5',
        title: 'Audit de confort o dată pe trimestru',
        description:
          'Întreabă-te ce menții în viața ta doar din obișnuință și ce merită păstrat cu adevărat.',
        frequency: 'Trimestrial',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'pl-r1',
        question: 'Unde ții de un obicei sau o situație mai mult din frică de schimbare decât din bucurie sau sens?',
        hint: 'Încearcă să nu te grăbești cu justificarea practică.',
      },
      {
        id: 'pl-r2',
        question: 'Ce schimbare din trecut te-a speriat inițial, dar ți-a făcut bine pe termen lung?',
        hint: 'Folosește-o ca dovadă reală că te poți adapta.',
      },
      {
        id: 'pl-r3',
        question: 'Care este cel mai mic pas curajos pe care îl tot amâni de câteva luni?',
        hint: 'Cum l-ai putea testa fără să arunci în aer stabilitatea ta?',
      },
    ],
  },

  {
    id: 'lucidul-distant',
    name: 'Lucidul distant',
    tagline: 'Clar și obiectiv în analiză, greu de atins emoțional, corect în relații',
    shortSummary:
      'Gândești curat și nu te lași ușor dus de val, dar distanța care îți protejează mintea te poate ține prea departe de oameni.',
    axisProfile: {
      claritate: 88,
      empatie: 44,
      autonomie: 82,
      adaptabilitate: 60,
      intensitate: 50,
      autenticitate: 76,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Obiectivitate rară',
        'Calm analitic',
        'Corectitudine',
        'Gândire independentă',
      ],
      narrative:
        'Reușești să rămâi drept și clar chiar în mijlocul furtunilor emoționale. Nu te lași manipulat de drame, cauți adevărul dincolo de aparențe și iei decizii curate pe care alții le admiră în secret.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Judecată limpede și independență intelectuală',
      metrics: [
        {
          id: 'l1',
          label: 'Claritate analitică',
          weights: { claritate: 0.65, autonomie: 0.2, autenticitate: 0.15 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Corectitudine obiectivă',
          weights: { autenticitate: 0.5, claritate: 0.35, empatie: 0.15 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Stăpânire de sine',
          weights: { autonomie: 0.45, intensitate: 0.3, adaptabilitate: 0.25 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Ești omul care vede eroarea logică ascunsă în pagina douăzeci. Nu te emoționează presiunile de moment și îți păstrezi verticalitatea când discuția se duce în orgolii.',
        inRelatii:
          'Nu minți frumos și nu joci teatru. Oferi respect real, spațiu și loialitate liniștită, iar atunci când spui că apreciezi pe cineva, se știe că o gândești cu adevărat.',
        subPresiune:
          'Panica nu te prinde ușor. Reduci zgomotul, cauți faptele verificabile și îți păstrezi tonul egal, ceea ce stabilizează și încăperea din jur.',
        superputereAscunsa:
          'Poți face un pas în spate și să te uiți și la propriile idei cu aceeași obiectivitate cu care le evaluezi pe ale altora.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Răceală defensivă',
        'Supraraționalizare',
        'Autosuficiență',
        'Distanță în intimitate',
      ],
      narrative:
        'Folosești logica ca să traduci — sau să eviți — emoțiile incomode. Chiar și când îți pasă profund, pari distant sau greu de citit, iar cei apropiați pot ajunge să creadă că nu ai nevoie de ei deloc.',
      calloutLabel: 'Risc major',
      calloutText: 'Deconectare emoțională mascată în rațiune',
      metrics: [
        {
          id: 's1',
          label: 'Detașare excesivă',
          weights: { empatie: 0.55, autonomie: 0.3, autenticitate: 0.15 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Blocaj prin analiză',
          weights: { claritate: 0.5, adaptabilitate: 0.3, intensitate: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Rezervă afectivă',
          weights: { empatie: 0.45, autonomie: 0.35, intensitate: 0.2 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Încercând să înțelegi perfect ce simți înainte să vorbești, pierzi exact clipa în care oamenii aveau nevoie de prezența ta caldă, nu de o analiză precisă.',
        ceNuVreiSaAuzi:
          'Faptul că o emoție nu e „logică” nu o face ireală — nici pe cea a celorlalți, nici pe a ta. Răceala constantă nu te face invulnerabil; doar te lasă singur exact când contează.',
        declansatoriStres:
          'Te obosesc rapid reacțiile teatrale, presiunea de a răspunde emoțional pe loc și conversațiile lipsite de substanță.',
        mecanismeAparare:
          'Te refugiezi în date, concepte și tăcere. Îți spui că „nu merită drama”, dar uneori eviți de fapt o conversație umană absolut necesară.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Onestitate calmă',
        'Respect pentru spațiu',
        'Discernământ practic',
        'Echilibru între minte și gest',
      ],
      narrative:
        'Nu ești un robot rece și nici un mizantrop. Când te simți în siguranță, ai un umor sec excelent, loialitate profundă și o capacitate reală de a fi prezent — doar că o exprimi mai discret.',
      calloutLabel: 'Realitate',
      calloutText: 'Oamenii te citesc mai bine decât crezi când spui un cuvânt cald la timp',
      metrics: [
        {
          id: 'm1',
          label: 'Claritate cu măsură',
          weights: { claritate: 0.5, adaptabilitate: 0.3, autenticitate: 0.2 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Autonomie echilibrată',
          weights: { autonomie: 0.45, empatie: 0.3, intensitate: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Prezență corectă',
          weights: { autenticitate: 0.45, empatie: 0.35, claritate: 0.2 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Prețuiești intimitatea autentică, dar îi ții pe oameni la ușă suficient de mult încât doar cei foarte răbdători ajung să vadă ce se află dincolo.',
        compromisulCotidian:
          'Recunoști valoarea convențiilor și a gesturilor simple de căldură chiar și când ți se par mici — fiindcă știi că ele construiesc puntea.',
        undeFunctioneziCelMaiBine:
          'În relații și echipe mature, care apreciază precizia, nu cer spectacol emoțional și îți dau spațiu să gândești înainte de a răspunde.',
        sfatPragmatic:
          'Când cineva îți împărtășește ceva greu, amână soluția logică pentru cinci minute. O simplă confirmare — „înțeleg de ce doare” — valorează mai mult decât planul perfect.',
      },
    },
    conclusionQuote:
      'Mintea lucidă îți arată harta; căldura umană este cea care îți face călătoria să merite.',
    conclusionPersonal:
      'Claritatea ta e impecabilă. Un singur gest mic de apropiere rostit la timp face să se vadă tot respectul și grija pe care deja le porți în interior.',
    integrationSteps: [
      {
        id: 'ld-1',
        title: 'Validează înainte să rezolvi',
        description:
          'În discuțiile personale, ascultă cinci minute fără să oferi soluții logice și reflectă doar ce a simțit celălalt.',
        frequency: 'De 2 ori pe săptămână',
        target: 'shadow',
      },
      {
        id: 'ld-2',
        title: 'Numește o emoție pe zi',
        description:
          'La finalul zilei, descrie într-o propoziție scurtă ce ai simțit — nu doar ce ai gândit sau analizat.',
        frequency: 'Zilnic',
        target: 'moderate',
      },
      {
        id: 'ld-3',
        title: 'Apreciere exprimată direct',
        description:
          'Spune cuiva apropiat ce apreciezi concret la el, fără să presupui că „se subînțelege”.',
        frequency: 'O dată pe săptămână',
        target: 'light',
      },
      {
        id: 'ld-4',
        title: 'O decizie rapidă cu 70% date',
        description:
          'Alege o decizie medie și ia-o în maximum o zi, fără să deschizi încă o rundă de analiză.',
        frequency: 'Săptămânal',
        target: 'shadow',
      },
      {
        id: 'ld-5',
        title: 'Timp neprogramat cu un om drag',
        description:
          'Ieși la o plimbare sau o cafea fără agendă, fără subiect de rezolvat și fără grabă.',
        frequency: 'De 2 ori pe lună',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'ld-r1',
        question: 'Pe cine ai lăsat să ghicească ce simți pentru că ți s-a părut incomod să o spui simplu?',
        hint: 'Ce ar costa o propoziție sinceră spusă astăzi?',
      },
      {
        id: 'ld-r2',
        question: 'Ce emoție îți e cel mai ușor să transformi rapid într-un argument rațional?',
        hint: 'Furia, dezamăgirea, oboseala sau nevoia de apropiere?',
      },
      {
        id: 'ld-r3',
        question: 'Cum arată relația ideală în care te simți simultan liber să gândești și aproape de cineva?',
        hint: 'Descrie două obiceiuri concrete.',
      },
    ],
  },

  {
    id: 'perfectionistul-tacut',
    name: 'Perfecționistul tăcut',
    tagline: 'Impecabil în detalii, nemilos cu sine, constant în rezultate',
    shortSummary:
      'Nu faci zgomot ca să ieși în evidență, dar îți impui singur un standard atât de înalt încât rar îți dai voie să te bucuri de ce construiești.',
    axisProfile: {
      claritate: 82,
      empatie: 60,
      autonomie: 70,
      adaptabilitate: 48,
      intensitate: 86,
      autenticitate: 70,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Atenție la detalii',
        'Disciplină tăcută',
        'Calitate constantă',
        'Responsabilitate reală',
      ],
      narrative:
        'Munca ta vorbește singură. Ești meticulos, serios și nu pasezi mai departe un lucru în care nu crezi. Oamenii știu că atunci când un proiect trece prin mâinile tale, detaliile ascunse sunt deja prinse și rezolvate.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Rigoare constantă fără nevoia de spectacol',
      metrics: [
        {
          id: 'l1',
          label: 'Precizie și calitate',
          weights: { claritate: 0.5, intensitate: 0.35, autonomie: 0.15 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Disciplină interioară',
          weights: { intensitate: 0.5, autonomie: 0.3, autenticitate: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Simțul datoriei',
          weights: { autenticitate: 0.45, empatie: 0.3, claritate: 0.25 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Ridici nivelul întregii echipe prin simplul exemplu. Observi micile inconsecvențe care strică rezultatul final și repari fără să aștepți medalii.',
        inRelatii:
          'Îți pasă profund să nu dezamăgești oamenii dragi. Ești grijuliu, serios cu promisiunile și mereu atent să faci lucrurile cum trebuie.',
        subPresiune:
          'Te aduni în interior și tragi și mai tare. Chiar când energia îți scade, găsești disciplină să duci treaba la bun sfârșit.',
        superputereAscunsa:
          'Poți transforma o idee brută într-un rezultat lustruit, stabil și demn de încredere.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Autocritică severă',
        'Frică de greșeală',
        'Suprasolicitare tăcută',
        'Blocaj la finalizare',
      ],
      narrative:
        'Standardele pe care le ții cu atâta grijă se întorc cel mai des împotriva ta. Te pedepsești disproporționat pentru mici scăpări, ascunzi oboseala și muncești în exces doar ca să nu te simți vreodată prins pe picior greșit.',
      calloutLabel: 'Risc major',
      calloutText: 'Uzură tăcută din exigență excesivă față de sine',
      metrics: [
        {
          id: 's1',
          label: 'Presiune interioară constantă',
          weights: { intensitate: 0.6, claritate: 0.25, autonomie: 0.15 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Teama de imperfecțiune',
          weights: { adaptabilitate: 0.45, claritate: 0.35, intensitate: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Dificultate în a cere sprijin',
          weights: { autonomie: 0.45, empatie: 0.3, autenticitate: 0.25 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Amâni să publici sau să închei lucruri foarte bune pentru că mai vezi un detaliu de 2% care te deranjează. Perfecționismul tău nu te ridică mereu — uneori doar îți amână viața.',
        ceNuVreiSaAuzi:
          'O mică greșeală nu îți șterge competența și nici valoarea. Nimeni nu ține evidența scăpărilor tale atât de nemilos cum o ții chiar tu.',
        declansatoriStres:
          'Te apasă termenele nerealiste, feedbackul neclar și momentele în care ești expus fără să te fi pregătit complet.',
        mecanismeAparare:
          'Suprapregătești, refaci de două ori pe ascuns și spui că „mai am puțin”, mascând teama că rezultatul ar putea fi criticat.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Muncă așezată',
        'Pragmatism în detalii',
        'Modestie realistă',
        'Respect față de calitate',
      ],
      narrative:
        'În afara vârfurilor de presiune, ești mult mai rezonabil decât crezi. Știi să faci diferența între un detaliu care chiar contează și o finisare de dragul orgoliului.',
      calloutLabel: 'Realitate',
      calloutText: 'O calitate excelentă sustenabilă bate perfecțiunea epuizantă',
      metrics: [
        {
          id: 'm1',
          label: 'Discernământ asupra calității',
          weights: { claritate: 0.5, adaptabilitate: 0.3, intensitate: 0.2 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Ritmul recuperării',
          weights: { intensitate: 0.45, empatie: 0.3, adaptabilitate: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Colaborare realistă',
          weights: { empatie: 0.4, autonomie: 0.35, autenticitate: 0.25 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Ești răbdător și blând cu greșelile celorlalți, dar păstrezi o voce neîndurătoare exact pentru persoana care depune cel mai mult efort: tu.',
        compromisulCotidian:
          'Îți acorzi dreptul la soluții simple când timpul e scurt, păstrându-ți rigoarea maximă pentru mizele cu adevărat importante.',
        undeFunctioneziCelMaiBine:
          'În medii clare, respectuoase, în care munca serioasă este văzută și nu trebuie să dovedești mereu că ești infailibil.',
        sfatPragmatic:
          'Întreabă-te ce sfat i-ai da unui prieten bun aflat în locul tău — și aplică exact același standard și față de tine.',
      },
    },
    conclusionQuote:
      'Lucrurile foarte bune făcute la timp schimbă mai mult decât lucrurile perfecte care rămân în sertar.',
    conclusionPersonal:
      'Rigoarea ta este un dar rar. Nu o pierde, doar scoate-ți propriul suflet de sub lupa nemiloasă cu care nu ai judeca pe nimeni altcineva.',
    integrationSteps: [
      {
        id: 'pt-1',
        title: 'Versiunea „gata” la 85%',
        description:
          'Stabilește înainte să începi ce înseamnă „suficient de bine” și încheie sarcina când ai atins pragul, fără retușuri extra.',
        frequency: 'De 2 ori pe săptămână',
        target: 'shadow',
      },
      {
        id: 'pt-2',
        title: 'Schimbă tonul criticului interior',
        description:
          'Când greșești, scrie observația exact cum i-ai spune-o unui coleg pe care îl respecți, nu ca pe o sentință.',
        frequency: 'De câte ori apare autocritica',
        target: 'shadow',
      },
      {
        id: 'pt-3',
        title: 'Arată lucrul neterminat mai devreme',
        description:
          'Cere feedback la o schiță de 50%, ca să reduci presiunea de a apărea impecabil la final.',
        frequency: 'O dată pe săptămână',
        target: 'moderate',
      },
      {
        id: 'pt-4',
        title: 'Bifează o reușită mică zilnic',
        description:
          'Notează seara un lucru dus la capăt bine, nu doar ce mai rămâne de corectat.',
        frequency: 'Zilnic',
        target: 'light',
      },
      {
        id: 'pt-5',
        title: 'Pauză protejată în calendar',
        description:
          'Blochează două seri pe săptămână în care nu recuperezi muncă și nu îți verifici sarcinile.',
        frequency: 'Săptămânal',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'pt-r1',
        question: 'A cui voce îți sună în minte atunci când simți că niciun efort de-al tău nu e suficient de bun?',
        hint: 'Observă dacă mai este adevărată astăzi.',
      },
      {
        id: 'pt-r2',
        question: 'Ce ai amânat să arăți lumii de teamă că nu e încă impecabil?',
        hint: 'Care ar fi cel mai mic cost dacă l-ai arăta așa cum e?',
      },
      {
        id: 'pt-r3',
        question: 'Când te-ai bucurat ultima dată sincer de o reușită înainte să sari imediat la următoarea sarcină?',
        hint: 'Notează ce te-ar ajuta să îți dai acel răgaz.',
      },
    ],
  },

  {
    id: 'catalizatorul-sincer',
    name: 'Catalizatorul sincer',
    tagline: 'Direct și curajos în adevăr, incomod fără diplomație, autentic zi de zi',
    shortSummary:
      'Nu suporți ipocrizia și spui lucrurilor pe nume când alții ocolesc subiectul, dar uneori confunzi franchețea brută cu grija reală.',
    axisProfile: {
      claritate: 72,
      empatie: 56,
      autonomie: 78,
      adaptabilitate: 68,
      intensitate: 76,
      autenticitate: 92,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Onestitate curajoasă',
        'Integritate clară',
        'Energie de schimbare',
        'Fără mască',
      ],
      narrative:
        'Aduci aer curat în discuțiile pline de ocolișuri. Oamenii știu exact unde stau cu tine, fiindcă nu zâmbești frumos ca să bârfești pe la spate. Curajul de a rosti adevărul te face adesea declanșatorul unor schimbări necesare.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Autenticitate constantă și curaj moral',
      metrics: [
        {
          id: 'l1',
          label: 'Curaj în adevăr',
          weights: { autenticitate: 0.65, autonomie: 0.2, intensitate: 0.15 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Coerență valorică',
          weights: { autenticitate: 0.5, claritate: 0.3, autonomie: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Impuls de schimbare',
          weights: { intensitate: 0.45, adaptabilitate: 0.35, autenticitate: 0.2 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Spui ceea ce toți gândesc pe hol, dar nimeni nu zice în ședință. Datorită ție problemele cronice ies la lumină cât încă se mai pot repara.',
        inRelatii:
          'Aduci transparență rară. Nu există jocuri ascunse cu tine — cei care apreciază sinceritatea simt o ușurare uriașă în preajma ta.',
        subPresiune:
          'Nu te pitești în spatele formulelor vagi. Îți asumi poziția clar, îți recunoști și propria parte de vină și împingi lucrurile spre un deznodământ onest.',
        superputereAscunsa:
          'Poți elibera o încăpere întreagă de o tensiune falsă într-o singură propoziție curată.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Franchețe tăioasă',
        'Lipsă de tact la nervi',
        'Intoleranță la aparențe',
        'Polarizare rapidă',
      ],
      narrative:
        'Când simți falsitate, reacționezi brusc și pui adevărul pe masă fără plasă de siguranță. Poți răni oameni buni nu din răutate, ci pentru că uiți că modul și momentul contează la fel de mult ca intenția.',
      calloutLabel: 'Risc major',
      calloutText: 'Pierderea punților din pricina unui adevăr aruncat prea tare',
      metrics: [
        {
          id: 's1',
          label: 'Franchețe fără filtru',
          weights: { autenticitate: 0.55, empatie: 0.3, intensitate: 0.15 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Reacție impulsivă la fals',
          weights: { intensitate: 0.45, adaptabilitate: 0.3, autenticitate: 0.25 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Alergie la compromis social',
          weights: { autonomie: 0.4, empatie: 0.35, autenticitate: 0.25 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Uneori câștigi argumentul în secunda aceea, dar pierzi deschiderea celuilalt pentru următoarele șase luni. Adevărul spus prea tare face oamenii să se apere, nu să se schimbe.',
        ceNuVreiSaAuzi:
          'Tactul nu este ipocrizie. A alege momentul și tonul nu înseamnă că te vinzi, ci că îți pasă ca mesajul tău să poată fi chiar auzit.',
        declansatoriStres:
          'Te aprind rapid jocurile de imagine, dublul standard, lașitatea mascată în politețe și discuțiile care ocolesc problema evidentă din fața tuturor.',
        mecanismeAparare:
          'Te ascunzi uneori în spatele etichetei „eu sunt pur și simplu direct” ca să nu îți asumi și efectul emoțional pe care tonul tău l-a lăsat în urmă.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Sinceritate aplicată',
        'Adevăr cu măsură',
        'Curiozitate realistă',
        'Tact selectiv',
      ],
      narrative:
        'Nu ești un agitator neobosit. În majoritatea zilelor știi să păstrezi convențiile utile, alegi bătăliile care contează și spui lucrurile grele mai așezat decât îți recunoști.',
      calloutLabel: 'Realitate',
      calloutText: 'Adevărul cu grijă are de zece ori mai multă putere decât adevărul crud',
      metrics: [
        {
          id: 'm1',
          label: 'Sinceritate diplomatică',
          weights: { autenticitate: 0.45, empatie: 0.35, adaptabilitate: 0.2 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Alegerea momentului',
          weights: { claritate: 0.4, adaptabilitate: 0.35, intensitate: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Colaborare autentică',
          weights: { empatie: 0.4, autenticitate: 0.35, autonomie: 0.25 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Respingi orice fel de mască socială, dar când ești criticat frontal descoperi că și tu apreciezi un ton blând și atent.',
        compromisulCotidian:
          'Faci diferența între un detaliu minor pe care merită să îl lași în pace și un subiect esențial unde tăcerea ar fi minciună.',
        undeFunctioneziCelMaiBine:
          'Într-o echipă sau relație suficient de matură să ducă dialogul onest și unde oamenii apreciază claritatea fără atacuri personale.',
        sfatPragmatic:
          'Înainte să spui o replică tăioasă, trece-o prin două întrebări: este adevărat și îl ajută pe celălalt acum? Dacă lipsește a doua, mai așteaptă o oră.',
      },
    },
    conclusionQuote:
      'Sinceritatea fără bunătate devine doar un mod comod de a descărca nervii; sinceritatea cu grijă schimbă vieți.',
    conclusionPersonal:
      'Verticalitatea ta este prețioasă într-o lume plină de politețuri goale. Dacă alegi și temperatura potrivită a cuvintelor, oamenii te vor căuta pentru adevăr, nu se vor feri de el.',
    integrationSteps: [
      {
        id: 'cs-1',
        title: 'Regula celor două întrebări',
        description:
          'Înainte de un feedback greu, întreabă-te: „îl ajută pe celălalt sau doar mă ușurează pe mine?”.',
        frequency: 'De câte ori simți impulsul să corectezi',
        target: 'shadow',
      },
      {
        id: 'cs-2',
        title: 'Spune observația în privat',
        description:
          'Alege discuțiile unu-la-unu pentru adevărurile sensibile, nu corectările în fața grupului.',
        frequency: 'Permanent',
        target: 'moderate',
      },
      {
        id: 'cs-3',
        title: 'Verifică întâi intenția celuilalt',
        description:
          'Când ceva ți se pare fals sau superficial, pune o întrebare calmă de clarificare înainte să tragi concluzia.',
        frequency: 'De 2 ori pe săptămână',
        target: 'shadow',
      },
      {
        id: 'cs-4',
        title: 'Îmbină adevărul cu respectul explicit',
        description:
          'Începe o conversație dificilă spunând concret de ce îți pasă de relație sau de rezultat.',
        frequency: 'La discuții sensibile',
        target: 'light',
      },
      {
        id: 'cs-5',
        title: 'Cere feedback sincer despre tonul tău',
        description:
          'Întreabă un om de încredere când l-a rănit ultima dată felul în care ai spus un lucru corect.',
        frequency: 'O dată pe lună',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'cs-r1',
        question: 'Când ai folosit „eu doar sunt sincer” ca să eviți să îți ceri scuze pentru tonul folosit?',
        hint: 'Încearcă să separi conținutul corect de livrarea dură.',
      },
      {
        id: 'cs-r2',
        question: 'Ce fel de falsitate te enervează cel mai tare și ce valoare personală apără reacția ta?',
        hint: 'Observă cum poți apăra acea valoare mai calm.',
      },
      {
        id: 'cs-r3',
        question: 'Care a fost un adevăr spus ție cu tact care chiar te-a schimbat în bine?',
        hint: 'Ce a făcut diferența în acel moment?',
      },
    ],
  },
];
