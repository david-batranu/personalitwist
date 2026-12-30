import type {
  ComparisonGroup,
  GroupNorm,
  ScaleId,
  ScaleNorm,
  TestMode,
} from '../types/personality';

/**
 * Generat de scripts/build-norms.mjs. Nu modifica de mână.
 *
 * Medii pe scala 1–5 din răspunsurile a 117294 de adulți (IPIP-NEO-300,
 * J. A. Johnson, https://osf.io/tbmh5/), cu pondere egală pe sexe și vârste.
 */
export const NORM_SAMPLE_SIZE = 117294;

export const NORMS: Record<TestMode, Record<ScaleId, ScaleNorm>> = {
  rapid: {
    extraversie: { mean: 3.131, sd: 0.721, weight: 0.861, certainty: 0.742 },
    sociabilitate: { mean: 3.159, sd: 1.002, weight: 0.694, restMean: 3.117, restSd: 0.757, restWeight: 0.188, certainty: 0.638 },
    initiativa: { mean: 3.391, sd: 0.961, weight: 0.748, restMean: 3.001, restSd: 0.744, restWeight: 0.097, certainty: 0.648 },
    ritm: { mean: 2.843, sd: 0.866, weight: 0.6, restMean: 3.275, restSd: 0.845, restWeight: 0.345, certainty: 0.632 },
    agreabilitate: { mean: 3.48, sd: 0.658, weight: 0.851, certainty: 0.724 },
    empatie: { mean: 4.043, sd: 0.785, weight: 0.649, restMean: 3.199, restSd: 0.767, restWeight: 0.294, certainty: 0.653 },
    blandete: { mean: 3.144, sd: 0.923, weight: 0.555, restMean: 3.648, restSd: 0.695, restWeight: 0.318, certainty: 0.562 },
    incredere: { mean: 3.253, sd: 0.927, weight: 0.72, restMean: 3.594, restSd: 0.695, restWeight: 0.196, certainty: 0.678 },
    constiinciozitate: { mean: 3.388, sd: 0.757, weight: 0.842, certainty: 0.708 },
    ordine: { mean: 3.288, sd: 1.108, weight: 0.723, restMean: 3.438, restSd: 0.781, restWeight: 0.127, certainty: 0.618 },
    disciplina: { mean: 3.233, sd: 1.068, weight: 0.728, restMean: 3.465, restSd: 0.796, restWeight: 0.203, certainty: 0.701 },
    chibzuinta: { mean: 3.642, sd: 0.933, weight: 0.635, restMean: 3.261, restSd: 0.925, restWeight: 0.247, certainty: 0.544 },
    neliniste: { mean: 2.791, sd: 0.864, weight: 0.859, certainty: 0.738 },
    griji: { mean: 2.777, sd: 1.054, weight: 0.454, restMean: 2.799, restSd: 0.872, restWeight: 0.414, certainty: 0.641 },
    nervi: { mean: 3.13, sd: 1.123, weight: 0.65, restMean: 2.622, restSd: 0.905, restWeight: 0.256, certainty: 0.666 },
    presiune: { mean: 2.468, sd: 0.959, weight: 0.629, restMean: 2.953, restSd: 0.96, restWeight: 0.265, certainty: 0.657 },
    deschidere: { mean: 3.714, sd: 0.72, weight: 0.857, certainty: 0.734 },
    curiozitate: { mean: 3.848, sd: 0.973, weight: 0.739, restMean: 3.646, restSd: 0.784, restWeight: 0.161, certainty: 0.67 },
    frumos: { mean: 3.882, sd: 1.045, weight: 0.72, restMean: 3.63, restSd: 0.762, restWeight: 0.079, certainty: 0.569 },
    noutate: { mean: 3.411, sd: 0.967, weight: 0.695, restMean: 3.865, restSd: 0.846, restWeight: 0.278, certainty: 0.662 }
  },
  complet: {
    extraversie: { mean: 3.125, sd: 0.662, weight: 0.894, certainty: 0.8 },
    sociabilitate: { mean: 3.041, sd: 0.953, weight: 0.804, restMean: 3.168, restSd: 0.672, restWeight: 0.097, certainty: 0.73 },
    initiativa: { mean: 3.444, sd: 0.857, weight: 0.783, restMean: 2.966, restSd: 0.688, restWeight: 0.118, certainty: 0.73 },
    ritm: { mean: 2.891, sd: 0.759, weight: 0.673, restMean: 3.243, restSd: 0.784, restWeight: 0.33, certainty: 0.73 },
    agreabilitate: { mean: 3.515, sd: 0.589, weight: 0.894, certainty: 0.8 },
    empatie: { mean: 4.001, sd: 0.742, weight: 0.691, restMean: 3.272, restSd: 0.67, restWeight: 0.3, certainty: 0.73 },
    blandete: { mean: 3.366, sd: 0.764, weight: 0.729, restMean: 3.59, restSd: 0.652, restWeight: 0.234, certainty: 0.73 },
    incredere: { mean: 3.179, sd: 0.86, weight: 0.771, restMean: 3.683, restSd: 0.613, restWeight: 0.168, certainty: 0.73 },
    constiinciozitate: { mean: 3.454, sd: 0.677, weight: 0.894, certainty: 0.8 },
    ordine: { mean: 3.447, sd: 0.949, weight: 0.81, restMean: 3.458, restSd: 0.69, restWeight: 0.082, certainty: 0.73 },
    disciplina: { mean: 3.334, sd: 0.904, weight: 0.761, restMean: 3.514, restSd: 0.703, restWeight: 0.158, certainty: 0.73 },
    chibzuinta: { mean: 3.582, sd: 0.778, weight: 0.731, restMean: 3.39, restSd: 0.802, restWeight: 0.205, certainty: 0.691 },
    neliniste: { mean: 2.733, sd: 0.79, weight: 0.894, certainty: 0.8 },
    griji: { mean: 3.081, sd: 0.932, weight: 0.52, restMean: 2.559, restSd: 0.806, restWeight: 0.401, certainty: 0.73 },
    nervi: { mean: 2.766, sd: 0.978, weight: 0.746, restMean: 2.716, restSd: 0.829, restWeight: 0.166, certainty: 0.73 },
    presiune: { mean: 2.351, sd: 0.87, weight: 0.705, restMean: 2.924, restSd: 0.845, restWeight: 0.2, certainty: 0.73 },
    deschidere: { mean: 3.739, sd: 0.629, weight: 0.894, certainty: 0.8 },
    curiozitate: { mean: 3.896, sd: 0.823, weight: 0.761, restMean: 3.66, restSd: 0.67, restWeight: 0.164, certainty: 0.73 },
    frumos: { mean: 3.893, sd: 0.857, weight: 0.806, restMean: 3.661, restSd: 0.68, restWeight: 0.014, certainty: 0.66 },
    noutate: { mean: 3.427, sd: 0.812, weight: 0.75, restMean: 3.894, restSd: 0.705, restWeight: 0.208, certainty: 0.73 }
  }
};

