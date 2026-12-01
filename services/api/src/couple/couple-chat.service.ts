import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CoupleStatus, ConversationStatus, NotificationType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { DissolveCoupleDto } from './dto/dissolve-couple.dto';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class CoupleChatService {
  constructor(private readonly prisma: PrismaService) {}

  async getMessages(userId: string) {
    const { couple, conversation } = await this.getActiveConversation(userId);
    await this.assertNotBlocked(couple.userAId, couple.userBId);

    await this.prisma.message.updateMany({
      where: {
        conversationId: conversation.id,
        senderId: { not: userId },
        readAt: null,
        deletedAt: null,
      },
      data: { readAt: new Date() },
    });

    const messages = await this.prisma.message.findMany({
      where: { conversationId: conversation.id, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: {
        id: true,
        senderId: true,
        type: true,
        content: true,
        createdAt: true,
        readAt: true,
      },
    });

    return {
      conversationId: conversation.id,
      status: conversation.status,
      messages: messages.reverse(),
    };
  }

  async sendMessage(userId: string, input: SendMessageDto) {
    const content = input.content.trim();
    if (!content) throw new BadRequestException('Le message ne peut pas être vide.');

    const { couple, conversation } = await this.getActiveConversation(userId);
    await this.assertNotBlocked(couple.userAId, couple.userBId);
    if (conversation.status !== ConversationStatus.ACTIVE) {
      throw new ConflictException('Cette conversation est fermée.');
    }

    const recipientId = couple.userAId === userId ? couple.userBId : couple.userAId;
    return this.prisma.$transaction(async (tx) => {
      const activeConversation = await tx.conversation.findFirst({
        where: {
          id: conversation.id,
          status: ConversationStatus.ACTIVE,
          couple: { status: CoupleStatus.ACTIVE },
        },
        select: { id: true },
      });
      if (!activeConversation) throw new ConflictException('Cette conversation est fermée.');
      const blocked = await tx.userBlock.findFirst({
        where: {
          OR: [
            { blockerId: couple.userAId, blockedId: couple.userBId },
            { blockerId: couple.userBId, blockedId: couple.userAId },
          ],
        },
        select: { id: true },
      });
      if (blocked) throw new ForbiddenException('La conversation est indisponible.');
      const message = await tx.message.create({
        data: { conversationId: conversation.id, senderId: userId, content },
        select: {
          id: true,
          senderId: true,
          type: true,
          content: true,
          createdAt: true,
          readAt: true,
        },
      });
      await tx.notification.create({
        data: {
          userId: recipientId,
          type: NotificationType.MESSAGE_RECEIVED,
          title: 'Nouveau message',
          body: 'Votre partenaire vous a envoyé un message.',
          payload: { conversationId: conversation.id, messageId: message.id },
        },
      });
      await tx.auditLog.create({
        data: {
          actorId: userId,
          action: 'COUPLE_MESSAGE_SENT',
          resource: 'message',
          resourceId: message.id,
          metadata: { conversationId: conversation.id, contentLength: content.length },
        },
      });
      return message;
    });
  }

  async dissolve(userId: string, input: DissolveCoupleDto) {
    if (!input.confirm) {
      throw new BadRequestException('Confirmez la dissolution du couple.');
    }
    const couple = await this.prisma.couple.findFirst({
      where: {
        status: CoupleStatus.ACTIVE,
        OR: [{ userAId: userId }, { userBId: userId }],
      },
    });
    if (!couple) throw new NotFoundException('Aucun couple actif.');

    const partnerId = couple.userAId === userId ? couple.userBId : couple.userAId;
    return this.prisma.$transaction(async (tx) => {
      await tx.couple.update({
        where: { id: couple.id },
        data: { status: CoupleStatus.DISSOLVED, dissolvedAt: new Date() },
      });
      await tx.conversation.updateMany({
        where: { coupleId: couple.id, status: ConversationStatus.ACTIVE },
        data: { status: ConversationStatus.CLOSED, closedAt: new Date() },
      });
      await tx.matchingReservation.deleteMany({
        where: { userId: { in: [couple.userAId, couple.userBId] } },
      });
      await tx.notification.create({
        data: {
          userId: partnerId,
          type: NotificationType.COUPLE_DISSOLVED,
          title: 'Couple dissous',
          body: 'Votre partenaire a mis fin au couple.',
          payload: { coupleId: couple.id },
        },
      });
      await tx.auditLog.create({
        data: {
          actorId: userId,
          action: 'COUPLE_DISSOLVED',
          resource: 'couple',
          resourceId: couple.id,
        },
      });
      return { status: 'DISSOLVED' };
    });
  }

  private async getActiveConversation(userId: string) {
    const couple = await this.prisma.couple.findFirst({
      where: {
        status: CoupleStatus.ACTIVE,
        OR: [{ userAId: userId }, { userBId: userId }],
      },
      include: { conversation: true },
    });
    if (!couple) throw new NotFoundException('Aucun couple actif.');
    if (!couple.conversation) {
      const conversation = await this.prisma.conversation.upsert({
        where: { coupleId: couple.id },
        create: { coupleId: couple.id },
        update: {},
      });
      return { couple, conversation };
    }
    return { couple, conversation: couple.conversation };
  }

  private async assertNotBlocked(userAId: string, userBId: string) {
    const block = await this.prisma.userBlock.findFirst({
      where: {
        OR: [
          { blockerId: userAId, blockedId: userBId },
          { blockerId: userBId, blockedId: userAId },
        ],
      },
      select: { id: true },
    });
    if (block) throw new ForbiddenException('La conversation est indisponible.');
  }
}
