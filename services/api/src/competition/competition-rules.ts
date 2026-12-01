import { ChallengeType } from '@prisma/client';

export interface ChallengeOutcome {
  participationValid: boolean;
  objectiveAchieved: boolean;
  victory: boolean;
}

export interface ChallengeAward {
  pch: number;
  xpPerPartner: number;
}

export interface RankingTieBreak {
  mainVictories: number;
  victories: number;
  objectives: number;
  mainPerformance: number;
  completedChallenges: number;
}

export function getDoualaWeekKey(date: Date): string {
  const local = new Date(date.getTime() + 60 * 60 * 1000);
  const day = local.getUTCDay() || 7;
  local.setUTCDate(local.getUTCDate() - day + 1);
  return local.toISOString().slice(0, 10);
}

export function calculateChallengeAward(type: ChallengeType, outcome: ChallengeOutcome): ChallengeAward {
  if (outcome.victory && !outcome.objectiveAchieved) {
    throw new Error('Une victoire exige un objectif réussi.');
  }
  if (outcome.objectiveAchieved && !outcome.participationValid) {
    throw new Error('Un objectif réussi exige une participation valide.');
  }
  if (!outcome.participationValid) return { pch: 0, xpPerPartner: 0 };

  const basePch = 5 + (outcome.objectiveAchieved ? 10 : 0) + (outcome.victory ? 15 : 0);
  const multiplier = type === ChallengeType.MAIN ? 2 : 1;
  const baseXp = 10 + (outcome.objectiveAchieved ? 20 : 0) + (outcome.victory ? 30 : 0);
  const mainParticipationXp = type === ChallengeType.MAIN ? 50 : 0;

  return {
    pch: basePch * multiplier,
    xpPerPartner: baseXp + mainParticipationXp,
  };
}

export function compareCompetitionRankings(
  left: RankingTieBreak,
  right: RankingTieBreak,
): number {
  return (
    right.mainVictories - left.mainVictories ||
    right.victories - left.victories ||
    right.objectives - left.objectives ||
    right.mainPerformance - left.mainPerformance ||
    right.completedChallenges - left.completedChallenges
  );
}
