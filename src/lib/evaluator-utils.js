import { CRITERIA_LABELS, DEFAULT_JUSTIFICATIONS, DEFAULT_WEIGHTS } from './evaluator-constants';

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function normalizeNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

export function sanitizeWeights(candidate) {
  if (!Array.isArray(candidate) || candidate.length !== DEFAULT_WEIGHTS.length) {
    return [...DEFAULT_WEIGHTS];
  }

  return candidate.map((value) => clamp(normalizeNumber(value, 0), 0, 100));
}

export function sanitizeProjectName(value) {
  if (typeof value !== 'string') {
    return '';
  }

  return value.slice(0, 80);
}

export function sanitizeJustifications(candidate) {
  if (!candidate || typeof candidate !== 'object') {
    return { ...DEFAULT_JUSTIFICATIONS };
  }

  return {
    replicability: typeof candidate.replicability === 'string' ? candidate.replicability : '',
    impact: typeof candidate.impact === 'string' ? candidate.impact : '',
    maslow: typeof candidate.maslow === 'string' ? candidate.maslow : '',
    scalability: typeof candidate.scalability === 'string' ? candidate.scalability : ''
  };
}

export function getScoreColor(score) {
  if (score >= 7) {
    return '#c8f060';
  }

  if (score >= 4) {
    return '#f0c060';
  }

  return '#f06060';
}

export function getScoreLabel(score) {
  if (score >= 8) {
    return 'Impacto excelente';
  }

  if (score >= 6) {
    return 'Buen impacto comunitario';
  }

  if (score >= 4) {
    return 'Impacto moderado';
  }

  if (score >= 2) {
    return 'Impacto bajo';
  }

  return 'Impacto muy bajo';
}

export function buildWeightsDisclaimer(weights) {
  return CRITERIA_LABELS.map((label, index) => {
    const weight = normalizeNumber(weights[index], 0);
    return `${label} ${weight.toFixed(1)}%`;
  }).join(' | ');
}