/** Aceleași medii, doar pentru femei și doar pentru bărbați. */
export const GROUP_NORMS: Record<
  Exclude<ComparisonGroup, 'toti'>,
  Record<TestMode, Record<ScaleId, GroupNorm>>
> = {
  femei: {
    rapid: {
      extraversie: { mean: 3.192, sd: 0.697 },
      sociabilitate: { mean: 3.245, sd: 0.973, restMean: 3.166, restSd: 0.736 },
      initiativa: { mean: 3.414, sd: 0.947, restMean: 3.081, restSd: 0.725 },
      ritm: { mean: 2.918, sd: 0.854, restMean: 3.329, restSd: 0.818 },
      agreabilitate: { mean: 3.576, sd: 0.633 },
      empatie: { mean: 4.204, sd: 0.715, restMean: 3.261, restSd: 0.763 },
      blandete: { mean: 3.191, sd: 0.923, restMean: 3.768, restSd: 0.659 },
      incredere: { mean: 3.331, sd: 0.922, restMean: 3.698, restSd: 0.662 },
      constiinciozitate: { mean: 3.406, sd: 0.764 },
      ordine: { mean: 3.339, sd: 1.129, restMean: 3.44, restSd: 0.782 },
      disciplina: { mean: 3.302, sd: 1.061, restMean: 3.458, restSd: 0.807 },
      chibzuinta: { mean: 3.577, sd: 0.938, restMean: 3.321, restSd: 0.933 },
      neliniste: { mean: 2.948, sd: 0.846 },
      griji: { mean: 2.973, sd: 1.035, restMean: 2.935, restSd: 0.858 },
      nervi: { mean: 3.221, sd: 1.096, restMean: 2.811, restSd: 0.891 },
      presiune: { mean: 2.649, sd: 0.957, restMean: 3.097, restSd: 0.937 },
      deschidere: { mean: 3.711, sd: 0.721 },
      curiozitate: { mean: 3.756, sd: 0.994, restMean: 3.689, restSd: 0.769 },
      frumos: { mean: 4.002, sd: 0.998, restMean: 3.566, restSd: 0.775 },
      noutate: { mean: 3.375, sd: 0.978, restMean: 3.879, restSd: 0.845 }
    },
    complet: {
      extraversie: { mean: 3.176, sd: 0.641 },
      sociabilitate: { mean: 3.115, sd: 0.929, restMean: 3.207, restSd: 0.655 },
      initiativa: { mean: 3.441, sd: 0.846, restMean: 3.044, restSd: 0.67 },
      ritm: { mean: 2.973, sd: 0.749, restMean: 3.278, restSd: 0.762 },
      agreabilitate: { mean: 3.626, sd: 0.562 },
      empatie: { mean: 4.177, sd: 0.665, restMean: 3.35, restSd: 0.666 },
      blandete: { mean: 3.481, sd: 0.754, restMean: 3.698, restSd: 0.619 },
      incredere: { mean: 3.219, sd: 0.867, restMean: 3.829, restSd: 0.569 },
      constiinciozitate: { mean: 3.476, sd: 0.679 },
      ordine: { mean: 3.505, sd: 0.966, restMean: 3.462, restSd: 0.686 },
      disciplina: { mean: 3.387, sd: 0.888, restMean: 3.52, restSd: 0.708 },
      chibzuinta: { mean: 3.536, sd: 0.779, restMean: 3.446, restSd: 0.805 },
      neliniste: { mean: 2.889, sd: 0.772 },
      griji: { mean: 3.285, sd: 0.895, restMean: 2.691, restSd: 0.797 },
      nervi: { mean: 2.863, sd: 0.958, restMean: 2.902, restSd: 0.81 },
      presiune: { mean: 2.519, sd: 0.872, restMean: 3.074, restSd: 0.817 },
      deschidere: { mean: 3.735, sd: 0.63 },
      curiozitate: { mean: 3.772, sd: 0.843, restMean: 3.716, restSd: 0.651 },
      frumos: { mean: 4.023, sd: 0.804, restMean: 3.591, restSd: 0.693 },
      noutate: { mean: 3.409, sd: 0.818, restMean: 3.898, restSd: 0.704 }
    }
  },
  barbati: {
    rapid: {
      extraversie: { mean: 3.07, sd: 0.74 },
      sociabilitate: { mean: 3.074, sd: 1.022, restMean: 3.068, restSd: 0.773 },
      initiativa: { mean: 3.368, sd: 0.974, restMean: 2.921, restSd: 0.754 },
      ritm: { mean: 2.768, sd: 0.871, restMean: 3.221, restSd: 0.869 },
      agreabilitate: { mean: 3.385, sd: 0.668 },
      empatie: { mean: 3.882, sd: 0.817, restMean: 3.136, restSd: 0.766 },
      blandete: { mean: 3.097, sd: 0.92, restMean: 3.528, restSd: 0.71 },
      incredere: { mean: 3.175, sd: 0.926, restMean: 3.49, restSd: 0.711 },
      constiinciozitate: { mean: 3.37, sd: 0.749 },
      ordine: { mean: 3.238, sd: 1.084, restMean: 3.436, restSd: 0.781 },
      disciplina: { mean: 3.165, sd: 1.071, restMean: 3.473, restSd: 0.785 },
      chibzuinta: { mean: 3.708, sd: 0.923, restMean: 3.201, restSd: 0.912 },
      neliniste: { mean: 2.635, sd: 0.853 },
      griji: { mean: 2.581, sd: 1.037, restMean: 2.662, restSd: 0.864 },
      nervi: { mean: 3.038, sd: 1.142, restMean: 2.434, restSd: 0.881 },
      presiune: { mean: 2.286, sd: 0.926, restMean: 2.81, restSd: 0.961 },
      deschidere: { mean: 3.716, sd: 0.72 },
      curiozitate: { mean: 3.94, sd: 0.943, restMean: 3.604, restSd: 0.797 },
      frumos: { mean: 3.761, sd: 1.077, restMean: 3.693, restSd: 0.743 },
      noutate: { mean: 3.447, sd: 0.955, restMean: 3.85, restSd: 0.847 }
    },
    complet: {
      extraversie: { mean: 3.075, sd: 0.678 },
      sociabilitate: { mean: 2.966, sd: 0.971, restMean: 3.129, restSd: 0.685 },
      initiativa: { mean: 3.448, sd: 0.868, restMean: 2.888, restSd: 0.697 },
      ritm: { mean: 2.81, sd: 0.761, restMean: 3.207, restSd: 0.804 },
      agreabilitate: { mean: 3.404, sd: 0.594 },
      empatie: { mean: 3.824, sd: 0.773, restMean: 3.195, restSd: 0.665 },
      blandete: { mean: 3.25, sd: 0.758, restMean: 3.481, restSd: 0.665 },
      incredere: { mean: 3.139, sd: 0.851, restMean: 3.537, restSd: 0.62 },
      constiinciozitate: { mean: 3.432, sd: 0.675 },
      ordine: { mean: 3.389, sd: 0.929, restMean: 3.453, restSd: 0.694 },
      disciplina: { mean: 3.28, sd: 0.916, restMean: 3.508, restSd: 0.697 },
      chibzuinta: { mean: 3.627, sd: 0.773, restMean: 3.335, restSd: 0.794 },
      neliniste: { mean: 2.577, sd: 0.778 },
      griji: { mean: 2.877, sd: 0.924, restMean: 2.426, restSd: 0.793 },
      nervi: { mean: 2.669, sd: 0.989, restMean: 2.53, restSd: 0.806 },
      presiune: { mean: 2.183, sd: 0.836, restMean: 2.773, restSd: 0.845 },
      deschidere: { mean: 3.742, sd: 0.628 },
      curiozitate: { mean: 4.019, sd: 0.784, restMean: 3.604, restSd: 0.684 },
      frumos: { mean: 3.762, sd: 0.888, restMean: 3.732, restSd: 0.66 },
      noutate: { mean: 3.445, sd: 0.805, restMean: 3.891, restSd: 0.706 }
    }
  }
};
