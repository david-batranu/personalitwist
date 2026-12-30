import type { AxisId, AxisMeta } from '../types/personality';

export const AXIS_ORDER: AxisId[] = [
  'claritate',
  'empatie',
  'autonomie',
  'adaptabilitate',
  'intensitate',
  'autenticitate',
];

export const AXES_META: Record<AxisId, AxisMeta> = {
  claritate: {
    id: 'claritate',
    label: 'Claritate și rigoare',
    shortLabel: 'Claritate',
    lightLabel: 'Gândire structurată și luciditate',
    shadowLabel: 'Hipercritic și blocaj prin analiză',
    moderateLabel: 'Discernământ aplicat cu pragmatism',
    description: 'Modul în care separi faptele de zgomot, planifici și iei decizii în situații complexe.',
  },
  empatie: {
    id: 'empatie',
    label: 'Empatie și limite',
    shortLabel: 'Empatie',
    lightLabel: 'Ascultare atentă și sprijin real',
    shadowLabel: 'Retragere emoțională sau epuizare',
    moderateLabel: 'Căldură măsurată, cu granițe clare',
    description: 'Cât de ușor citești nevoile celorlalți fără să te pierzi pe tine în ele.',
  },
  autonomie: {
    id: 'autonomie',
    label: 'Autonomie și control',
    shortLabel: 'Autonomie',
    lightLabel: 'Inițiativă și coloană vertebrală',
    shadowLabel: 'Izolare defensivă și refuzul ajutorului',
    moderateLabel: 'Independență deschisă colaborării',
    description: 'Echilibrul dintre nevoia de a decide singur și capacitatea de a te baza pe oameni.',
  },
  adaptabilitate: {
    id: 'adaptabilitate',
    label: 'Adaptabilitate și schimbare',
    shortLabel: 'Adaptare',
    lightLabel: 'Flexibilitate inteligentă în haos',
    shadowLabel: 'Rigiditate sau ezitare cronică',
    moderateLabel: 'Ajustare lucidă fără a pierde direcția',
    description: 'Cum reacționezi când planul inițial cade și terenul se mișcă sub picioare.',
  },
  intensitate: {
    id: 'intensitate',
    label: 'Intensitate și presiune',
    shortLabel: 'Intensitate',
    lightLabel: 'Reziliență și standarde ridicate',
    shadowLabel: 'Presiune interioară și nerăbdare tăioasă',
    moderateLabel: 'Ritm sustenabil pe termen lung',
    description: 'Felul în care îți folosești energia atunci când miza crește și timpul se scurtează.',
  },
  autenticitate: {
    id: 'autenticitate',
    label: 'Autenticitate și adevăr',
    shortLabel: 'Autenticitate',
    lightLabel: 'Integritate și curajul opiniei',
    shadowLabel: 'Cinism sau tăcere diplomatică excesivă',
    moderateLabel: 'Sinceritate livrată cu tact și măsură',
    description: 'Cât de fidel rămâi propriilor valori atunci când e mai comod să taci sau să pozezi.',
  },
};
