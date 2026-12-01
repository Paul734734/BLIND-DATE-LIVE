import {
  QuestionnaireDefinition,
  QuestionnaireQuestion,
} from '../questionnaire/questionnaire.types';

export type CategoryWeights = Record<string, number>;

function similarity(
  question: QuestionnaireQuestion,
  left: unknown,
  right: unknown,
): number | null {
  if (left === undefined || right === undefined || left === null || right === null) {
    return null;
  }

  if (question.type === 'BOOLEAN' || question.type === 'SINGLE_CHOICE') {
    return left === right ? 100 : 0;
  }

  if (question.type === 'MULTIPLE_CHOICE') {
    if (!Array.isArray(left) || !Array.isArray(right)) return null;
    const a = new Set(left.filter((value): value is string => typeof value === 'string'));
    const b = new Set(right.filter((value): value is string => typeof value === 'string'));
    const union = new Set([...a, ...b]);
    if (union.size === 0) return null;
    const intersection = [...a].filter((value) => b.has(value)).length;
    return (intersection / union.size) * 100;
  }

  if (question.type === 'SCALE') {
    if (
      typeof left !== 'number' ||
      typeof right !== 'number' ||
      !Number.isFinite(left) ||
      !Number.isFinite(right) ||
      typeof question.min !== 'number' ||
      typeof question.max !== 'number' ||
      question.max <= question.min
    ) {
      return null;
    }
    const a = Math.min(question.max, Math.max(question.min, left));
    const b = Math.min(question.max, Math.max(question.min, right));
    return 100 - (Math.abs(a - b) / (question.max - question.min)) * 100;
  }

  return null;
}

export function calculateCompatibility(
  definition: QuestionnaireDefinition,
  answersA: Record<string, unknown>,
  answersB: Record<string, unknown>,
  weights: CategoryWeights,
): number | null {
  const totals = new Map<string, { score: number; count: number }>();

  for (const section of definition.sections) {
    for (const question of section.questions) {
      const weight = weights[question.category] ?? 0;
      if (weight <= 0) continue;

      const score = similarity(question, answersA[question.id], answersB[question.id]);
      if (score === null) continue;

      const current = totals.get(question.category) ?? { score: 0, count: 0 };
      current.score += score;
      current.count += 1;
      totals.set(question.category, current);
    }
  }

  let weightedScore = 0;
  let availableWeight = 0;

  for (const [category, total] of totals) {
    const weight = weights[category] ?? 0;
    if (weight <= 0 || total.count === 0) continue;
    weightedScore += (total.score / total.count) * weight;
    availableWeight += weight;
  }

  if (availableWeight === 0) return null;
  return Math.round(weightedScore / availableWeight);
}
