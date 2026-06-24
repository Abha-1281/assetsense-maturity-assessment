import { DIMENSIONS, MATURITY_LEVELS } from '../data/questions';

export function computeScores(answers) {
  const dimensionScores = {};

  DIMENSIONS.forEach((dim) => {
    const scores = dim.questions.map((q) => answers[q.id] ?? 1);
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    dimensionScores[dim.id] = +avg.toFixed(2);
  });

  const overall =
    Object.values(dimensionScores).reduce((a, b) => a + b, 0) /
    Object.keys(dimensionScores).length;

  return { dimensionScores, overall: +overall.toFixed(2) };
}

export function getMaturityLevel(score) {
  return MATURITY_LEVELS.find((l) => score >= l.range[0] && score < l.range[1]) ?? MATURITY_LEVELS[3];
}

export function getWeakestDimensions(dimensionScores) {
  return Object.entries(dimensionScores)
    .sort(([, a], [, b]) => a - b)
    .slice(0, 3)
    .map(([id, score]) => ({ id, score, dim: DIMENSIONS.find((d) => d.id === id) }));
}

export function getRadarData(dimensionScores) {
  return DIMENSIONS.map((dim) => ({
    dimension: dim.label.replace(' & ', ' &\n'),
    score: dimensionScores[dim.id] ?? 0,
    fullMark: 5,
  }));
}

export function scoreToPercent(score) {
  return Math.round(((score - 1) / 4) * 100);
}
