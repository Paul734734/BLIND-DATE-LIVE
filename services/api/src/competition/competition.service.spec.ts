import {
  ChallengeParticipationStatus,
  ChallengeStatus,
  ChallengeType,
  CompetitionSeasonStatus,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CompetitionService } from './competition.service';

describe('CompetitionService', () => {
  const transaction = {
    challengeParticipation: { update: jest.fn() },
    competitionPointEntry: {
      create: jest.fn(),
      createMany: jest.fn(),
      findMany: jest.fn(),
    },
    auditLog: { create: jest.fn() },
    competitionDivisionCycle: { create: jest.fn() },
    couple: { update: jest.fn() },
  };

  const prisma = {
    competitionSeason: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      update: jest.fn(),
      count: jest.fn(),
      findMany: jest.fn(),
    },
    competitionChallenge: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
    },
    challengeParticipation: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    competitionPointEntry: {
      aggregate: jest.fn(),
      findMany: jest.fn(),
    },
    couple: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
    },
    auditLog: { create: jest.fn() },
    $transaction: jest.fn((callback: (tx: typeof transaction) => unknown) => callback(transaction)),
  };

  const service = new CompetitionService(prisma as unknown as PrismaService);

  beforeEach(() => {
    jest.clearAllMocks();
    transaction.challengeParticipation.update.mockResolvedValue({ id: 'participation-1' });
    transaction.competitionPointEntry.create.mockResolvedValue({ id: 'point-1' });
    transaction.competitionPointEntry.createMany.mockResolvedValue({ count: 2 });
    transaction.auditLog.create.mockResolvedValue({ id: 'audit-1' });
  });

  it('creates a ten-week season', async () => {
    const startsAt = new Date('2026-12-07T00:00:00.000Z');
    const endsAt = new Date(startsAt.getTime() + 70 * 24 * 60 * 60 * 1000);
    prisma.competitionSeason.create.mockResolvedValue({ id: 'season-1' });

    await service.createSeason(
      {
        number: 1,
        name: 'Saison 1',
        rulesVersion: '1.0',
        startsAt: startsAt.toISOString(),
        endsAt: endsAt.toISOString(),
      },
      'admin-1',
    );

    expect(prisma.competitionSeason.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ number: 1, name: 'Saison 1', createdById: 'admin-1' }),
      }),
    );
  });

  it('rejects a season that does not last exactly ten weeks', async () => {
    await expect(
      service.createSeason(
        {
          number: 2,
          name: 'Saison incorrecte',
          rulesVersion: '1.0',
          startsAt: '2026-12-07T00:00:00.000Z',
          endsAt: '2027-01-07T00:00:00.000Z',
        },
        'admin-1',
      ),
    ).rejects.toThrow('Une saison de référence dure dix semaines.');
    expect(prisma.competitionSeason.create).not.toHaveBeenCalled();
  });

  it('awards the published main-challenge barème to a validated couple', async () => {
    prisma.challengeParticipation.findUnique.mockResolvedValue({
      id: 'participation-1',
      challengeId: 'challenge-1',
      coupleId: 'couple-1',
      status: ChallengeParticipationStatus.SUBMITTED,
      challenge: {
        id: 'challenge-1',
        seasonId: 'season-1',
        title: 'Défi principal',
        type: ChallengeType.DUO,
        isMain: true,
        status: ChallengeStatus.CLOSED,
        closesAt: new Date('2026-11-30T10:00:00.000Z'),
        season: { status: CompetitionSeasonStatus.ACTIVE },
      },
      couple: {
        userAId: 'user-a',
        userBId: 'user-b',
        userA: {},
        userB: {},
      },
      submissions: [{ id: 'submission-a' }, { id: 'submission-b' }],
    });

    const result = await service.evaluateParticipation(
      'participation-1',
      { participationValid: true, objectiveAchieved: true, victory: true },
      'admin-1',
    );

    expect(result.award).toEqual({ pch: 60, xpPerPartner: 110 });
    expect(transaction.competitionPointEntry.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ amount: 60, pointType: 'PCH' }),
      }),
    );
    expect(transaction.competitionPointEntry.createMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.arrayContaining([
          expect.objectContaining({ userId: 'user-a', amount: 110, pointType: 'XP' }),
          expect.objectContaining({ userId: 'user-b', amount: 110, pointType: 'XP' }),
        ]),
      }),
    );
  });

  it('preserves a fractional arithmetic mean for individual challenges', async () => {
    prisma.challengeParticipation.findUnique.mockResolvedValue({
      id: 'participation-individual',
      challengeId: 'challenge-individual',
      coupleId: 'couple-1',
      status: ChallengeParticipationStatus.SUBMITTED,
      challenge: {
        id: 'challenge-individual',
        seasonId: 'season-1',
        title: 'Défi individuel',
        type: ChallengeType.INDIVIDUAL,
        isMain: false,
        status: ChallengeStatus.CLOSED,
        closesAt: new Date('2026-11-30T10:00:00.000Z'),
        rubric: { successThreshold: 70, victoryThreshold: 90 },
        season: { status: CompetitionSeasonStatus.ACTIVE },
      },
      couple: {
        userAId: 'user-a',
        userBId: 'user-b',
        userA: {},
        userB: {},
      },
      submissions: [{ id: 'submission-a' }, { id: 'submission-b' }],
    });

    const result = await service.evaluateParticipation(
      'participation-individual',
      {
        participationValid: true,
        objectiveAchieved: true,
        victory: false,
        scoreA: 75,
        scoreB: 76,
      },
      'admin-1',
    );

    expect(result.award).toEqual({ pch: 15, xpPerPartner: 30 });
    expect(transaction.challengeParticipation.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ coupleScore: 75.5 }),
      }),
    );
  });

  it('requires both partner responses before positive validation', async () => {
    prisma.challengeParticipation.findUnique.mockResolvedValue({
      id: 'participation-2',
      status: ChallengeParticipationStatus.SUBMITTED,
      challenge: {
        id: 'challenge-2',
        seasonId: 'season-1',
        title: 'Défi duo',
        type: ChallengeType.DUO,
        isMain: false,
        status: ChallengeStatus.CLOSED,
        closesAt: new Date('2026-11-30T10:00:00.000Z'),
        season: { status: CompetitionSeasonStatus.ACTIVE },
      },
      couple: { userAId: 'user-a', userBId: 'user-b', userA: {}, userB: {} },
      submissions: [{ id: 'submission-a' }],
    });

    await expect(
      service.evaluateParticipation(
        'participation-2',
        { participationValid: true, objectiveAchieved: false, victory: false },
        'admin-1',
      ),
    ).rejects.toThrow('Les deux partenaires doivent avoir envoyé leur réponse avant validation.');
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('does not evaluate a result twice', async () => {
    prisma.challengeParticipation.findUnique.mockResolvedValue({
      id: 'participation-3',
      status: ChallengeParticipationStatus.VALIDATED,
      challenge: {},
      couple: {},
      submissions: [],
    });

    await expect(
      service.evaluateParticipation(
        'participation-3',
        { participationValid: true, objectiveAchieved: false, victory: false },
        'admin-1',
      ),
    ).rejects.toThrow('Cette participation a déjà été évaluée.');
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
