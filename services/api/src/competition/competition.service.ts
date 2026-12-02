import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  AccountStatus,
  Prisma,
  ChallengeParticipationStatus,
  ChallengeStatus,
  ChallengeType,
  CompetitionDivision,
  CompetitionPointType,
  CompetitionSeasonStatus,
  CoupleStatus,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { CreateSeasonDto } from './dto/create-season.dto';
import { EvaluateParticipationDto } from './dto/evaluate-participation.dto';
import { SubmitChallengeResponseDto } from './dto/submit-challenge-response.dto';
import { calculateChallengeAward, compareCompetitionRankings, getDoualaWeekKey } from './competition-rules';

const divisionOrder: CompetitionDivision[] = [
  CompetitionDivision.BRONZE,
  CompetitionDivision.SILVER,
  CompetitionDivision.GOLD,
];

@Injectable()
export class CompetitionService {
  constructor(private readonly prisma: PrismaService) {}

  async listSeasons() {
    return this.prisma.competitionSeason.findMany({
      include: { _count: { select: { challenges: true } } },
      orderBy: { number: 'desc' },
    });
  }

  async listSeasonChallenges(seasonId: string) {
    await this.getSeason(seasonId);
    return this.prisma.competitionChallenge.findMany({
      where: { seasonId },
      include: { _count: { select: { participations: true } } },
      orderBy: [{ opensAt: 'asc' }, { version: 'asc' }],
    });
  }

