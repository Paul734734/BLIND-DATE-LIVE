import { ChallengeType } from '@prisma/client';
import {
  calculateChallengeAward,
  compareCompetitionRankings,
  getDoualaWeekKey,
} from './competition-rules';

describe('competition rules', () => {
  it('calculates the normal challenge PCH and XP bars', () => {
    expect(calculateChallengeAward(ChallengeType.DUO, false, {
      participationValid: true,
      objectiveAchieved: true,
      victory: true,
    })).toEqual({ pch: 30, xpPerPartner: 60 });
  });

  it('doubles PCH and applies the main challenge XP bonus', () => {
    expect(calculateChallengeAward(ChallengeType.DUO, true, {
      participationValid: true,
      objectiveAchieved: true,
      victory: true,
    })).toEqual({ pch: 60, xpPerPartner: 110 });
  });

  it('does not award points for an invalid participation', () => {
    expect(calculateChallengeAward(ChallengeType.INDIVIDUAL, false, {
      participationValid: false,
      objectiveAchieved: false,
      victory: false,
    })).toEqual({ pch: 0, xpPerPartner: 0 });
  });

  it('uses the Monday of the Africa/Douala week', () => {
    expect(getDoualaWeekKey(new Date('2026-12-01T12:00:00.000Z'))).toBe('2026-11-30');
  });

  it('applies the official tie-break order', () => {
    expect(compareCompetitionRankings(
      { mainVictories: 1, victories: 2, objectives: 3, mainPerformance: 70, completedChallenges: 4 },
      { mainVictories: 2, victories: 0, objectives: 0, mainPerformance: 0, completedChallenges: 0 },
    )).toBeGreaterThan(0);
  });
});
