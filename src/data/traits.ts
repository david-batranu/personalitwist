import type { TraitId, TraitMeta } from '../types/personality';

export const TRAIT_ORDER: TraitId[] = [
  'gandire',
  'oameni',
  'independenta',
  'schimbare',
  'ritm',
  'sinceritate',
];

export const TRAITS: Record<TraitId, TraitMeta> = {
  gandire: {
    id: 'gandire',
    label: 'Cum te hotărăști',
    poles: { low: 'Pe loc', high: 'Cu chibzuință' },
    everyday: {
      low: 'Te bazezi pe instinct, iar asta te scutește de multe nopți nedormite. Când dai greș, de obicei nu prima impresie e de vină, ci graba. O singură întrebare în plus, „ce fac dacă nu iese?”, te costă zece secunde.',
      middle:
        'La lucrurile mari te gândești, pe cele mici le hotărăști din mers. Uneori le mai încurci: stai o oră la meniu și semnezi contractul din picioare. În general însă simți când e cazul să te grăbești și când nu.',
      high: 'Te gândești înainte, și bine faci. Doar că întorci pe toate părțile și mașina, și șamponul. Păstrează lupa pentru deciziile pe care nu le poți da înapoi. La restul, varianta destul de bună chiar e destul de bună.',
    },
  },
  oameni: {
    id: 'oameni',
    label: 'Cum ești cu oamenii',
    poles: { low: 'Cu distanță', high: 'Aproape' },
    everyday: {
      low: 'Nu urăști oamenii, doar îi preferi în porții mici. Cu cine ai încredere te porți altfel, numai că trebuie să te cunoască cineva ca să afle. Un cuvânt cald de la tine face cât zece de la altcineva, tocmai pentru că vine rar.',
      middle:
        'Stai aproape de cine contează și păstrezi distanța cu restul. Poți să asculți o problemă până la capăt și poți să zici și „azi nu pot”. Nu mereu când trebuie, dar destul de des.',
      high: 'Ții la oameni și se vede. Nu ești nici victima casei, nici sfântul ei. Îți iese bine cât timp te pui și pe tine pe listă. Când uiți, vine oboseala, iar ceilalți o observă târziu. S-au obișnuit să întrebi tu „ce faci?”, nu invers.',
    },
  },
  independenta: {
    id: 'independenta',
    label: 'Pe cine te bazezi',
    poles: { low: 'Pe ceilalți', high: 'Pe tine' },
    everyday: {
      low: 'Îți e mai bine când nu pornești de la zero, și nu e nicio rușine în asta. Ține minte doar că oamenii îți dau păreri, nu note. După al treilea sfat ai aflat tot ce era de aflat. De acolo încolo alegi tu.',
      middle:
        'Te descurci pe cont propriu, dar știi și să pui mâna pe telefon. Uneori ceri ajutor prea târziu, alteori întrebi trei oameni deși aveai deja răspunsul. De cele mai multe ori o nimerești.',
      high: 'Te bazezi pe tine și, de obicei, ai de ce. Dar nu se dau puncte în plus pentru cărat fără ajutor. Cei din jur chiar ar pune umărul, numai că au auzit de prea multe ori „lasă, mă descurc”.',
    },
  },
  schimbare: {
    id: 'schimbare',
    label: 'Cum iei schimbarea',
    poles: { low: 'Rămâi la ce știi', high: 'Cauți ceva nou' },
    everyday: {
      low: 'Nu ești din alt secol. Vrei doar să știi de ce, înainte să arunci ceva care merge. Dacă primești un motiv bun și puțin timp, te schimbi. De multe ori te deranjează mai puțin schimbarea și mai mult că nu te-a întrebat nimeni.',
      middle:
        'Vrei ceva nou, dar cu plasă de siguranță: aceeași pizzerie, altă pizza. Te schimbi când vezi un rost și stai pe loc când nu-l vezi. Nu sună spectaculos, dar se trăiește foarte bine așa.',
      high: 'Noutatea îți dă energie, așa că n-are rost să te lupți cu ea. Dar ideile tale bune au nevoie de tine și în săptămâna a șasea, când nu mai e nimic de descoperit. Un pic de ordine îți lasă mai mult loc de joacă, nu mai puțin.',
    },
  },
  ritm: {
    id: 'ritm',
    label: 'Cât de tare tragi',
    poles: { low: 'Pe îndelete', high: 'În priză' },
    everyday: {
      low: 'Nu alergi doar ca să pari că ai treabă, și bine faci. Lucrurile importante ajung și ele la capăt, uneori cu emoții. Dacă le-ai începe cu două zile mai devreme, ai avea același rezultat și un puls normal.',
      middle:
        'Tragi tare când contează și o lași mai moale când nu. Mai ai și săptămâni în care le încurci, ca toată lumea. Dar știi cum arată o zi liberă și știi cum arată o treabă terminată. Nu mulți le știu pe amândouă.',
      high: 'Ce iese din mâna ta e bun, de obicei mai bun decât crezi. Nu trebuie să cobori ștacheta. Ajunge ca, după ce ai trecut-o, să te bucuri cinci minute înainte s-o ridici din nou.',
    },
  },
  sinceritate: {
    id: 'sinceritate',
    label: 'Cum spui ce crezi',
    poles: { low: 'Cu mănuși', high: 'Pe șleau' },
    everyday: {
      low: 'Îți alegi cuvintele, pentru că știi cât costă unul aruncat la nervi. Metoda e bună cât timp, până la urmă, chiar le și spui. Un „nu” spus luni doare mai puțin decât o supărare scoasă la iveală de Crăciun.',
      middle:
        'Despre bluza urâtă taci, despre decizia proastă nu. Știi să faci diferența și de multe ori nimerești și tonul. Când ajungi la capătul răbdării, mai scapi câte una, dar nu e regula casei.',
      high: 'Nu umbli din casă în casă cu adevărul în brațe. Îl spui când ți se pare că trebuie, doar că ți se pare cam des. Când îți alegi și momentul, oamenii te ascultă. Când nu, te ocolesc o săptămână.',
    },
  },
};
