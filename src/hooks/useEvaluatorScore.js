import { useMemo } from 'react';
import { clamp, getScoreColor, getScoreLabel, normalizeNumber } from '../lib/evaluator-utils';

export function useEvaluatorScore({
  replicability,
  scalability,
  populationTotal,
  populationReached,
  selectedMaslowValue,
  weights
}) {
  const totalPopulationSafe = useMemo(() => {
    return Math.max(1, normalizeNumber(populationTotal, 1));
  }, [populationTotal]);

  const reachedPopulationSafe = useMemo(() => {
    return clamp(normalizeNumber(populationReached, 0), 0, totalPopulationSafe);
  }, [populationReached, totalPopulationSafe]);

  const impactPercent = useMemo(() => {
    return (reachedPopulationSafe / totalPopulationSafe) * 100;
  }, [reachedPopulationSafe, totalPopulationSafe]);

  const impactScore = useMemo(() => {
    return impactPercent / 10;
  }, [impactPercent]);

  const scores = useMemo(() => {
    return [replicability, impactScore, selectedMaslowValue, scalability];
  }, [replicability, impactScore, selectedMaslowValue, scalability]);

  const weightSum = useMemo(() => {
    return weights.reduce((acc, value) => acc + value, 0);
  }, [weights]);

  const normalizedWeights = useMemo(() => {
    if (weightSum <= 0) {
      return [0, 0, 0, 0];
    }

    return weights.map((value) => value / weightSum);
  }, [weights, weightSum]);

  const finalScore = useMemo(() => {
    const weightedScore = scores.reduce((acc, score, index) => {
      return acc + score * normalizedWeights[index];
    }, 0);

    return clamp(weightedScore, 0, 10);
  }, [scores, normalizedWeights]);

  const validWeights = Math.abs(weightSum - 100) < 0.5;
  const scoreColor = getScoreColor(finalScore);
  const scoreLabel = validWeights
    ? getScoreLabel(finalScore)
    : `Ponderados en ${weightSum.toFixed(1)}% (ajusta a 100%)`;

  const chipClass = validWeights
    ? 'border-[#c8f06066] text-[#c8f060]'
    : 'border-[#f0606066] text-[#f06060]';

  const breakdownValues = [
    replicability.toFixed(1),
    impactScore.toFixed(2),
    selectedMaslowValue.toFixed(1),
    scalability.toFixed(1)
  ];

  return {
    impactPercent,
    scores,
    weightSum,
    finalScore,
    validWeights,
    scoreColor,
    scoreLabel,
    chipClass,
    breakdownValues
  };
}
