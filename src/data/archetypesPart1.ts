import type { ArchetypeDefinition } from '../types/personality';

export const ARCHETYPES_PART_1: ArchetypeDefinition[] = [
  {
    id: 'arhitectul-sceptic',
    name: 'Arhitectul sceptic',
    tagline: 'Idealist în intenții, critic în acțiune, pragmatic la nevoie',
    shortSummary:
      'Construiești lucruri care țin, dar îți treci și oamenii, și propriile decizii prin filtrul îndoielii înainte să ai încredere.',
    axisProfile: {
      claritate: 84,
      empatie: 62,
      autonomie: 76,
      adaptabilitate: 58,
      intensitate: 72,
      autenticitate: 80,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Gândire strategică',
        'Empatie autentică',
        'Reziliență clară',
        'Integritate',
      ],
      narrative:
        'Ai o capacitate rară de a aduce ordine acolo unde alții văd doar zgomot. În situații tensionate nu reacționezi impulsiv, ci evaluezi miza și îi protejezi pe cei care contează. Rămâi o ancoră morală și lucidă pentru oamenii din jur.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Loialitate și claritate sub presiune',
      metrics: [
        {
          id: 'l1',
          label: 'Viziune strategică',
          weights: { claritate: 0.55, autonomie: 0.25, adaptabilitate: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Empatie și sprijin',
          weights: { empatie: 0.7, autenticitate: 0.3 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Determinare etică',
          weights: { autenticitate: 0.5, intensitate: 0.3, autonomie: 0.2 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Te remarci atunci când un proiect este încâlcit și are nevoie de cineva care vede structura din spatele detaliilor. Nu vinzi iluzii și pui întrebările incomode înainte ca greșelile să devină scumpe. Echipele se bazează pe tine fiindcă aduci luciditate, nu doar entuziasm.',
        inRelatii:
          'Iubești și respecți prin fapte, nu prin promisiuni zgomotoase. Chiar dacă nu faci mereu declarații teatrale, ești persoana care apare concret când lucrurile se rup. Cei apropiați știu că sfatul tău vine din grijă reală, nu din dorința de a suna bine.',
        subPresiune:
          'Criza îți limpezește mintea. Când ceilalți intră în panică sau caută vinovați, tu împarți problema în pași realizabili și îți păstrezi verticalitatea. Această răceală funcțională devine o resursă uriașă pentru oamenii care depind de tine.',
        superputereAscunsa:
          'Poți vedea simultan ce ar trebui să fie un lucru și ce defect îl ține pe loc, fără să te mulțumești cu jumătăți de măsură. Folosită cu măsură, privirea asta face diferența dintre un plan frumos pe hârtie și unul care supraviețuiește realității.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Perfecționism aspru',
        'Cinism defensiv',
        'Scepticism cronic',
        'Izolare emoțională',
      ],
      narrative:
        'Când ești obosit sau rănit, devii hipercritic și tăios. Ai tendința să vezi fisurile din planurile celorlalți înainte să le apreciezi efortul, apoi te izolezi și respingi ajutorul ca să nu pari vulnerabil, refugiindu-te în ironie.',
      calloutLabel: 'Risc major',
      calloutText: 'Autosabotaj prin izolare critică',
      metrics: [
        {
          id: 's1',
          label: 'Cinism și sarcasm',
          weights: { autenticitate: 0.45, empatie: 0.3, claritate: 0.25 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Perfecționism riguros',
          weights: { claritate: 0.5, intensitate: 0.35, autonomie: 0.15 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Rezistență la schimbare',
          weights: { adaptabilitate: 0.55, autonomie: 0.3, intensitate: 0.15 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Ridici ștacheta atât de sus înainte de a începe, încât uneori oprești ideile bune din fașă — atât ale tale, cât și ale altora. Preferi să spui „știam eu că n-o să meargă” decât să riști să fii prins în entuziasm și să greșești în public.',
        ceNuVreiSaAuzi:
          'Luciditatea ta nu e mereu pur obiectivă; uneori este o armură care te ferește de dezamăgire. Oamenii din jur nu îți contestă inteligența când se îndepărtează, ci obosesc să simtă că trebuie să dea examen ca să îți câștige încrederea.',
        declansatoriStres:
          'Te consumă rapid incompetența mascată în încredere de sine, schimbările decise fără explicații și discuțiile lungi fără concluzie. Sub oboseală prelungită, răbdarea îți scade brusc și devii scurt chiar și cu oamenii nevinovați.',
        mecanismeAparare:
          'Când nu deții controlul, îți muți energia în analiză excesivă sau în umor sec. Așa păstrezi distanța de emoțiile incomode și eviți să recunoști că, dincolo de argumente, îți este greu să te lași susținut.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Pragmatism cotidian',
        'Compromis funcțional',
        'Prudență socială',
        'Adaptabilitate',
      ],
      narrative:
        'În viața de zi cu zi nu ești nici erou neînțeles, nici cinic incurabil. Ești un realist atent care negociază compromisuri rezonabile ca să păstreze lucrurile în picioare și care știe când să lase de la sine.',
      calloutLabel: 'Realitate',
      calloutText: 'Funcționezi cel mai bine în zona nuanțată',
      metrics: [
        {
          id: 'm1',
          label: 'Pragmatism realist',
          weights: { claritate: 0.4, adaptabilitate: 0.35, autonomie: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Adaptabilitate socială',
          weights: { empatie: 0.45, autenticitate: 0.3, adaptabilitate: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Echilibru funcțional',
          weights: { intensitate: 0.4, autonomie: 0.3, empatie: 0.3 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Vrei oameni autentici și direcți, dar nu îți place haosul emoțional care vine adesea la pachet cu sinceritatea brută. Așa că oscilezi între a fi deschis și a ține o rezervă calculată.',
        compromisulCotidian:
          'De cele mai multe ori alegi calea care funcționează azi, nu idealul perfect de peste cinci ani. Îți rezervi critica ascuțită pentru lucrurile care chiar contează și lași să treacă multe mărunțișuri.',
        undeFunctioneziCelMaiBine:
          'Te simți în elementul tău în roluri și relații în care autonomia și gândirea critică sunt apreciate, dar există și căldură umană. Nu ai nevoie de aplauze permanente, ci de respect reciproc și claritate.',
        sfatPragmatic:
          'Înainte să corectezi un plan sau un om, întreabă-te dacă observația ta rezolvă o problemă reală sau doar îți calmează nerăbdarea. Uneori un „ajută-mă să înțeleg” deschide mai mult decât cel mai bun argument.',
      },
    },
    conclusionQuote:
      'Nimeni nu este doar lumină sau doar întuneric. Adevărata maturitate începe când îți accepți umbra și îți înțelegi echilibrul.',
    conclusionPersonal:
      'Mintea ta critică este și busola, și zidul tău. În clipa în care îți permiți să rămâi lucid fără să fii mereu în gardă, oamenii îți vor simți și grija, nu doar standardul.',
    integrationSteps: [
      {
        id: 'as-1',
        title: 'Regula aprecierii înainte de critică',
        description:
          'În orice discuție tensionată, numește mai întâi un lucru care chiar funcționează, apoi exprimă o singură obiecție concretă.',
        frequency: 'De 3 ori pe săptămână',
        target: 'shadow',
      },
      {
        id: 'as-2',
        title: 'Decizia „suficient de bună”',
        description:
          'Alege o sarcină fără miză uriașă și oprește-te când atinge 80% calitate, observând că lumea merge mai departe foarte bine.',
        frequency: 'Săptămânal',
        target: 'moderate',
      },
      {
        id: 'as-3',
        title: 'Cere ajutor înainte de blocaj',
        description:
          'Deleagă sau cere o a doua părere într-un moment în care încă mai ai energie, nu abia când ești epuizat.',
        frequency: 'O dată pe săptămână',
        target: 'shadow',
      },
      {
        id: 'as-4',
        title: 'Fără sarcasm în momente sensibile',
        description:
          'Când îți vine să răspunzi cu o ironie seacă, înlocuiește-o cu o frază simplă care spune direct ce simți sau ce îți lipsește.',
        frequency: 'Zilnic, la observație',
        target: 'light',
      },
      {
        id: 'as-5',
        title: 'Un spațiu de relaxare fără utilitate',
        description:
          'Păstrează 45 de minute pentru o activitate pe care nu o optimizezi, nu o măsori și nu o judeci după rezultat.',
        frequency: 'De 2 ori pe săptămână',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'as-r1',
        question: 'Unde folosești standardul ridicat ca să te protejezi de riscul de a fi vulnerabil sau dezamăgit?',
        hint: 'Gândește-te la un proiect sau la o relație unde aștepți garanții pe care nimeni nu le poate da.',
      },
      {
        id: 'as-r2',
        question: 'Când ai respins ultima dată un sprijin sincer doar pentru că nu arăta exact cum l-ai fi vrut tu?',
        hint: 'Notează ce emoție a apărut înainte de argumentul rațional.',
      },
      {
        id: 'as-r3',
        question: 'Ce parte din luciditatea ta devine un dar pentru ceilalți atunci când o însoțești de răbdare?',
        hint: 'Amintește-ți o conversație în care ai ajutat pe cineva fără să îl critici.',
      },
    ],
  },

  {
    id: 'mediatorul-obosit',
    name: 'Mediatorul obosit',
    tagline: 'Cald în relații, epuizat în tăcere, diplomat în practică',
    shortSummary:
      'Simți repede tensiunile dintre oameni și știi să le aplanezi, dar adesea plătești liniștea celorlalți cu propria ta energie.',
    axisProfile: {
      claritate: 58,
      empatie: 88,
      autonomie: 44,
      adaptabilitate: 76,
      intensitate: 52,
      autenticitate: 64,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Empatie fină',
        'Calm în conflict',
        'Diplomație naturală',
        'Sprijin constant',
      ],
      narrative:
        'Reușești să creezi un spațiu sigur chiar și între oameni foarte diferiți. Nu intri în încăpere ca să îți impui punctul de vedere, ci ca să înțelegi ce îi doare pe fiecare. Prezența ta reduce tensiunea și face colaborarea posibilă.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Ascultare profundă și inteligență relațională',
      metrics: [
        {
          id: 'l1',
          label: 'Intuiție emoțională',
          weights: { empatie: 0.7, adaptabilitate: 0.3 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Aplanarea conflictelor',
          weights: { empatie: 0.45, adaptabilitate: 0.35, autenticitate: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Fidelitate și grijă',
          weights: { empatie: 0.5, autenticitate: 0.35, claritate: 0.15 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Ești liantul nevăzut al echipei. Observi când cineva a rămas în urmă sau când două departamente nu mai vorbesc pe aceeași limbă. Multe proiecte nu se prăbușesc doar pentru că tu ai intervenit calm la timp.',
        inRelatii:
          'Cei dragi simt că pot să fie ei înșiși lângă tine, fără teamă că vor fi judecați imediat. Îți amintești detalii mici și oferi atenție adevărată, nu răspunsuri de complezență.',
        subPresiune:
          'Când spiritele se încing, reușești să păstrezi un ton așezat. În loc să adaugi benzină pe foc, cauți nevoia reală din spatele nervilor și readuci discuția la ceva omenesc.',
        superputereAscunsa:
          'Îți dai seama ce lipsește într-o cameră înainte ca cineva să o spună cu voce tare. Dacă o cuplezi cu limite ferme, sensibilitatea ta devine o formă de conducere.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Evitarea conflictului',
        'Resentimente tăcute',
        'Vinovăție excesivă',
        'Autoneglijare',
      ],
      narrative:
        'De dragul armoniei, spui „da” când în interior strângi din dinți. Amâni discuțiile incomode până când oboseala se adună în resentimente tăcute, iar apoi explodezi brusc sau te retragi fără explicații.',
      calloutLabel: 'Risc major',
      calloutText: 'Epuizare din dorința de a mulțumi pe toată lumea',
      metrics: [
        {
          id: 's1',
          label: 'Dificultate în a spune nu',
          weights: { empatie: 0.55, autonomie: 0.45 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Acumulare de resentimente',
          weights: { autenticitate: 0.45, empatie: 0.35, intensitate: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Ocolirea adevărurilor grele',
          weights: { adaptabilitate: 0.4, autenticitate: 0.4, autonomie: 0.2 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Preiei probleme care nu îți aparțin ca să scapi mai repede de tensiune. Pe moment pare un gest generos, dar pe termen lung îți golește bateria și îi învață pe ceilalți să nu își asume partea lor.',
        ceNuVreiSaAuzi:
          'Amabilitatea fără limite nu este doar bunătate; uneori este frica de a fi respins sau certat. Când nu spui adevărul la timp ca să nu superi, îi privezi pe ceilalți de șansa de a te cunoaște real.',
        declansatoriStres:
          'Te epuizează oamenii agresivi, lipsa de recunoștință după eforturi repetate și situațiile în care ești prins între două persoane dragi care se contrazic.',
        mecanismeAparare:
          'Minimizezi propriile nevoi („lasă că nu contează, mă descurc”), zâmbești când te doare și speri că ceilalți vor ghici singuri ce ai nevoie. Când nu o fac, simți o dezamăgire amară.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Diplomație sănătoasă',
        'Răbdare aplicată',
        'Cooperare reală',
        'Simțul măsurii',
      ],
      narrative:
        'Nu ești un martir și nici o persoană slabă. Când ești odihnit, știi foarte bine să negociezi între grija față de ceilalți și propriul confort, alegând luptele care chiar merită purtate.',
      calloutLabel: 'Realitate',
      calloutText: 'Pacea ta contează la fel de mult ca a celorlalți',
      metrics: [
        {
          id: 'm1',
          label: 'Negociere empatică',
          weights: { empatie: 0.5, adaptabilitate: 0.3, claritate: 0.2 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Ritm relațional sănătos',
          weights: { intensitate: 0.4, autonomie: 0.35, empatie: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Tact în exprimare',
          weights: { autenticitate: 0.5, empatie: 0.3, adaptabilitate: 0.2 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Îți dorești relații profunde și sincere, dar uneori îți protejezi atât de mult liniștea încât păstrezi exact subiectele grele în afara discuției.',
        compromisulCotidian:
          'Alegi tactul pentru că vezi cât de scumpe sunt cuvintele aruncate la nervi, dar înveți treptat că un „nu” spus devreme doare mai puțin decât o ruptură tăcută.',
        undeFunctioneziCelMaiBine:
          'Înflorești în medii în care cooperarea e răsplătită și nu trebuie să strigi ca să fii auzit, dar unde oamenii știu să primească și un refuz civilizat.',
        sfatPragmatic:
          'Testează micile limite fără explicații lungi. O propoziție calmă de tipul „azi nu pot prelua asta, revin mâine” face mai mult decât trei scuze complicate.',
      },
    },
    conclusionQuote:
      'Empatia adevărată nu îți cere să dispari din propria viață ca să le faci loc celorlalți.',
    conclusionPersonal:
      'Bunătatea ta are deja greutate. Când înveți să spui „nu” cu aceeași grijă cu care spui „da”, relațiile tale devin mai ușoare, nu mai reci.',
    integrationSteps: [
      {
        id: 'mo-1',
        title: 'Pauza de 24 de ore înainte de un „da”',
        description:
          'La orice cerere care îți consumă timp sau energie, răspunde întâi „verific și îți confirm mâine”, nu pe loc.',
        frequency: 'Ori de câte ori apare o cerere nouă',
        target: 'shadow',
      },
      {
        id: 'mo-2',
        title: 'Un refuz scurt și fără scuze',
        description:
          'Formulează o dată pe săptămână un refuz clar în maximum două propoziții, fără să inventezi justificări.',
        frequency: 'Săptămânal',
        target: 'shadow',
      },
      {
        id: 'mo-3',
        title: 'Cere ceva concret pentru tine',
        description:
          'Spune direct unei persoane apropiate o nevoie mică, fără să aștepți să observe singură.',
        frequency: 'De 2 ori pe săptămână',
        target: 'moderate',
      },
      {
        id: 'mo-4',
        title: 'Separă problema lor de datoria ta',
        description:
          'Când cineva se plânge, întreabă: „vrei să te ascult sau să căutăm o soluție împreună?” înainte să preiei greutatea.',
        frequency: 'Zilnic, în conversații',
        target: 'light',
      },
      {
        id: 'mo-5',
        title: 'Verificare săptămânală de energie',
        description:
          'Notează la final de săptămână două relații sau activități care te-au încărcat și una care te-a golit.',
        frequency: 'Duminica seara',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'mo-r1',
        question: 'Cui îi porți un mic resentiment chiar acum pentru că ai spus „da” când voiai să spui „nu”?',
        hint: 'Încearcă să scrii fără să te judeci ce te-a oprit în acel moment.',
      },
      {
        id: 'mo-r2',
        question: 'Ce adevăr incomod tot amâni să îl rostești de teamă să nu strici atmosfera?',
        hint: 'Cum l-ai putea spune calm, scurt și fără învinuiri?',
      },
      {
        id: 'mo-r3',
        question: 'Cum ar arăta o zi în care grija față de tine ar avea exact același statut ca grija față de alții?',
        hint: 'Alege un gest mic și concret pe care îl poți testa chiar mâine.',
      },
    ],
  },

  {
    id: 'strategul-neimblanzit',
    name: 'Strategul neîmblânzit',
    tagline: 'Hotărât în obiective, tăios sub presiune, eficient în cotidian',
    shortSummary:
      'Știi ce vrei și nu te temi să împingi lucrurile înainte, dar uneori confunzi viteza și fermitatea cu singurul drum valid.',
    axisProfile: {
      claritate: 80,
      empatie: 42,
      autonomie: 88,
      adaptabilitate: 64,
      intensitate: 88,
      autenticitate: 72,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Execuție rapidă',
        'Curaj decizional',
        'Asumare totală',
        'Reziliență ridicată',
      ],
      narrative:
        'Când ceilalți ezită, tu pui lucrurile în mișcare. Ai disciplină, toleranță bună la risc și o determinare care îi scoate pe oameni din inerție. Dacă îți asumi un obiectiv, nu cauți scuze când drumul se complică.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Capacitatea de a transforma intenția în rezultat',
      metrics: [
        {
          id: 'l1',
          label: 'Forță de execuție',
          weights: { intensitate: 0.45, autonomie: 0.35, claritate: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Curaj în decizii',
          weights: { autonomie: 0.5, autenticitate: 0.3, adaptabilitate: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Reziliență în criză',
          weights: { intensitate: 0.55, claritate: 0.25, adaptabilitate: 0.2 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Excelența ta se vede în proiectele cu termen scurt și miză mare. Tai din birocrație, vezi rapid ce contează cu adevărat și nu te ferești să iei decizii nepopulare dacă ele salvează rezultatul.',
        inRelatii:
          'Ești protector și generos în acțiuni concrete. Nu pierzi timpul cu politețuri goale; dacă îți pasă de cineva, îi rezolvi problema, îi deschizi o ușă și îi spui sincer ce crezi.',
        subPresiune:
          'Presiunea nu te micșorează — te mobilizează. În haos devii și mai concentrat, iar această energie îi face pe cei din jur să simtă că cineva ține cârma.',
        superputereAscunsa:
          'Nu te paralizează incertitudinea. Poți acționa pe 70% informație și ajusta din mers, în timp ce alții încă dezbat cadrul teoretic.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Nerăbdare tăioasă',
        'Control excesiv',
        'Distanță emoțională',
        'Ritm sufocant',
      ],
      narrative:
        'Sub presiune, eficiența devine asprime. Uiți că oamenii nu sunt piese pe tablă și ajungi să calci peste ritmul sau sensibilitatea lor doar ca să îți iasă planul mai repede. Când pierzi controlul, devii greu de abordat.',
      calloutLabel: 'Risc major',
      calloutText: 'Performanță obținută cu prețul încrederii echipei',
      metrics: [
        {
          id: 's1',
          label: 'Nerăbdare și presiune',
          weights: { intensitate: 0.55, empatie: 0.25, adaptabilitate: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Nevoie de control',
          weights: { autonomie: 0.55, claritate: 0.25, empatie: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Ton dur sub stres',
          weights: { autenticitate: 0.4, intensitate: 0.35, empatie: 0.25 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Treci peste semnalele timpurii de oboseală — ale tale și ale celorlalți. Continui să împingi motoarele până când fie tu te arzi brusc, fie oamenii buni se retrag în tăcere pentru că nu mai simt respect.',
        ceNuVreiSaAuzi:
          'Faptul că ai dreptate nu scuză felul în care spui lucrurile. Când cineva tace după o intervenție de-a ta, nu înseamnă întotdeauna că te aprobă; uneori înseamnă că a renunțat să mai încerce.',
        declansatoriStres:
          'Te scot din sărite pasivitatea, scuzele repetate, indecizia cronică și dependența de oameni care nu se mișcă în ritmul tău.',
        mecanismeAparare:
          'Când apare frica de eșec sau de vulnerabilitate, dublezi viteza și controlul. E mai simplu să fii dur și ocupat decât să recunoști că ești obosit sau nesigur.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Eficiență măsurată',
        'Delegare selectivă',
        'Realism orientat spre scop',
        'Fermitate calmă',
      ],
      narrative:
        'Nu ești un dictator fără suflet. În majoritatea zilelor ești pur și simplu un om orientat spre rezultate care înțelege că uneori merită să încetinești doi pași ca să ajungi împreună cu ceilalți la linia de sosire.',
      calloutLabel: 'Realitate',
      calloutText: 'Forța ta reală crește când o dozezi',
      metrics: [
        {
          id: 'm1',
          label: 'Pragmatism orientat spre scop',
          weights: { claritate: 0.45, autonomie: 0.35, intensitate: 0.2 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Ritm sustenabil',
          weights: { intensitate: 0.45, adaptabilitate: 0.35, empatie: 0.2 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Respect în negociere',
          weights: { empatie: 0.4, autenticitate: 0.35, autonomie: 0.25 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Vrei oameni puternici și autonomi lângă tine, dar când apare o greșeală ai impulsul să preiei tu totul ca să iasă mai repede.',
        compromisulCotidian:
          'Înveți treptat că nu toate bătăliile cer intensitate maximă. Uneori un mesaj scurt, respectuos și calm produce mai mult decât o confruntare frontală.',
        undeFunctioneziCelMaiBine:
          'Îți priesc mediile competitive, dar corecte, cu obiective clare și libertate reală de decizie — și oameni care îți pot spune sincer când sari calul.',
        sfatPragmatic:
          'Tratează răbdarea ca pe un avantaj strategic, nu ca pe o slăbiciune. Un om pe care l-ai ascultat până la capăt va trage cot la cot cu tine luni întregi.',
      },
    },
    conclusionQuote:
      'Puterea care nu știe să încetinească devine uzură — și pentru tine, și pentru cei care merg lângă tine.',
    conclusionPersonal:
      'Motorul tău trage impresionant. Dacă adaugi puțină căldură la volan și pauze asumate din timp, nu mai ajungi doar primul, ci ajungi cu oameni loiali lângă tine.',
    integrationSteps: [
      {
        id: 'sn-1',
        title: 'Întreabă înainte să decizi pentru alții',
        description:
          'Într-o ședință sau discuție tensionată, pune două întrebări deschise înainte să oferi soluția ta.',
        frequency: 'De 3 ori pe săptămână',
        target: 'shadow',
      },
      {
        id: 'sn-2',
        title: 'Separă viteza de urgență reală',
        description:
          'În fiecare dimineață alege un singur lucru cu adevărat urgent și permite-le celorlalte să aibă un ritm omenesc.',
        frequency: 'Zilnic',
        target: 'moderate',
      },
      {
        id: 'sn-3',
        title: 'Delegare fără corectare invizibilă',
        description:
          'Când predai o sarcină, definește rezultatul dorit, dar nu reface pe ascuns metoda celuilalt dacă rezultatul e bun.',
        frequency: 'Săptămânal',
        target: 'shadow',
      },
      {
        id: 'sn-4',
        title: 'Recunoaște o limită cu voce tare',
        description:
          'Spune sincer unei persoane de încredere un moment în care ești obosit sau nu ai toate răspunsurile.',
        frequency: 'O dată pe săptămână',
        target: 'light',
      },
      {
        id: 'sn-5',
        title: 'Trei ore săptămânal fără obiective',
        description:
          'Păstrează un interval în care nu produci, nu bifezi și nu recuperezi nimic — doar îți refaci energia.',
        frequency: 'Săptămânal',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'sn-r1',
        question: 'Pe cine ai grăbit sau ai trecut cu vederea recent doar pentru că țineai morțiș să meargă mai repede?',
        hint: 'Ce ar fi schimbat 10 minute de ascultare reală?',
      },
      {
        id: 'sn-r2',
        question: 'Ce crezi că s-ar întâmpla dacă ai încetini cu 20% timp de o săptămână?',
        hint: 'Este un risc real sau o frică veche de a pierde avantajul?',
      },
      {
        id: 'sn-r3',
        question: 'Care este diferența dintre un standard înalt și o presiune care doar consumă oameni?',
        hint: 'Notează un exemplu clar din ultimul trimestru.',
      },
    ],
  },

  {
    id: 'exploratorul-nelinistit',
    name: 'Exploratorul neliniștit',
    tagline: 'Plin de idei la început, ezitant pe termen lung, ingenios când contează',
    shortSummary:
      'Găsești conexiuni și soluții unde alții văd rutină, dar entuziasmul tău arde repede atunci când dispare noutatea.',
    axisProfile: {
      claritate: 50,
      empatie: 66,
      autonomie: 74,
      adaptabilitate: 88,
      intensitate: 64,
      autenticitate: 78,
    },
    light: {
      subtitle: 'Lumini: ce te ridică și te definește',
      chips: [
        'Creativitate vie',
        'Curiozitate curajoasă',
        'Improvizație rapidă',
        'Autenticitate caldă',
      ],
      narrative:
        'Aduci aer proaspăt oriunde intri. Îți place să experimentezi, să legi idei din domenii diferite și să deschizi uși acolo unde alții acceptă ziduri. Oamenii prind curaj în preajma ta pentru că nu te sperie necunoscutul.',
      calloutLabel: 'Punct forte dominant',
      calloutText: 'Agilitate mentală și curaj în fața noului',
      metrics: [
        {
          id: 'l1',
          label: 'Agilitate și idei',
          weights: { adaptabilitate: 0.6, claritate: 0.2, autonomie: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l2',
          label: 'Spontaneitate constructivă',
          weights: { adaptabilitate: 0.45, autenticitate: 0.35, intensitate: 0.2 },
          perspectiveBias: 'light',
        },
        {
          id: 'l3',
          label: 'Deschidere umană',
          weights: { empatie: 0.5, autenticitate: 0.35, adaptabilitate: 0.15 },
          perspectiveBias: 'light',
        },
      ],
      deepDive: {
        inMunca:
          'Strălucești în fazele de început, când totul e încă neconturat și e nevoie de imaginație și viteză. Găsești scurtături inteligente și reușești să repornești proiecte blocate în rutină.',
        inRelatii:
          'Ești o prezență vie, sinceră și lipsită de pretenții rigide. Îți place să descoperi oameni prin experiențe reale și aduci energie și umor atunci când viața devine prea grea.',
        subPresiune:
          'Când planul cade, nu rămâi înghețat. Improvizezi surprinzător de bine și scoți la lumină opțiuni la care nimeni nu se gândise înainte.',
        superputereAscunsa:
          'Nu confunzi siguranța cu valoarea. Această libertate îți permite să vezi oportunități înainte să devină evidente pentru restul lumii.',
      },
    },
    shadow: {
      subtitle: 'Umbre: ce te sabotează și refuzi să vezi',
      chips: [
        'Dispersie cronică',
        'Frică de rutină',
        'Proiecte neterminate',
        'Ezitare în angajament',
      ],
      narrative:
        'Energia ta de start este mare, dar scade brusc când apare partea plictisitoare și repetitivă. În loc să duci un lucru până la capăt, deschizi o idee nouă — nu doar din curiozitate, ci uneori ca să eviți frustrarea sau eșecul.',
      calloutLabel: 'Risc major',
      calloutText: 'Energie risipită pe prea multe începuturi simultane',
      metrics: [
        {
          id: 's1',
          label: 'Inconstanță în execuție',
          weights: { adaptabilitate: 0.45, claritate: 0.35, intensitate: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's2',
          label: 'Neliniște și plictiseală rapidă',
          weights: { adaptabilitate: 0.5, intensitate: 0.3, autonomie: 0.2 },
          perspectiveBias: 'shadow',
        },
        {
          id: 's3',
          label: 'Evitarea angajamentelor lungi',
          weights: { autonomie: 0.45, adaptabilitate: 0.35, empatie: 0.2 },
          perspectiveBias: 'shadow',
        },
      ],
      deepDive: {
        cumTeSabotezi:
          'Pornești cinci direcții promițătoare odată, iar când niciuna nu ajunge la maturitate tragi concluzia că nu erau potrivite. Uneori problema nu e direcția, ci lipsa de rezistență în kilometrii plictisitori.',
        ceNuVreiSaAuzi:
          'A păstra mereu toate ușile deschise te face să nu intri cu adevărat pe niciuna. Ceilalți îți adoră ideile, dar obosesc să nu știe cât timp mai rămâi implicat când trece faza entuziasmului.',
        declansatoriStres:
          'Te sufocă regulile rigide fără sens, munca repetitivă fără autonomie și sentimentul că ai rămas blocat într-o versiune previzibilă a vieții tale.',
        mecanismeAparare:
          'Când devine greu sau intimidant, găsești o nouă fascinație care sună inteligent. Schimbarea devine astfel o formă elegantă de evitare.',
      },
    },
    moderate: {
      subtitle: 'Echilibru: cine ești cu adevărat',
      chips: [
        'Ingenios în practică',
        'Structură ușoară',
        'Curiozitate selectivă',
        'Balanță între nou și stabil',
      ],
      narrative:
        'Nu ești nici iresponsabil, nici lipsit de disciplină. Știi foarte bine să duci lucrurile la capăt atunci când proiectul are sens și un termen real — ai nevoie doar de puțină structură care să îți protejeze ideile de haos.',
      calloutLabel: 'Realitate',
      calloutText: 'Libertatea ta devine reală când o ancorezi în câteva obiceiuri',
      metrics: [
        {
          id: 'm1',
          label: 'Adaptare inteligentă',
          weights: { adaptabilitate: 0.5, claritate: 0.3, intensitate: 0.2 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm2',
          label: 'Pragmatism creativ',
          weights: { claritate: 0.4, autenticitate: 0.35, adaptabilitate: 0.25 },
          perspectiveBias: 'moderate',
        },
        {
          id: 'm3',
          label: 'Constanță selectivă',
          weights: { intensitate: 0.45, autonomie: 0.3, empatie: 0.25 },
          perspectiveBias: 'moderate',
        },
      ],
      deepDive: {
        paradoxulTau:
          'Respingi rutina pentru că simți că te limitează, dar tocmai două-trei rutine mici ți-ar elibera cea mai mare parte din energia creativă.',
        compromisulCotidian:
          'Îți acorzi dreptul de a explora în zonele cu risc mic și înveți să finalizezi cu seriozitate proiectele în care sunt implicați și alții.',
        undeFunctioneziCelMaiBine:
          'Îți prind bine proiectele variate, colaborarea cu un partener mai structurat și spațiul să testezi idei rapid înainte să le fixezi în reguli.',
        sfatPragmatic:
          'Închide un lucru mic înainte să începi unul mare. Satisfacția finalizării construiește încredere pe care noutatea nu o poate imita.',
      },
    },
    conclusionQuote:
      'Ideile te duc până la prima curbă; consecvența este cea care te lasă să vezi ce se află dincolo de ea.',
    conclusionPersonal:
      'Imaginația ta e un atu rar. Dacă alegi doar două direcții mari și le dai timp real să crească, rezultatele vor depăși tot ce ai putea obține din zece începuturi.',
    integrationSteps: [
      {
        id: 'en-1',
        title: 'Listă de idei în așteptare',
        description:
          'Când apare o idee nouă grozavă, noteaz-o într-o listă separată și nu o începe timp de 14 zile.',
        frequency: 'Ori de câte ori apare un impuls nou',
        target: 'shadow',
      },
      {
        id: 'en-2',
        title: 'Regula celor două proiecte active',
        description:
          'Nu porni un proiect nou până nu finalizezi sau nu închizi oficial unul dintre cele deja începute.',
        frequency: 'Lunar',
        target: 'moderate',
      },
      {
        id: 'en-3',
        title: 'Blocuri scurte de lucru neîntrerupt',
        description:
          'Lucrează 35 de minute la partea repetitivă a unui proiect, cu telefonul în altă cameră, apoi acordă-ți pauză.',
        frequency: 'De 4 ori pe săptămână',
        target: 'shadow',
      },
      {
        id: 'en-4',
        title: 'Confirmă explicit promisiunile mici',
        description:
          'Înainte să promiți ajutor sau timp, verifică dacă chiar poți respecta termenul peste o săptămână.',
        frequency: 'Zilnic',
        target: 'light',
      },
      {
        id: 'en-5',
        title: 'Partener de finalizare',
        description:
          'Alege o persoană de încredere căreia îi arăți săptămânal ce ai terminat efectiv, nu ce idei noi ai.',
        frequency: 'Săptămânal',
        target: 'moderate',
      },
    ],
    reflectionPrompts: [
      {
        id: 'en-r1',
        question: 'Ce proiect neterminat îți ia încă energie în fundal pentru că nu l-ai închis și nici nu l-ai dus până la capăt?',
        hint: 'Decizia sinceră (continui sau îl închid) eliberează imediat mintea.',
      },
      {
        id: 'en-r2',
        question: 'Când ai numit „plictiseală” un moment care era de fapt frică de evaluare sau de imperfecțiune?',
        hint: 'Notează un exemplu concret.',
      },
      {
        id: 'en-r3',
        question: 'Cum ai putea păstra curiozitatea vie în interiorul unui angajament lung?',
        hint: 'Gândește-te la mici experimente în interiorul aceluiași drum.',
      },
    ],
  },
];
