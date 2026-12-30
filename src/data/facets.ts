import type { FacetId, FacetMeta } from '../types/personality';

/** Detaliile fiecărei trăsături. `valued` = capătul lăudat de obicei. */
export const FACETS: Record<FacetId, FacetMeta> = {
  sociabilitate: {
    label: 'Unde ți-e bine',
    poles: { low: 'În cerc mic', high: 'Printre mulți oameni' },
    valued: 'high',
  },
  initiativa: {
    label: 'Unde stai într-un grup',
    poles: { low: 'Pe bancheta din spate', high: 'La volan' },
    valued: 'high',
    doubleStandard: {
      pole: 'high',
      text: 'Când preia comanda o femeie, lumea o iartă uneori mai greu decât pe un bărbat.',
    },
  },
  ritm: {
    label: 'În ce ritm trăiești',
    poles: { low: 'Pe îndelete', high: 'Pe fugă' },
    valued: 'high',
  },
  empatie: {
    label: 'Cum trăiești problemele altora',
    poles: { low: 'De la distanță', high: 'Din plin' },
    valued: 'high',
  },
  blandete: {
    label: 'Cum vorbești cu oamenii',
    poles: { low: 'Pe șleau', high: 'Cu mănuși' },
    valued: 'high',
    doubleStandard: {
      pole: 'high',
      text: 'La un bărbat, lumea ia uneori blândețea drept slăbiciune.',
    },
  },
  incredere: {
    label: 'Cum dai încredere',
    poles: { low: 'Cu rezerve', high: 'Din prima' },
    valued: 'high',
  },
  ordine: {
    label: 'Unde îți stau lucrurile',
    poles: { low: 'Pe unde apucă', high: 'La locul lor' },
    valued: 'high',
    doubleStandard: {
      pole: 'low',
      text: 'La curățenie, lumea are uneori pretenții mai mari de la o femeie decât de la un bărbat.',
    },
  },
  disciplina: {
    label: 'Când te apuci de treabă',
    poles: { low: 'Pe ultima sută', high: 'Din prima clipă' },
    valued: 'high',
  },
  chibzuinta: {
    label: 'Cum te hotărăști',
    poles: { low: 'Pe loc', high: 'Cu chibzuință' },
    valued: 'high',
  },
  griji: {
    label: 'Unde îți lași grijile',
    poles: { low: 'La ușă', high: 'Sub pernă' },
    valued: 'low',
  },
  nervi: {
    label: 'Cum te enervezi',
    poles: { low: 'Cu greu', high: 'Din te miri ce' },
    valued: 'low',
    doubleStandard: {
      pole: 'high',
      text: 'Când își iese din fire o femeie, lumea o judecă uneori mai aspru decât pe un bărbat.',
    },
  },
  presiune: {
    label: 'Cum ești sub presiune',
    poles: { low: 'Cu capul limpede', high: 'Cu inima cât un purice' },
    valued: 'low',
  },
  curiozitate: {
    label: 'La ce îți stă mintea',
    poles: { low: 'La lucruri practice', high: 'La idei' },
    valued: 'high',
  },
  frumos: {
    label: 'Cum te uiți la ce e frumos',
    poles: { low: 'În treacăt', high: 'Cu gura căscată' },
    valued: 'high',
  },
  noutate: {
    label: 'Încotro te trage ața',
    poles: { low: 'Spre ce știi', high: 'Spre ce e nou' },
    valued: 'high',
  },
};