  async listChallengeParticipations(challengeId: string) {
    await this.getChallenge(challengeId);
    return this.prisma.challengeParticipation.findMany({
      where: { challengeId },
      include: {
        couple: {
          select: {
            id: true,
            userA: { select: { firstName: true } },
            userB: { select: { firstName: true } },
          },
        },
        submissions: {
          select: {
            id: true,
            response: true,
            submittedAt: true,
            user: { select: { firstName: true } },
          },
          orderBy: { submittedAt: 'asc' },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async createSeason(input: CreateSeasonDto, actorId: string) {
    const startsAt = new Date(input.startsAt);
    const endsAt = new Date(input.endsAt);
    const tenWeeksMs = 70 * 24 * 60 * 60 * 1000;
    if (endsAt.getTime() - startsAt.getTime() !== tenWeeksMs) {
      throw new BadRequestException('Une saison de référence dure dix semaines.');
    }
    return this.prisma.competitionSeason.create({
      data: {
        number: input.number,
        name: input.name.trim(),
        rulesVersion: input.rulesVersion.trim(),
        startsAt,
        endsAt,
        createdById: actorId,
      },
    });
  }

  async publishSeason(seasonId: string, actorId: string) {
    const season = await this.getSeason(seasonId);
    if (season.status !== CompetitionSeasonStatus.DRAFT) {
      throw new ConflictException('Seule une saison en brouillon peut être publiée.');
    }
    const challenges = await this.prisma.competitionChallenge.count({
      where: { seasonId, status: ChallengeStatus.PUBLISHED },
    });
    if (challenges === 0) {
      throw new ConflictException('Publiez au moins un défi avant de publier la saison.');
    }
    const published = await this.prisma.competitionSeason.update({
      where: { id: seasonId },
      data: { status: CompetitionSeasonStatus.PUBLISHED, publishedAt: new Date() },
    });
    await this.audit(actorId, 'COMPETITION_SEASON_PUBLISHED', 'competition_season', seasonId);
    return published;
  }

  async activateSeason(seasonId: string, actorId: string) {
    const season = await this.getSeason(seasonId);
    const now = new Date();
    if (season.status !== CompetitionSeasonStatus.PUBLISHED || season.startsAt > now || season.endsAt <= now) {
      throw new ConflictException('La saison publiée doit être dans sa période officielle.');
    }
    const active = await this.prisma.competitionSeason.findFirst({
      where: { status: CompetitionSeasonStatus.ACTIVE, id: { not: seasonId } },
      select: { id: true },
    });
    if (active) throw new ConflictException('Une autre saison est déjà active.');
    const result = await this.prisma.competitionSeason.update({
      where: { id: seasonId },
      data: { status: CompetitionSeasonStatus.ACTIVE },
    });
    await this.audit(actorId, 'COMPETITION_SEASON_ACTIVATED', 'competition_season', seasonId);
    return result;
  }

  async completeSeason(seasonId: string, actorId: string) {
    const season = await this.getSeason(seasonId);
    if (season.status !== CompetitionSeasonStatus.ACTIVE || season.endsAt > new Date()) {
      throw new ConflictException('La saison active doit avoir atteint sa date de clôture.');
    }
    const [openChallenges, pendingParticipations] = await Promise.all([
      this.prisma.competitionChallenge.count({
        where: { seasonId, status: ChallengeStatus.PUBLISHED },
      }),
      this.prisma.challengeParticipation.count({
        where: {
          challenge: { seasonId },
          status: { in: [ChallengeParticipationStatus.REGISTERED, ChallengeParticipationStatus.SUBMITTED] },
        },
      }),
    ]);
    if (openChallenges > 0 || pendingParticipations > 0) {
      throw new ConflictException('Fermez tous les défis et évaluez les participations avant la clôture de saison.');
    }
    const completed = await this.prisma.competitionSeason.update({
      where: { id: seasonId },
      data: { status: CompetitionSeasonStatus.COMPLETED },
    });
    await this.audit(actorId, 'COMPETITION_SEASON_COMPLETED', 'competition_season', seasonId);
    return completed;
  }

  async createChallenge(input: CreateChallengeDto, actorId: string) {
    const season = await this.getSeason(input.seasonId);
    if (season.status !== CompetitionSeasonStatus.DRAFT && season.status !== CompetitionSeasonStatus.PUBLISHED && season.status !== CompetitionSeasonStatus.ACTIVE) {
      throw new ConflictException('La saison ne permet plus de créer des défis.');
    }
    const opensAt = new Date(input.opensAt);
    const closesAt = new Date(input.closesAt);
    if (opensAt >= closesAt || opensAt < season.startsAt || closesAt > season.endsAt) {
      throw new BadRequestException('Les dates du défi doivent être comprises dans la saison.');
    }
    this.validateRubric(input.type, input.rubric);
    const latest = await this.prisma.competitionChallenge.findFirst({
      where: { seasonId: input.seasonId },
      orderBy: { version: 'desc' },
      select: { version: true },
    });
    return this.prisma.competitionChallenge.create({
      data: {
        seasonId: input.seasonId,
        version: (latest?.version ?? 0) + 1,
        title: input.title.trim(),
        description: input.description?.trim(),
        type: input.type,
        isMain: input.isMain ?? false,
        opensAt,
        closesAt,
        rubric: input.rubric as Prisma.InputJsonObject,
        createdById: actorId,
      },
    });
  }

  async publishChallenge(challengeId: string, actorId: string) {
    const challenge = await this.getChallenge(challengeId);
    if (challenge.status !== ChallengeStatus.DRAFT) {
      throw new ConflictException('Seul un défi en brouillon peut être publié.');
    }
    if (challenge.opensAt <= new Date() || challenge.closesAt <= new Date()) {
      throw new ConflictException('Un défi doit être publié avant son ouverture.');
    }
    if (challenge.season.status === CompetitionSeasonStatus.COMPLETED ||
        challenge.season.status === CompetitionSeasonStatus.ARCHIVED) {
      throw new ConflictException('La saison est clôturée.');
    }
    const published = await this.prisma.competitionChallenge.update({
      where: { id: challengeId },
      data: { status: ChallengeStatus.PUBLISHED, publishedAt: new Date() },
    });
    await this.audit(actorId, 'COMPETITION_CHALLENGE_PUBLISHED', 'competition_challenge', challengeId);
    return published;
  }

  async closeChallenge(challengeId: string, actorId: string) {
    const challenge = await this.getChallenge(challengeId);
    if (challenge.status !== ChallengeStatus.PUBLISHED || challenge.closesAt > new Date()) {
      throw new ConflictException('Le défi doit être publié et sa période terminée.');
    }
    const result = await this.prisma.competitionChallenge.update({
      where: { id: challengeId },
      data: { status: ChallengeStatus.CLOSED },
    });
    await this.audit(actorId, 'COMPETITION_CHALLENGE_CLOSED', 'competition_challenge', challengeId);
    return result;
  }

  async listChallenges(userId: string) {
    const now = new Date();
    const challenges = await this.prisma.competitionChallenge.findMany({
      where: {
        status: ChallengeStatus.PUBLISHED,
        season: { status: CompetitionSeasonStatus.ACTIVE },
        opensAt: { lte: now },
        closesAt: { gt: now },
      },
      select: {
        id: true,
        version: true,
        title: true,
        description: true,
        type: true,
        isMain: true,
        opensAt: true,
        closesAt: true,
        rubric: true,
      },
      orderBy: { opensAt: 'asc' },
    });
    const couple = await this.prisma.couple.findFirst({
      where: { status: CoupleStatus.ACTIVE, OR: [{ userAId: userId }, { userBId: userId }] },
      select: { id: true },
    });
    if (!couple || challenges.length === 0) {
      return challenges.map((challenge) => ({ ...challenge, participation: null }));
    }
    const participations = await this.prisma.challengeParticipation.findMany({
      where: { coupleId: couple.id, challengeId: { in: challenges.map((challenge) => challenge.id) } },
      include: { submissions: { where: { userId }, select: { id: true } } },
    });
    const byChallenge = new Map(participations.map((item) => [item.challengeId, item]));
    return challenges.map((challenge) => {
      const participation = byChallenge.get(challenge.id);
      return {
        ...challenge,
        participation: participation
          ? {
              id: participation.id,
              status: participation.status,
              submittedByMe: participation.submissions.length > 0,
            }
          : null,
      };
    });
  }

  async participate(userId: string, challengeId: string) {
    const now = new Date();
    const challenge = await this.getChallenge(challengeId);
    if (challenge.status !== ChallengeStatus.PUBLISHED ||
        challenge.season.status !== CompetitionSeasonStatus.ACTIVE ||
        challenge.opensAt > now || challenge.closesAt <= now) {
      throw new ConflictException('Ce défi n’est pas ouvert aux participations.');
    }
    const couple = await this.prisma.couple.findFirst({
      where: {
        status: CoupleStatus.ACTIVE,
        OR: [{ userAId: userId }, { userBId: userId }],
        userA: { status: AccountStatus.ACTIVE },
        userB: { status: AccountStatus.ACTIVE },
      },
      select: { id: true },
    });
    if (!couple) throw new ForbiddenException('Un couple actif avec deux comptes actifs est requis.');
    try {
      return await this.prisma.challengeParticipation.create({
        data: { challengeId, coupleId: couple.id },
        select: { id: true, challengeId: true, status: true, createdAt: true },
      });
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
        throw new ConflictException('Ce couple est déjà inscrit à ce défi.');
      }
      throw error;
    }
  }

  async submitResponse(
    userId: string,
    participationId: string,
    input: SubmitChallengeResponseDto,
  ) {
    const participation = await this.prisma.challengeParticipation.findUnique({
      where: { id: participationId },
      include: { challenge: true, couple: true },
    });
    if (!participation) throw new NotFoundException('Participation introuvable.');
    if (participation.couple.userAId !== userId && participation.couple.userBId !== userId) {
      throw new ForbiddenException('Cette participation ne concerne pas votre couple.');
    }
    const now = new Date();
    if (participation.challenge.status !== ChallengeStatus.PUBLISHED ||
        participation.challenge.opensAt > now || participation.challenge.closesAt <= now ||
        (participation.status !== ChallengeParticipationStatus.REGISTERED &&
          participation.status !== ChallengeParticipationStatus.SUBMITTED)) {
      throw new ConflictException('La période de réponse est fermée.');
    }
    try {
      const submission = await this.prisma.$transaction(async (tx) => {
        const created = await tx.challengeSubmission.create({
          data: {
            participationId,
            userId,
            response: { text: input.response.trim() } as Prisma.InputJsonObject,
          },
          select: { id: true, submittedAt: true },
        });
        await tx.challengeParticipation.update({
          where: { id: participationId },
          data: { status: ChallengeParticipationStatus.SUBMITTED, submittedAt: now },
        });
        return created;
      });
      return { ...submission, status: ChallengeParticipationStatus.SUBMITTED };
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
        throw new ConflictException('Votre réponse a déjà été envoyée et ne peut plus être modifiée.');
      }
      throw error;
    }
  }

  async evaluateParticipation(
    participationId: string,
    input: EvaluateParticipationDto,
    actorId: string,
  ) {
    const participation = await this.prisma.challengeParticipation.findUnique({
      where: { id: participationId },
      include: {
        challenge: { include: { season: true } },
        couple: { include: { userA: true, userB: true } },
        submissions: { select: { id: true, userId: true } },
      },
    });
    if (!participation) throw new NotFoundException('Participation introuvable.');
    if (
      participation.status === ChallengeParticipationStatus.VALIDATED ||
      participation.status === ChallengeParticipationStatus.REJECTED ||
      participation.status === ChallengeParticipationStatus.VOIDED
    ) {
      throw new ConflictException('Cette participation a déjà été évaluée.');
    }
    if (participation.challenge.season.status !== CompetitionSeasonStatus.ACTIVE) {
      throw new ConflictException('La saison est clôturée.');
    }
    if (participation.challenge.status !== ChallengeStatus.CLOSED &&
        participation.challenge.closesAt > new Date()) {
      throw new ConflictException('Le défi doit être terminé avant son évaluation.');
    }
    if (input.participationValid && participation.submissions.length !== 2) {
      throw new ConflictException('Les deux partenaires doivent avoir envoyé leur réponse avant validation.');
    }
    if (input.victory && !input.objectiveAchieved) {
      throw new BadRequestException('Une victoire exige un objectif réussi.');
    }
    if (input.objectiveAchieved && !input.participationValid) {
      throw new BadRequestException('Un objectif réussi exige une participation valide.');
    }

    let scoreA = input.scoreA ?? null;
    let scoreB = input.scoreB ?? null;
    let coupleScore: number | null = null;
    let objectiveAchieved = input.objectiveAchieved;
    let victory = input.victory;

    if (participation.challenge.type === ChallengeType.INDIVIDUAL) {
      if (scoreA === null || scoreB === null) {
        throw new BadRequestException('Les deux scores individuels sont obligatoires.');
      }
      const rubric = participation.challenge.rubric as { successThreshold?: number; victoryThreshold?: number };
      const successThreshold = rubric.successThreshold;
      const victoryThreshold = rubric.victoryThreshold;
      if (typeof successThreshold !== 'number' || typeof victoryThreshold !== 'number' ||
          successThreshold < 0 || successThreshold > 100 || victoryThreshold < 0 ||
          victoryThreshold > 100 || successThreshold > victoryThreshold) {
        throw new ConflictException('Le barème individuel publié est incomplet ou invalide.');
      }
      coupleScore = (scoreA + scoreB) / 2;
      objectiveAchieved = input.participationValid && coupleScore >= successThreshold;
      victory = objectiveAchieved && coupleScore >= victoryThreshold;
      if (input.objectiveAchieved !== objectiveAchieved || input.victory !== victory) {
        throw new BadRequestException('Le résultat ne correspond pas au barème individuel publié.');
      }
    }

    const outcome = {
      participationValid: input.participationValid,
      objectiveAchieved,
      victory,
    };
    const award = calculateChallengeAward(participation.challenge.type, participation.challenge.isMain, outcome);
    const now = new Date();
    const periodKey = getDoualaWeekKey(now);
    const reason = participation.challenge.title.slice(0, 180);

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.challengeParticipation.update({
        where: { id: participationId },
        data: {
          status: input.participationValid ? ChallengeParticipationStatus.VALIDATED : ChallengeParticipationStatus.REJECTED,
          scoreA,
          scoreB,
          coupleScore,
          participationValid: input.participationValid,
          objectiveAchieved,
          victory,
          evaluatedAt: now,
          evaluatedById: actorId,
        },
      });

      if (award.pch > 0) {
        await tx.competitionPointEntry.create({
          data: {
            seasonId: participation.challenge.seasonId,
            coupleId: participation.coupleId,
            challengeId: participation.challengeId,
            participationId,
            pointType: CompetitionPointType.PCH,
            amount: award.pch,
            periodKey,
            eventKey: `challenge:${participationId}:PCH`,
            reason,
          },
        });
      }

      if (award.xpPerPartner > 0) {
        await tx.competitionPointEntry.createMany({
          data: [
            {
              seasonId: participation.challenge.seasonId,
              coupleId: participation.coupleId,
              userId: participation.couple.userAId,
              challengeId: participation.challengeId,
              participationId,
              pointType: CompetitionPointType.XP,
              amount: award.xpPerPartner,
              periodKey,
              eventKey: `challenge:${participationId}:XP:${participation.couple.userAId}`,
              reason,
            },
            {
              seasonId: participation.challenge.seasonId,
              coupleId: participation.coupleId,
              userId: participation.couple.userBId,
              challengeId: participation.challengeId,
              participationId,
              pointType: CompetitionPointType.XP,
              amount: award.xpPerPartner,
              periodKey,
              eventKey: `challenge:${participationId}:XP:${participation.couple.userBId}`,
              reason,
            },
          ],
        });
      }

      await tx.auditLog.create({
        data: {
          actorId,
          action: 'COMPETITION_PARTICIPATION_EVALUATED',
          resource: 'challenge_participation',
          resourceId: participationId,
          metadata: { pch: award.pch, xpPerPartner: award.xpPerPartner, outcome },
        },
      });
      return { participation: updated, award };
    });
  }

  async voidParticipation(participationId: string, reason: string, actorId: string) {
    const participation = await this.prisma.challengeParticipation.findUnique({
      where: { id: participationId },
      include: { pointEntries: true },
    });
    if (!participation) throw new NotFoundException('Participation introuvable.');
    if (participation.status !== ChallengeParticipationStatus.VALIDATED) {
      throw new ConflictException('Seul un résultat validé peut être annulé.');
    }

    return this.prisma.$transaction(async (tx) => {
      const entries = await tx.competitionPointEntry.findMany({
        where: { participationId },
      });
      if (entries.length > 0) {
        await tx.competitionPointEntry.createMany({
          data: entries.map((entry) => ({
            seasonId: entry.seasonId,
            coupleId: entry.coupleId,
            userId: entry.userId,
            challengeId: entry.challengeId,
            participationId,
            pointType: entry.pointType,
            amount: -entry.amount,
            periodKey: entry.periodKey,
            eventKey: `reversal:${entry.eventKey}`,
            reason: `Annulation : ${reason.trim()}`.slice(0, 180),
          })),
        });
      }
      const updated = await tx.challengeParticipation.update({
        where: { id: participationId },
        data: { status: ChallengeParticipationStatus.VOIDED },
      });
      await tx.auditLog.create({
        data: {
          actorId,
          action: 'COMPETITION_RESULT_VOIDED',
          resource: 'challenge_participation',
          resourceId: participationId,
          metadata: { reason: reason.trim(), reversedEntries: entries.length },
        },
      });
      return { participation: updated, reversedEntries: entries.length };
    });
  }

  async awardWeeklyTournamentWinner(seasonId: string, coupleId: string, actorId: string, weekKey?: string) {
    const season = await this.getSeason(seasonId);
    if (season.status !== CompetitionSeasonStatus.ACTIVE) {
      throw new ConflictException('La saison doit être active.');
    }
    const periodKey = weekKey ?? getDoualaWeekKey(new Date());
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(periodKey) ||
      getDoualaWeekKey(new Date(`${periodKey}T12:00:00+01:00`)) !== periodKey
    ) {
      throw new BadRequestException('La semaine doit être le lundi au format YYYY-MM-DD.');
    }
    const couple = await this.prisma.couple.findFirst({
      where: {
        id: coupleId,
        status: CoupleStatus.ACTIVE,
        userA: { status: AccountStatus.ACTIVE },
        userB: { status: AccountStatus.ACTIVE },
      },
      select: { id: true, userAId: true, userBId: true },
    });
    if (!couple) throw new NotFoundException('Couple actif introuvable.');
    const eventKey = `weekly-tournament:${seasonId}:${periodKey}:${coupleId}`;
    try {
      return await this.prisma.$transaction(async (tx) => {
        await tx.competitionPointEntry.create({
          data: {
            seasonId,
            coupleId,
            pointType: CompetitionPointType.PCH,
            amount: 100,
            periodKey,
            eventKey: `${eventKey}:PCH`,
            reason: 'Victoire du tournoi hebdomadaire',
          },
        });
        await tx.competitionPointEntry.createMany({
          data: [couple.userAId, couple.userBId].map((userId) => ({
            seasonId,
            coupleId,
            userId,
            pointType: CompetitionPointType.XP,
            amount: 150,
            periodKey,
            eventKey: `${eventKey}:XP:${userId}`,
            reason: 'Victoire du tournoi hebdomadaire',
          })),
        });
        await tx.auditLog.create({
          data: {
            actorId,
            action: 'COMPETITION_WEEKLY_TOURNAMENT_WINNER',
            resource: 'couple',
            resourceId: coupleId,
            metadata: { seasonId, periodKey },
          },
        });
        return { coupleId, periodKey, pch: 100, xpPerPartner: 150 };
      });
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
        throw new ConflictException('Le vainqueur du tournoi de cette semaine a déjà été enregistré.');
      }
      throw error;
    }
  }

  async weeklyLeaderboard() {
    const activeSeason = await this.prisma.competitionSeason.findFirst({
      where: { status: CompetitionSeasonStatus.ACTIVE },
      select: { id: true },
    });
    if (!activeSeason) return [];
    return this.buildLeaderboard(activeSeason.id, getDoualaWeekKey(new Date()));
  }

  async seasonLeaderboard(seasonId: string) {
    await this.getSeason(seasonId);
    return this.buildLeaderboard(seasonId);
  }

  async myProgress(userId: string) {
    const activeSeason = await this.prisma.competitionSeason.findFirst({
      where: { status: CompetitionSeasonStatus.ACTIVE },
      select: { id: true },
    });
    const [xp, couple] = await Promise.all([
      this.prisma.competitionPointEntry.aggregate({
        where: { userId, pointType: CompetitionPointType.XP },
        _sum: { amount: true },
      }),
      this.prisma.couple.findFirst({
        where: { status: CoupleStatus.ACTIVE, OR: [{ userAId: userId }, { userBId: userId }] },
        select: { id: true, division: true },
      }),
    ]);
    if (!couple) return { xp: xp._sum.amount ?? 0, couple: null };
    if (!activeSeason) {
      return {
        xp: xp._sum.amount ?? 0,
        couple: { id: couple.id, division: couple.division, pchThisWeek: 0, pcsSeasonTotal: 0 },
      };
    }
    const [weekly, season] = await Promise.all([
      this.prisma.competitionPointEntry.aggregate({
        where: {
          coupleId: couple.id,
          pointType: CompetitionPointType.PCH,
          periodKey: getDoualaWeekKey(new Date()),
          seasonId: activeSeason.id,
        },
        _sum: { amount: true },
      }),
      this.prisma.competitionPointEntry.aggregate({
        where: { coupleId: couple.id, pointType: CompetitionPointType.PCH, ...(activeSeason ? { seasonId: activeSeason.id } : {}) },
        _sum: { amount: true },
      }),
    ]);
    return {
      xp: xp._sum.amount ?? 0,
      couple: {
        id: couple.id,
        division: couple.division,
        pchThisWeek: weekly._sum.amount ?? 0,
        pcsSeasonTotal: season._sum.amount ?? 0,
      },
    };
  }

  async applyDivisionCycle(seasonId: string, cycleStartInput: string, cycleEndInput: string, actorId: string) {
    const season = await this.getSeason(seasonId);
    if (season.status !== CompetitionSeasonStatus.ACTIVE) {
      throw new ConflictException('La saison doit être active pour appliquer les divisions.');
    }
    const cycleStart = new Date(cycleStartInput);
    const cycleEnd = new Date(cycleEndInput);
    const twoWeeksMs = 14 * 24 * 60 * 60 * 1000;
    if (!Number.isFinite(cycleStart.getTime()) || !Number.isFinite(cycleEnd.getTime()) ||
        cycleStart >= cycleEnd || Math.abs((cycleEnd.getTime() - cycleStart.getTime()) - twoWeeksMs) > 60_000 ||
        cycleStart < season.startsAt || cycleEnd > season.endsAt || cycleEnd > new Date()) {
      throw new BadRequestException('Cycle de division invalide.');
    }

    const couples = await this.prisma.couple.findMany({
      where: {
        status: CoupleStatus.ACTIVE,
        formedAt: { lte: cycleEnd },
        userA: { status: AccountStatus.ACTIVE },
        userB: { status: AccountStatus.ACTIVE },
      },
      select: { id: true, division: true },
    });
    const eligible: Array<{ id: string; division: CompetitionDivision; pch: number }> = [];
    for (const couple of couples) {
      const completed = await this.prisma.challengeParticipation.count({
        where: {
          coupleId: couple.id,
          status: ChallengeParticipationStatus.VALIDATED,
          participationValid: true,
          evaluatedAt: { gte: cycleStart, lte: cycleEnd },
          challenge: { seasonId },
        },
      });
      if (completed < 3) continue;
      const points = await this.prisma.competitionPointEntry.aggregate({
        where: {
          coupleId: couple.id,
          seasonId,
          pointType: CompetitionPointType.PCH,
          createdAt: { gte: cycleStart, lte: cycleEnd },
        },
        _sum: { amount: true },
      });
      eligible.push({ ...couple, pch: points._sum.amount ?? 0 });
    }

    const cycleParticipations = eligible.length
      ? await this.prisma.challengeParticipation.findMany({
          where: {
            coupleId: { in: eligible.map((entry) => entry.id) },
            status: ChallengeParticipationStatus.VALIDATED,
            evaluatedAt: { gte: cycleStart, lte: cycleEnd },
            challenge: { seasonId },
          },
          include: { challenge: true },
        })
      : [];
    const cycleTieBreaks = new Map<string, {
      mainVictories: number;
      victories: number;
      objectives: number;
      mainPerformance: number;
      completedChallenges: number;
    }>();
    for (const item of cycleParticipations) {
      const tie = cycleTieBreaks.get(item.coupleId) ?? {
        mainVictories: 0, victories: 0, objectives: 0, mainPerformance: 0, completedChallenges: 0,
      };
      tie.completedChallenges += 1;
      if (item.objectiveAchieved) tie.objectives += 1;
      if (item.victory) tie.victories += 1;
      if (item.victory && item.challenge.isMain) tie.mainVictories += 1;
      if (item.challenge.isMain && item.coupleScore !== null) {
        tie.mainPerformance = Math.max(tie.mainPerformance, item.coupleScore);
      }
      cycleTieBreaks.set(item.coupleId, tie);
    }
    const emptyTieBreak = {
      mainVictories: 0, victories: 0, objectives: 0, mainPerformance: 0, completedChallenges: 0,
    };
    const changes: Array<{ coupleId: string; from: CompetitionDivision; to: CompetitionDivision }> = [];
    for (const division of divisionOrder) {
      const group = eligible
        .filter((entry) => entry.division === division)
        .sort((a, b) =>
          b.pch - a.pch ||
          compareCompetitionRankings(cycleTieBreaks.get(a.id) ?? emptyTieBreak, cycleTieBreaks.get(b.id) ?? emptyTieBreak),
        );
      const index = divisionOrder.indexOf(division);
      if (index < divisionOrder.length - 1) {
        let count = Math.round(group.length * 0.2);
        if (group.length >= 5) count = Math.max(1, count);
        for (const entry of group.slice(0, count)) {
          changes.push({ coupleId: entry.id, from: division, to: divisionOrder[index + 1] });
        }
      }
      if (index > 0 && group.length >= 10) {
        const count = Math.max(1, Math.round(group.length * 0.1));
        for (const entry of group.slice(Math.max(0, group.length - count))) {
          changes.push({ coupleId: entry.id, from: division, to: divisionOrder[index - 1] });
        }
      }
    }

    try {
      await this.prisma.$transaction(async (tx) => {
        await tx.competitionDivisionCycle.create({
          data: { seasonId, startsAt: cycleStart, endsAt: cycleEnd, createdById: actorId },
        });
        for (const change of changes) {
          await tx.couple.update({
            where: { id: change.coupleId },
            data: { division: change.to, divisionUpdatedAt: new Date() },
          });
          await tx.auditLog.create({
            data: {
              actorId,
              action: 'COMPETITION_DIVISION_MOVEMENT',
              resource: 'couple',
              resourceId: change.coupleId,
              metadata: { from: change.from, to: change.to, seasonId, cycleStart, cycleEnd },
            },
          });
        }
      });
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') {
        throw new ConflictException('Ce cycle de division a déjà été appliqué.');
      }
      throw error;
    }
    return { cycleStart, cycleEnd, eligibleCouples: eligible.length, movements: changes };
  }

  private async buildLeaderboard(seasonId?: string, periodKey?: string) {
    const entries = await this.prisma.competitionPointEntry.findMany({
      where: {
        pointType: CompetitionPointType.PCH,
        ...(seasonId ? { seasonId } : {}),
        ...(periodKey ? { periodKey } : {}),
        couple: { status: CoupleStatus.ACTIVE },
      },
      include: {
        couple: {
          select: {
            id: true,
            division: true,
            userA: { select: { firstName: true } },
            userB: { select: { firstName: true } },
          },
        },
      },
    });
    const rows = new Map<string, {
      coupleId: string;
      pch: number;
      division: CompetitionDivision;
      partners: string[];
    }>();
    for (const entry of entries) {
      const row = rows.get(entry.coupleId) ?? {
        coupleId: entry.coupleId,
        pch: 0,
        division: entry.couple.division,
        partners: [entry.couple.userA.firstName ?? 'Membre', entry.couple.userB.firstName ?? 'Membre'],
      };
      row.pch += entry.amount;
      rows.set(entry.coupleId, row);
    }

    const ids = [...rows.keys()];
    const participations = ids.length
      ? await this.prisma.challengeParticipation.findMany({
          where: {
            coupleId: { in: ids },
            status: ChallengeParticipationStatus.VALIDATED,
            ...(seasonId ? { challenge: { seasonId } } : {}),
            ...(periodKey ? { pointEntries: { some: { periodKey, pointType: CompetitionPointType.PCH } } } : {}),
          },
          include: { challenge: true },
        })
      : [];
    const tieBreaks = new Map<string, {
      mainVictories: number;
      victories: number;
      objectives: number;
      mainPerformance: number;
      completedChallenges: number;
    }>();
    for (const item of participations) {
      const tie = tieBreaks.get(item.coupleId) ?? {
        mainVictories: 0, victories: 0, objectives: 0, mainPerformance: 0, completedChallenges: 0,
      };
      tie.completedChallenges += 1;
      if (item.objectiveAchieved) tie.objectives += 1;
      if (item.victory) tie.victories += 1;
      if (item.victory && item.challenge.isMain) tie.mainVictories += 1;
      if (item.challenge.isMain && item.coupleScore !== null) {
        tie.mainPerformance = Math.max(tie.mainPerformance, item.coupleScore);
      }
      tieBreaks.set(item.coupleId, tie);
    }

    return [...rows.values()]
      .map((row) => ({
        ...row,
        tieBreak: tieBreaks.get(row.coupleId) ?? {
          mainVictories: 0, victories: 0, objectives: 0, mainPerformance: 0, completedChallenges: 0,
        },
      }))
      .sort((a, b) => b.pch - a.pch || compareCompetitionRankings(a.tieBreak, b.tieBreak))
      .map(({ tieBreak: _tieBreak, ...row }, index) => ({ rank: index + 1, ...row }));
  }

  private validateRubric(type: ChallengeType, rubric: Record<string, unknown>) {
    if (type === ChallengeType.INDIVIDUAL) {
      const success = rubric.successThreshold;
      const victory = rubric.victoryThreshold;
      if (typeof success !== 'number' || typeof victory !== 'number' ||
          success < 0 || success > 100 || victory < 0 || victory > 100 || success > victory) {
        throw new BadRequestException('Le barème individuel exige successThreshold et victoryThreshold entre 0 et 100.');
      }
    }
    if (type === ChallengeType.DUO || type === ChallengeType.AI_SURPRISE) {
      const criteria = rubric.criteria;
      if (!Array.isArray(criteria) || criteria.length === 0) {
        throw new BadRequestException('Le barème doit contenir une grille de critères publiée avant le défi.');
      }
    }
  }

  private async getSeason(seasonId: string) {
    const season = await this.prisma.competitionSeason.findUnique({ where: { id: seasonId } });
    if (!season) throw new NotFoundException('Saison introuvable.');
    return season;
  }

  private async getChallenge(challengeId: string) {
    const challenge = await this.prisma.competitionChallenge.findUnique({
      where: { id: challengeId },
      include: { season: true },
    });
    if (!challenge) throw new NotFoundException('Défi introuvable.');
    return challenge;
  }

  private async audit(actorId: string, action: string, resource: string, resourceId: string) {
    await this.prisma.auditLog.create({ data: { actorId, action, resource, resourceId } });
  }
}
