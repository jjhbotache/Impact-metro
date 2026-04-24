export const WEIGHTS_STORAGE_KEY = 'utility-evaluator-weights-v2';
export const PROJECT_NAME_STORAGE_KEY = 'utility-evaluator-project-name-v1';
export const JUSTIFICATIONS_STORAGE_KEY = 'utility-evaluator-justifications-v1';

export const DEFAULT_PROJECT_NAME = '';
export const DEFAULT_WEIGHTS = [25, 25, 25, 25];

export const DEFAULT_JUSTIFICATIONS = {
  replicability: '',
  impact: '',
  maslow: '',
  scalability: ''
};

export const MASLOW_OPTIONS = [
  { value: 10, label: 'Fisiologicas', tier: 'nivel 1 - urgencia maxima' },
  { value: 8, label: 'Seguridad', tier: 'nivel 2 - alta urgencia' },
  { value: 6, label: 'Pertenencia', tier: 'nivel 3 - urgencia media' },
  { value: 4, label: 'Estima', tier: 'nivel 4 - urgencia moderada' },
  { value: 2, label: 'Autorrealizacion', tier: 'nivel 5 - aspiracional' }
];

export const CRITERIA_LABELS = [
  'Replicabilidad',
  'Impacto',
  'Tipo de necesidad',
  'Escalabilidad'
];

export const CRITERIA_COLORS = ['#c8f060', '#f0c060', '#c88cff', '#60c8ff'];
