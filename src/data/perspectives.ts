import type { PerspectiveKind } from '../types/personality';

interface PerspectiveMeta {
  title: string;
  subtitle: string;
}

export const PERSPECTIVES: Record<PerspectiveKind, PerspectiveMeta> = {
  light: {
    title: 'Aspecte pozitive',
    subtitle: 'Ce ar spune despre tine cine te iubește',
  },
  shadow: {
    title: 'Aspecte negative',
    subtitle: 'Ce nu-ți spune nimeni în față',
  },
  moderate: {
    title: 'Privire moderată',
    subtitle: 'Cum ești într-o marți obișnuită',
  },
};
