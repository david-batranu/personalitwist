import type { DomainId, DomainMeta } from '../types/personality';

export const DOMAIN_ORDER: DomainId[] = [
  'extraversie',
  'agreabilitate',
  'constiinciozitate',
  'neliniste',
  'deschidere',
];

/** Cele cinci trăsături mari. Niciun capăt nu e cel bun. */
export const DOMAINS: Record<DomainId, DomainMeta> = {
  extraversie: {
    label: 'Cum ești printre oameni',
    science: 'Extraversie',
    poles: { low: 'Pe tăcute', high: 'În prim-plan' },
    everyday: {
      low: 'Nu fugi de oameni, doar îi iei cu porția. Într-o încăpere plină nu te bagi în față, iar după o zi cu lume multă îți trebuie una fără. Nu e ceva de reparat. Atât doar că, din afară, tăcerea poate părea supărare.',
      middle:
        'La o petrecere stai până la tort, nu până la micul dejun. Poți să deschizi vorba și poți să taci, depinde cine e la masă și cât ai dormit. Cei mai mulți oameni sunt pe aici, doar că nu se scriu articole despre ei.',
      high: 'Ai energie și o pui la bătaie printre oameni: vorbești, pornești lucruri, tragi lumea după tine. De obicei e bine. Când e prea mult, nu observi tu, observă ceilalți. Dacă cineva a deschis gura de două ori și n-a apucat să zică nimic, e rândul lui.',
    },
  },
  agreabilitate: {
    label: 'Cum te porți cu ceilalți',
    science: 'Agreabilitate',
    poles: { low: 'Cu garda sus', high: 'Cu inima deschisă' },
    everyday: {
      low: 'Nu te topești la prima lacrimă și nu crezi tot ce auzi. Cine te cunoaște știe că nu e răutate, e un filtru. Doar că filtrul oprește și lucruri bune. Măcar o dată pe lună, lasă pe cineva să treacă fără control.',
      middle:
        'Te porți frumos, dar nu din oficiu. Ajuți, ai încredere, găsești o vorbă bună, până se îngroașă gluma. Atunci se vede că ai și colți. Pentru cei din jur e o combinație sănătoasă: știu la ce să se aștepte.',
      high: 'Crezi că oamenii sunt, în mare, de treabă, iar pe lângă tine chiar devin puțin mai buni. Asta nu te obligă să duci totul în spate. Ai grijă să fii și tu pe lista celor cu care te porți frumos.',
    },
  },
  constiinciozitate: {
    label: 'Cum îți faci treaba',
    science: 'Conștiinciozitate',
    poles: { low: 'Din mers', high: 'Cu plan' },
    everyday: {
      low: 'Planurile tale sunt mai degrabă sugestii. Te descurci din mers și de multe ori iese. Când nu iese, nu-ți lipsește mintea, îți lipsesc două zile. Începe mai devreme exact lucrurile care contează și lasă restul cum e.',
      middle:
        'Ai ordine unde îți pasă și un sertar despre care nu vorbim. Lucrurile importante le faci la timp, pe celelalte când le vine rândul. Nu e disciplină de armată și nici haos. Așa trăiesc mai toți oamenii care par că se descurcă.',
      high: 'Ce promiți se face, și de obicei se face bine. Lumea se bazează pe tine tocmai pentru că nu trebuie să te întrebe de două ori. Numai că nu tot ce e pe listă merită să fie acolo. Săptămâna asta, taie un rând fără să-l faci.',
    },
  },
  neliniste: {
    label: 'Cum iei lucrurile',
    science: 'Instabilitate emoțională (nevrotism)',
    poles: { low: 'Cu calm', high: 'Cu sufletul la gură' },
    everyday: {
      low: 'Lucrurile te ating, dar nu te dărâmă. Te scuturi și mergi mai departe, iar ceilalți se sprijină de tine ca de un perete bun. Ține minte doar că, dacă nu pari niciodată la ananghie, nimeni n-o să te întrebe dacă ai nevoie de ceva. Va trebui să spui tu.',
      middle:
        'Îți faci griji când ai de ce și, câteodată, și când n-ai. La greu te ții, la mărunțișuri mai scârțâi. Pe scurt, reacționezi ca un om obișnuit, nu ca un călugăr și nu ca o alarmă de mașină.',
      high: 'Simți lucrurile repede și cu volumul dat la maximum. Observi din timp ce nu e în regulă, dar plătești cu zile obositoare. Te ajută lucrurile plictisitoare: somn, mers pe jos, un om cu care să vorbești. Dacă ține de mult și ți-e greu, vorbește cu un psiholog. Nu trebuie să fie grav ca să ceri ajutor.',
    },
  },
  deschidere: {
    label: 'Unde te duce curiozitatea',
    science: 'Deschidere la experiență',
    poles: { low: 'Pe drumuri știute', high: 'Pe drumuri noi' },
    everyday: {
      low: 'Îți place ce e concret și ce ai verificat. Nu-ți trebuie un eseu ca să te bucuri de o friptură. Din afară poate părea că nu te interesează, când tu vrei doar să știi la ce folosește. Încearcă din când în când ceva fără niciun folos. S-ar putea să-ți placă tocmai de asta.',
      middle:
        'Vrei ceva nou, dar cu plasă de siguranță: aceeași pizzerie, altă pizza. O discuție despre sensul vieții merge, dacă are și o oră la care se termină. Iei din amândouă lumile ce îți trebuie și nu e deloc rău așa.',
      high: 'Te atrag ideile, lucrurile frumoase și tot ce n-ai încercat încă. Viața nu e plictisitoare pe lângă tine. Doar că lumea obișnuită, cu facturi și farfurii, ți se pare uneori prea mică. Acolo locuiesc însă și oamenii tăi, așa că mai treci pe acasă.',
    },
  },
};
