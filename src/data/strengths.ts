import type { FacetId, InsightContent, Pole } from '../types/personality';

/** Ce ajută la fiecare capăt al fiecărui detaliu. */
export const STRENGTHS: Record<FacetId, Record<Pole, InsightContent>> = {
  sociabilitate: {
    high: {
      title: 'Îți faci prieteni oriunde',
      text: 'Mergi la coadă la pâine și te întorci cu un număr de telefon. La o nuntă unde nu știi pe nimeni, la desert știi deja cine cu cine e rudă. Pe lângă tine ajung să vorbească între ei și oameni care nu se cunoșteau, iar asta nu se întâmplă de la sine.',
    },
    low: {
      title: 'Ți-e bine și în liniște',
      text: 'O sâmbătă fără planuri nu e o sâmbătă pierdută. Nu-ți trebuie public ca să-ți fie bine și nu umpli tăcerea doar ca s-o umpli. Cine ajunge în cercul tău știe că nu e acolo din întâmplare.',
    },
  },
  initiativa: {
    high: {
      title: 'Pui lucrurile în mișcare',
      text: 'Când zece oameni stau pe trotuar și se întreabă „unde mâncăm?”, tu ai pornit deja, iar ei vin după tine. Spui ce crezi și hotărăști când trebuie hotărât. Pentru cine urăște ședințele de două ore, ești o binecuvântare.',
    },
    low: {
      title: 'Lași loc și altora',
      text: 'Nu te bați pe microfon și nu vorbești doar ca să se audă că ești acolo. Ceilalți au loc să-și termine ideea. Într-o încăpere în care toți vor să conducă, cineva care nu vrea e o gură de aer.',
    },
  },
  ritm: {
    high: {
      title: 'Faci multe într-o zi',
      text: 'Până își bea altcineva cafeaua, tu ai fost la poștă, ai dat două telefoane și ai pus o mașină de rufe. Unde ești tu se mișcă ceva. Când trebuie făcut un lucru până diseară, lumea știe deja cui să-i ceară.',
    },
    low: {
      title: 'Știi să o iei încet',
      text: 'Mănânci la masă, nu în mers, și bei cafeaua cât e caldă. Nu alergi doar ca să pari că ai treabă, iar lucrurile făcute pe îndelete ies, de multe ori, mai bine. Cine stă la masă cu tine își mai trage și el sufletul.',
    },
  },
  empatie: {
    high: {
      title: 'Oamenii vin la tine',
      text: 'Observi când cineva n-a mai zis nimic de o săptămână și întrebi. Ajuți fără să ții socoteala și îți pasă chiar și de oameni pe care abia îi știi. De asta sună telefonul la tine când e nevoie de cineva.',
    },
    low: {
      title: 'Judeci la rece',
      text: 'La o ceartă de familie, nu iei partea celui care plânge mai tare și nu duci acasă problemele tuturor. Când în jur e dramă, prinde bine cineva care întreabă „bun, și acum ce facem?”.',
    },
  },
  blandete: {
    high: {
      title: 'Știi cum s-o spui',
      text: 'Poți să dai o veste proastă fără ca omul să plece și cu o supărare. Găsești o vorbă bună pentru aproape oricine și nu arunci gaz pe foc doar ca să ai dreptate. Din afară pare simplu. Nu e.',
    },
    low: {
      title: 'Spui lucrurilor pe nume',
      text: 'Zici în ședință ce se zice pe hol. Dacă te calcă cineva pe picior, află pe loc, nu peste zece luni. Pentru oricine a trăit printre aluzii și uși trântite, asta e o ușurare cât casa.',
    },
  },
  incredere: {
    high: {
      title: 'Dai oamenilor o șansă',
      text: 'Pornești de la ideea că omul din fața ta e de bună-credință. De cele mai multe ori chiar e, iar când simte că ai încredere în el, se și străduiește mai mult. Așa ajungi să descoperi oameni pe care alții nici nu i-au lăsat să intre.',
    },
    low: {
      title: 'Nu te duce nimeni de nas',
      text: '„Ofertă valabilă doar azi”? Tu citești și rândul scris mărunt. Te întrebi ce are de câștigat cel care îți zâmbește prea mult și, câteodată, chiar are. Cine îți câștigă încrederea, în schimb, știe că o are pe bune.',
    },
  },
  ordine: {
    high: {
      title: 'Știi unde e fiecare lucru',
      text: 'Ce folosești se întoarce la locul lui, așa că foarfeca e chiar unde trebuie să fie foarfeca. Din afară pare un moft. Asta până când caută cineva garanția de la frigider și tu știi sertarul din prima.',
    },
    low: {
      title: 'Nu te sperie dezordinea',
      text: 'Lucrezi printre hârtii, gătești cu trei oale murdare în chiuvetă și nu-ți strici seara pentru niște șosete. Musafirii pot să vină și neanunțați: te găsesc la povești, nu cu aspiratorul în mână.',
    },
  },
  disciplina: {
    high: {
      title: 'Duci treaba la capăt',
      text: 'Începi luni ce ai zis că începi luni. Nu aștepți să-ți vină cheful: te apuci, iar cheful vine pe drum. Și, lucru mai rar decât pare, ce începi tu chiar se termină.',
    },
    low: {
      title: 'Treaba mai poate aștepta',
      text: 'Dacă sună cineva la ora patru și zice „hai până la mare”, lași totul baltă fără remușcări. Vasele pot aștepta, marea nu. O zi în care n-ai făcut mare lucru nu-ți strică somnul. Tocmai din zilele astea rămân poveștile.',
    },
  },
  chibzuinta: {
    high: {
      title: 'Te gândești înainte',
      text: 'Întrebi „și dacă plouă?” când toți ceilalți își iau ochelarii de soare. Pe moment, enervează. Peste trei ore, când chiar plouă, se bucură toată lumea. Îți cântărești cuvintele și pașii, așa că ai mai puțin de reparat pe urmă.',
    },
    low: {
      title: 'Te hotărăști repede',
      text: 'Cât ceilalți încă aleg un nume pentru grupul de WhatsApp, tu ai sunat, ai rezervat și ai trimis locația. Nu-ți trebuie toate datele ca să pornești. Multe lucruri bune se întâmplă doar pentru că a zis cineva „hai”.',
    },
  },
  griji: {
    high: {
      title: 'Vezi necazul de departe',
      text: 'Ai verificat aragazul. De două ori. Te gândești la ce s-ar putea strica înainte să se strice, așa că ai la tine și umbrela, și pastila, și numărul de la asigurări. Când se întâmplă ceva, ceilalți află atunci. Tu te-ai pregătit de marți.',
    },
    low: {
      title: 'Nu-ți faci griji pe credit',
      text: 'Ce-a fost a fost, iar ce-o să fie se vede mâine. Nu derulezi la trei noaptea discuția de la prânz și nu suferi dinainte pentru lucruri care poate nici nu vin. Lângă tine își mai lasă și alții umerii jos.',
    },
  },
  nervi: {
    high: {
      title: 'La tine nu trebuie ghicit',
      text: 'Dacă te-a supărat ceva, se vede și se aude. Nervii au și ei un rost: îți arată repede ce nu e în regulă și îți dau energie să faci ceva, tocmai când alții ridică din umeri.',
    },
    low: {
      title: 'Te enervezi foarte greu',
      text: 'Coada nu se mișcă, vecinul dă cu bormașina, iar cineva ți-a mâncat iaurtul din frigider. Tu ridici din umeri. E greu să te scoată cineva din sărite, așa că oamenii îți spun și lucruri pe care altora se tem să le zică.',
    },
  },
  presiune: {
    high: {
      title: 'Simți când e prea mult',
      text: 'Unii află că nu mai pot abia când cad din picioare. Tu simți devreme, în stomac și în umeri, că s-au adunat prea multe. Nu e plăcut, dar e o alarmă care funcționează. Dacă o asculți, te oprești înainte să se rupă ceva.',
    },
    low: {
      title: 'La greu ai capul limpede',
      text: 'S-a spart o țeavă și toți vorbesc deodată. Tu întrebi unde e robinetul. Panica te prinde greu. De asta, la necaz, lumea se uită întâi la tine.',
    },
  },
  curiozitate: {
    high: {
      title: 'Îți place să-ți bați capul',
      text: 'O problemă grea te prinde cum îi prinde pe alții un serial. Citești și nota de subsol, întrebi „dar de ce?” și nu te lași până nu înțelegi cum merge. De multe ori găsești răspunsul tocmai pentru că ți-a plăcut întrebarea.',
    },
    low: {
      title: 'Mergi direct la ce contează',
      text: 'Nu te încurci în teorii. Dacă merge, merge, iar dacă nu, vrei să știi pe ce apeși ca să meargă. Cât alții încă discută ce înseamnă, de fapt, o masă în familie, tu ai pus farfuriile.',
    },
  },
  frumos: {
    high: {
      title: 'Vezi ce alții nu văd',
      text: 'Te oprești în mijlocul trotuarului pentru o lumină pe un perete. O melodie îți poate schimba ziua, iar pentru o casă veche cobori cu o stație mai devreme. Lumea ta are mai multe detalii decât a celui care trece în grabă prin ea.',
    },
    low: {
      title: 'Nu te vrăjește ambalajul',
      text: 'La muzeu te uiți după ieșire și nu te prefaci că nu e așa. Între scaunul pe care stai bine și cel care arată bine, alegi fără emoții. E greu să-ți vândă cineva ceva prost doar pentru că e frumos.',
    },
  },
  noutate: {
    high: {
      title: 'Îți place să încerci',
      text: 'Din meniu alegi ce n-ai mai mâncat, iar drumul spre casă îl schimbi doar ca să vezi ce mai e pe acolo. Când se dau planurile peste cap, te uiți întâi ce a apărut nou. Cheful ăsta se ia: lângă tine ies din casă și oamenii comozi.',
    },
    low: {
      title: 'Știi ce-ți face bine',
      text: 'Ai o cafenea, un traseu și un fel de mâncare care nu te-au dezamăgit niciodată. Nu alergi după ce e nou doar pentru că e nou. Rămâi la ce ai ales destul cât să ajungi să te pricepi.',
    },
  },
};
