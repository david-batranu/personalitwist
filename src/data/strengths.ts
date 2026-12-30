import type { Pole, StrengthContent, TraitId } from '../types/personality';

/** Ce ajută la fiecare capăt al fiecărei trăsături. */
export const STRENGTHS: Record<TraitId, Record<Pole, StrengthContent>> = {
  gandire: {
    high: {
      title: 'Vezi ce le scapă altora',
      text: 'Când un plan e prea frumos ca să fie adevărat, tu întrebi „și dacă plouă?”. Pe moment, întrebarea enervează. Peste trei luni, când chiar plouă, toată lumea se bucură că ai pus-o. Găsești problema înainte să coste, pentru că citești și pagina pe care n-o citește nimeni.',
    },
    low: {
      title: 'Te hotărăști repede',
      text: 'Cât ceilalți încă aleg un nume pentru grupul de WhatsApp, tu ai sunat, ai rezervat și ai trimis locația. Nu-ți trebuie toate datele ca să pornești și nu aștepți momentul perfect. Ai încredere în prima impresie, iar asta te duce la capăt cât alții încă trec plusuri și minusuri pe o listă.',
    },
  },
  oameni: {
    high: {
      title: 'Oamenii vin la tine',
      text: 'Intri într-o cameră și știi din trei secunde cine s-a certat cu cine. Observi când cineva n-a mai zis nimic de o săptămână și întrebi. Cu tine se vorbește ușor, chiar și despre lucruri grele. De asta sună telefonul la tine când e nevoie de cineva.',
    },
    low: {
      title: 'Judeci la rece',
      text: 'La o ceartă de familie, tu observi că toți vorbesc, de fapt, despre altceva. Nu iei partea cui strigă mai tare și nu duci acasă problemele tuturor. Când în jur e dramă, prinde bine cineva care întreabă calm „bun, și acum ce facem?”.',
    },
  },
  independenta: {
    high: {
      title: 'Te descurci cu ce ai',
      text: 'Dacă se strică ceva, te uiți întâi tu ce are. Nu aștepți să vină cineva să te salveze și nu-ți trebuie aplauze ca să mergi mai departe. Când crezi într-o decizie, te ții de ea și dacă toată masa ridică din sprâncene.',
    },
    low: {
      title: 'Lucrezi bine cu alții',
      text: 'Știi că două capete văd mai mult decât unul și nu ți se pare o rușine să întrebi. Înainte de o hotărâre mare suni pe cineva, asculți și abia apoi alegi. Lângă tine, oamenii simt că părerea lor contează, așa că data viitoare ți-o spun și fără să ceri.',
    },
  },
  schimbare: {
    high: {
      title: 'Ai mereu un plan B',
      text: 'S-a anulat zborul? Există un autobuz, o mătușă și o poveste mai bună decât vacanța inițială. Când pică planul, tu deja te distrezi cu următorul. Îți place să încerci lucruri noi, iar cheful ăsta se ia: lângă tine ies din casă și oamenii comozi.',
    },
    low: {
      title: 'Se poate conta pe tine',
      text: 'Dacă ai zis că vii la șapte, la șapte ești acolo. Pare puțin lucru, până îi numeri pe cei care fac la fel. Te ții de un obicei bun luni la rând, nu doar în prima săptămână din ianuarie. Datorită oamenilor ca tine merg lucrurile și luni dimineața.',
    },
  },
  ritm: {
    high: {
      title: 'Duci treaba la capăt',
      text: 'Când îți pasă de ceva, „merge și așa” nu intră în discuție. Faci mai mult decât ți s-a cerut, de multe ori fără să spui cuiva. Și tocmai când se îngroașă gluma și ceilalți își caută haina, tu te aduni și termini ce ai început.',
    },
    low: {
      title: 'Nu faci din țânțar armăsar',
      text: 'S-a vărsat cafeaua? O ștergi. La tine, o problemă mică rămâne mică. Știi și să te odihnești pe bune, fără telefon și fără lista de treburi în cap. Lângă tine se liniștesc și ceilalți, chiar dacă nu știu exact de ce.',
    },
  },
  sinceritate: {
    high: {
      title: 'Spui lucrurilor pe nume',
      text: 'Zici în ședință ce se zice pe hol. Cine te întreabă ceva află ce crezi, nu ce ar vrea să audă. Dacă te-a supărat ceva, se știe în zece minute, nu în zece luni. Pentru oricine a trăit printre aluzii și uși trântite, asta e o ușurare cât casa.',
    },
    low: {
      title: 'Știi cum s-o spui',
      text: 'Același lucru, spus marți la cafea, ajută, iar spus vineri la nervi, strică. Tu știi asta. Aștepți momentul, îți alegi cuvintele și reușești să dai o veste proastă fără ca omul să plece și cu o supărare. Din afară pare simplu. Nu e.',
    },
  },
};
