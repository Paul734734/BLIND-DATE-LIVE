import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CoupleStatus,
  MatchProposalStatus,
  MatchingScoringStatus,
  NotificationType,
  Prisma,
  QuestionnaireStatus,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  QUESTION_CATEGORIES,
  QuestionnaireDefinition,
} from '../questionnaire/questionnaire.types';
import { CreateScoringVersionDto } from './dto/create-scoring-version.dto';
import { calculateCompatibility } from './scoring';

@Injectable()
export class MatchingService {
  constructor(private readonly prisma: PrismaService) {}

  async listScoringVersions() {
    return this.prisma.matchingScoringVersion.findMany({
      orderBy: { version: 'desc' },
      select: {
        id: true,
        version: true,
        categoryWeights: true,
        threshold: true,
        status: true,
        publishedAt: true,
        createdAt: true,
      },
    });
  }

  async createScoringDraft(input: CreateScoringVersionDto, actorId: string) {
    const weights = this.validateWeights(input.categoryWeights);
    const latest = await this.prisma.matchingScoringVersion.findFirst({
      orderBy: { version: 'desc' },
      select: { version: true },
    });
    return this.prisma.matchingScoringVersion.create({
      data: {
        version: (latest?.version ?? 0) + 1,
        categoryWeights: weights as Prisma.InputJsonValue,
        threshold: 90,
        createdById: actorId,
      },
      select: {
        id: true,
        version: true,
        categoryWeights: true,
        threshold: true,
        status: true,
      },
    });
  }

  async publishScoringVersion(id: string, actorId: string) {
    return this.prisma.$transaction(async (tx) => {
      const draft = await tx.matchingScoringVersion.findUnique({ where: { id } });
      if (!draft) throw new NotFoundException('Version de scoring introuvable.');
      if (draft.status !== MatchingScoringStatus.DRAFT) {
        throw new ConflictException('Seule une version brouillon peut être publiée.');
      }

      this.validateWeights(draft.categoryWeights as Record<string, number>);
      await tx.matchingScoringVersion.updateMany({
        where: { status: MatchingScoringStatus.PUBLISHED },
        data: { status: MatchingScoringStatus.ARCHIVED },
      });
      const published = await tx.matchingScoringVersion.update({
        where: { id },
        data: { status: MatchingScoringStatus.PUBLISHED, publishedAt: new Date() },
        select: { id: true, version: true, categoryWeights: true, threshold: true, status: true, publishedAt: true },
      });
      await tx.auditLog.create({
        data: {
          actorId,
          action: 'MATCHING_SCORING_VERSION_PUBLISHED',
          resource: 'matching_scoring_version',
          resourceId: id,
          metadata: { version: draft.version, threshold: 90 },
        },
      });
      return published;
    });
  }

