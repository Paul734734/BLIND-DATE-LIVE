import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { NotificationType, UserReportStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { BlockUserDto } from './dto/block-user.dto';
import { ReportUserDto } from './dto/report-user.dto';
import { ReviewReportDto } from './dto/review-report.dto';

@Injectable()
export class SafetyService {
  constructor(private readonly prisma: PrismaService) {}

  async listBlocks(userId: string) {
    return this.prisma.userBlock.findMany({
      where: { blockerId: userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        blockedId: true,
        reason: true,
        createdAt: true,
        blocked: { select: { firstName: true, city: true } },
      },
    });
  }

  async block(userId: string, input: BlockUserDto) {
    if (input.userId === userId) throw new BadRequestException('Vous ne pouvez pas vous bloquer vous-même.');
    const target = await this.prisma.user.findUnique({
      where: { id: input.userId },
      select: { id: true },
    });
    if (!target) throw new NotFoundException('Membre introuvable.');

    const block = await this.prisma.userBlock.upsert({
      where: { blockerId_blockedId: { blockerId: userId, blockedId: input.userId } },
      create: { blockerId: userId, blockedId: input.userId, reason: input.reason?.trim() },
      update: { reason: input.reason?.trim() },
      select: { id: true, blockedId: true, reason: true, createdAt: true },
    });
    await this.prisma.auditLog.create({
      data: {
        actorId: userId,
        action: 'USER_BLOCKED',
        resource: 'user_block',
        resourceId: block.id,
      },
    });
    return block;
  }

  async unblock(userId: string, targetUserId: string) {
    const result = await this.prisma.userBlock.deleteMany({
      where: { blockerId: userId, blockedId: targetUserId },
    });
    if (result.count === 0) throw new NotFoundException('Blocage introuvable.');
    await this.prisma.auditLog.create({
      data: {
        actorId: userId,
        action: 'USER_UNBLOCKED',
        resource: 'user_block',
        resourceId: targetUserId,
      },
    });
    return { status: 'UNBLOCKED' };
  }

  async report(userId: string, input: ReportUserDto) {
    if (input.userId === userId) throw new BadRequestException('Vous ne pouvez pas vous signaler vous-même.');
    const target = await this.prisma.user.findUnique({
      where: { id: input.userId },
      select: { id: true },
    });
    if (!target) throw new NotFoundException('Membre introuvable.');

    const report = await this.prisma.userReport.create({
      data: {
        reporterId: userId,
        reportedUserId: input.userId,
        category: input.category,
        description: input.description.trim(),
      },
      select: { id: true, status: true, createdAt: true },
    });
    await this.prisma.auditLog.create({
      data: {
        actorId: userId,
        action: 'USER_REPORTED',
        resource: 'user_report',
        resourceId: report.id,
        metadata: { category: input.category },
      },
    });
    return report;
  }

  async listReports() {
    return this.prisma.userReport.findMany({
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        category: true,
        description: true,
        status: true,
        createdAt: true,
        reporter: { select: { id: true, firstName: true } },
        reportedUser: { select: { id: true, firstName: true, phone: true } },
      },
    });
  }

  async reviewReport(reportId: string, actorId: string, input: ReviewReportDto) {
    const report = await this.prisma.userReport.findUnique({ where: { id: reportId } });
    if (!report) throw new NotFoundException('Signalement introuvable.');
    if ([UserReportStatus.RESOLVED, UserReportStatus.DISMISSED].includes(report.status)) {
      throw new ConflictException('Ce signalement a déjà été clôturé.');
    }

    const updated = await this.prisma.userReport.update({
      where: { id: reportId },
      data: {
        status: input.status,
        resolution: input.resolution?.trim(),
        reviewedById: actorId,
        reviewedAt: new Date(),
      },
      select: { id: true, status: true, resolution: true, reviewedAt: true },
    });
    await this.prisma.auditLog.create({
      data: {
        actorId,
        action: 'USER_REPORT_REVIEWED',
        resource: 'user_report',
        resourceId: reportId,
        metadata: { status: input.status },
      },
    });
    return updated;
  }
}