  async runMatching(actorId: string) {
    const scoringVersion = await this.prisma.matchingScoringVersion.findFirst({
      where: { status: MatchingScoringStatus.PUBLISHED },
      orderBy: { version: 'desc' },
    });
    if (!scoringVersion) {
      throw new ConflictException('Aucune version de scoring n’est publiée.');
    }

    const questionnaireVersion = await this.prisma.questionnaireVersion.findFirst({
      where: { status: QuestionnaireStatus.PUBLISHED },
      orderBy: { version: 'desc' },
    });
    if (!questionnaireVersion) {
      throw new ConflictException('Aucun questionnaire n’est publié.');
    }

    const users = await this.prisma.user.findMany({
      where: {
        status: 'ACTIVE',
        matchingReservation: null,
        questionnaireSubmissions: {
          some: {
            questionnaireVersionId: questionnaireVersion.id,
            completedAt: { not: null },
          },
        },
      },
      include: {
        matchingPreferences: true,
        questionnaireSubmissions: {
          where: {
            questionnaireVersionId: questionnaireVersion.id,
            completedAt: { not: null },
          },
          select: { answers: true },
        },
      },
      orderBy: { createdAt: 'asc' },
      take: 500,
    });

    const definition = questionnaireVersion.definition as unknown as QuestionnaireDefinition;
    const weights = scoringVersion.categoryWeights as Record<string, number>;
    const candidates: Array<{ userAId: string; userBId: string; score: number; pairKey: string }> = [];
    const memberIds = users.map((user) => user.id);
    const blocks = memberIds.length
      ? await this.prisma.userBlock.findMany({
          where: {
            blockerId: { in: memberIds },
            blockedId: { in: memberIds },
          },
          select: { blockerId: true, blockedId: true },
        })
      : [];
    const blockedPairs = new Set(
      blocks.map((block) => [block.blockerId, block.blockedId].sort().join(':')),
    );
    let evaluatedPairs = 0;

    for (let i = 0; i < users.length; i += 1) {
      const left = users[i];
      const answersA = left.questionnaireSubmissions[0]?.answers as Record<string, unknown> | undefined;
      if (!answersA) continue;

      for (let j = i + 1; j < users.length; j += 1) {
        const right = users[j];
        const answersB = right.questionnaireSubmissions[0]?.answers as Record<string, unknown> | undefined;
        if (!answersB || this.isExcluded(left.matchingPreferences?.criteria, right.id) ||
          this.isExcluded(right.matchingPreferences?.criteria, left.id)) {
          continue;
        }

        const pairKey = [left.id, right.id].sort().join(':');
        if (blockedPairs.has(pairKey)) continue;
        evaluatedPairs += 1;
        const score = calculateCompatibility(definition, answersA, answersB, weights);
        if (score === null || score < scoringVersion.threshold) continue;

        const [userAId, userBId] = [left.id, right.id].sort();
        candidates.push({
          userAId,
          userBId,
          score,
          pairKey: `${userAId}:${userBId}`,
        });
      }
    }

    candidates.sort(
      (a, b) =>
        b.score - a.score ||
        a.userAId.localeCompare(b.userAId) ||
        a.userBId.localeCompare(b.userBId),
    );

    const reservedInRun = new Set<string>();
    let proposalsCreated = 0;

    for (const candidate of candidates) {
      if (reservedInRun.has(candidate.userAId) || reservedInRun.has(candidate.userBId)) {
        continue;
      }

      try {
        await this.prisma.$transaction(async (tx) => {
          const proposal = await tx.matchProposal.create({
            data: {
              pairKey: candidate.pairKey,
              userAId: candidate.userAId,
              userBId: candidate.userBId,
              score: candidate.score,
              scoringVersionId: scoringVersion.id,
              questionnaireVersionId: questionnaireVersion.id,
            },
          });
          await tx.matchingReservation.createMany({
            data: [
              { userId: candidate.userAId, proposalId: proposal.id },
              { userId: candidate.userBId, proposalId: proposal.id },
            ],
          });
          await tx.notification.createMany({
            data: [candidate.userAId, candidate.userBId].map((userId) => ({
              userId,
              type: NotificationType.MATCH_PROPOSAL,
              title: 'Nouvelle proposition de matching',
              body: `Une proposition de compatibilité de ${candidate.score} % vous attend.`,
              payload: { proposalId: proposal.id },
            })),
          });
        });
        reservedInRun.add(candidate.userAId);
        reservedInRun.add(candidate.userBId);
        proposalsCreated += 1;
      } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === 'P2002'
        ) {
          continue;
        }
        throw error;
      }
    }

    await this.prisma.auditLog.create({
      data: {
        actorId,
        action: 'MATCHING_RUN_COMPLETED',
        resource: 'matching_run',
        metadata: {
          scoringVersion: scoringVersion.version,
          questionnaireVersion: questionnaireVersion.version,
          evaluatedPairs,
          eligiblePairs: candidates.length,
          proposalsCreated,
          threshold: scoringVersion.threshold,
        },
      },
    });

    return {
      scoringVersion: scoringVersion.version,
      questionnaireVersion: questionnaireVersion.version,
      threshold: scoringVersion.threshold,
      evaluatedPairs,
      eligiblePairs: candidates.length,
      proposalsCreated,
    };
  }

  async getMyProposals(userId: string) {
    const reservation = await this.prisma.matchingReservation.findUnique({
      where: { userId },
      include: { proposal: true },
    });
    if (!reservation || reservation.proposal.status !== MatchProposalStatus.PENDING) {
      return [];
    }

    const proposal = reservation.proposal;
    const isA = proposal.userAId === userId;
    return [
      {
        id: proposal.id,
        compatibilityScore: proposal.score,
        createdAt: proposal.createdAt,
        myDecision: (isA ? proposal.acceptedAtA : proposal.acceptedAtB)
          ? 'ACCEPTED'
          : 'WAITING',
      },
    ];
  }

  async acceptProposal(userId: string, proposalId: string) {
    return this.prisma.$transaction(async (tx) => {
      const proposal = await tx.matchProposal.findUnique({ where: { id: proposalId } });
      if (!proposal) throw new NotFoundException('Proposition introuvable.');
      const isA = proposal.userAId === userId;
      const isB = proposal.userBId === userId;
      if (!isA && !isB) throw new ForbiddenException('Cette proposition ne vous appartient pas.');
      if (proposal.status !== MatchProposalStatus.PENDING) {
        throw new ConflictException('Cette proposition n’est plus disponible.');
      }

      const updated = await tx.matchProposal.updateMany({
        where: {
          id: proposalId,
          status: MatchProposalStatus.PENDING,
          ...(isA ? { acceptedAtA: null } : { acceptedAtB: null }),
        },
        data: isA ? { acceptedAtA: new Date() } : { acceptedAtB: new Date() },
      });
      if (updated.count !== 1) {
        throw new ConflictException('Votre décision a déjà été enregistrée.');
      }

      const current = await tx.matchProposal.findUnique({ where: { id: proposalId } });
      if (!current) throw new NotFoundException('Proposition introuvable.');

      let coupleFormed = false;
      if (current.acceptedAtA && current.acceptedAtB) {
        const existingCouple = await tx.couple.findFirst({
          where: {
            status: CoupleStatus.ACTIVE,
            OR: [
              { userAId: current.userAId },
              { userBId: current.userAId },
              { userAId: current.userBId },
              { userBId: current.userBId },
            ],
          },
        });
        if (existingCouple) {
          throw new ConflictException('Un membre possède déjà un couple actif.');
        }

        const couple = await tx.couple.create({
          data: {
            proposalId,
            userAId: current.userAId,
            userBId: current.userBId,
          },
        });
        await tx.conversation.create({ data: { coupleId: couple.id } });
        await tx.notification.createMany({
          data: [current.userAId, current.userBId].map((memberId) => ({
            userId: memberId,
            type: NotificationType.COUPLE_FORMED,
            title: 'Votre couple est formé',
            body: 'Votre accord est réciproque. Votre espace couple est disponible.',
            payload: { coupleId: couple.id },
          })),
        });
        await tx.matchProposal.update({
          where: { id: proposalId },
          data: { status: MatchProposalStatus.ACCEPTED },
        });
        coupleFormed = true;
      }

      await tx.auditLog.create({
        data: {
          actorId: userId,
          action: coupleFormed ? 'MATCHING_COUPLE_FORMED' : 'MATCHING_PROPOSAL_ACCEPTED',
          resource: coupleFormed ? 'couple' : 'match_proposal',
          resourceId: proposalId,
          metadata: { coupleFormed },
        },
      });

      return { status: coupleFormed ? 'ACCEPTED' : 'PENDING', coupleFormed };
    });
  }

  async rejectProposal(userId: string, proposalId: string) {
    return this.prisma.$transaction(async (tx) => {
      const proposal = await tx.matchProposal.findUnique({ where: { id: proposalId } });
      if (!proposal) throw new NotFoundException('Proposition introuvable.');
      if (proposal.userAId !== userId && proposal.userBId !== userId) {
        throw new ForbiddenException('Cette proposition ne vous appartient pas.');
      }
      if (proposal.status !== MatchProposalStatus.PENDING) {
        throw new ConflictException('Cette proposition n’est plus disponible.');
      }

      await tx.matchProposal.update({
        where: { id: proposalId },
        data: { status: MatchProposalStatus.REJECTED, rejectedById: userId },
      });
      await tx.matchingReservation.deleteMany({ where: { proposalId } });
      await tx.auditLog.create({
        data: {
          actorId: userId,
          action: 'MATCHING_PROPOSAL_REJECTED',
          resource: 'match_proposal',
          resourceId: proposalId,
        },
      });
      return { status: 'REJECTED' };
    });
  }

  async getMyCouple(userId: string) {
    const couple = await this.prisma.couple.findFirst({
      where: {
        status: CoupleStatus.ACTIVE,
        OR: [{ userAId: userId }, { userBId: userId }],
      },
      include: {
        userA: { select: { id: true, firstName: true, city: true } },
        userB: { select: { id: true, firstName: true, city: true } },
        proposal: { select: { score: true } },
      },
    });
    if (!couple) return null;
    const partner = couple.userAId === userId ? couple.userB : couple.userA;
    return {
      id: couple.id,
      formedAt: couple.formedAt,
      compatibilityScore: couple.proposal.score,
      partner,
    };
  }

  private validateWeights(input: Record<string, number>) {
    if (!input || Array.isArray(input) || typeof input !== 'object') {
      throw new BadRequestException('Les pondérations sont invalides.');
    }
    const entries = Object.entries(input);
    if (entries.length === 0 || entries.some(([category, weight]) =>
      !QUESTION_CATEGORIES.includes(category as (typeof QUESTION_CATEGORIES)[number]) ||
      typeof weight !== 'number' ||
      !Number.isFinite(weight) ||
      weight < 0 ||
      weight > 100
    )) {
      throw new BadRequestException('Chaque pondération doit utiliser une catégorie autorisée et une valeur entre 0 et 100.');
    }
    const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
    if (Math.abs(total - 100) > 0.0001) {
      throw new BadRequestException('La somme des pondérations doit être égale à 100.');
    }
    return input;
  }

  private isExcluded(criteria: Prisma.JsonValue | null | undefined, otherUserId: string) {
    if (!criteria || typeof criteria !== 'object' || Array.isArray(criteria)) return false;
    const excluded = (criteria as Record<string, unknown>).excludedUserIds;
    return Array.isArray(excluded) && excluded.includes(otherUserId);
  }
}
