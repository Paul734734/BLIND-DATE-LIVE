import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateMatchingPreferencesDto } from './dto/update-matching-preferences.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(private readonly prisma: PrismaService) {}

  async getMine(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });
    if (!user) throw new NotFoundException('Profil introuvable.');
    return this.serializeProfile(user);
  }

  async updateMine(userId: string, input: UpdateProfileDto) {
    if (Object.keys(input).length === 0) {
      throw new BadRequestException('Aucune information à mettre à jour.');
    }

    const { firstName, city, ...profileInput } = input;
    const profileData = Object.fromEntries(
      Object.entries(profileInput)
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => [
          key,
          Array.isArray(value)
            ? [...new Set(value.map((item: string) => item.trim()).filter(Boolean))]
            : typeof value === 'string'
              ? value.trim()
              : value,
        ]),
    );

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId }, select: { id: true } });
      if (!user) throw new NotFoundException('Compte introuvable.');

      if (firstName !== undefined || city !== undefined) {
        await tx.user.update({
          where: { id: userId },
          data: {
            ...(firstName !== undefined ? { firstName: firstName.trim() } : {}),
            ...(city !== undefined ? { city: city.trim() } : {}),
          },
        });
      }

      if (Object.keys(profileData).length > 0) {
        await tx.memberProfile.upsert({
          where: { userId },
          create: { userId, ...profileData },
          update: profileData,
        });
      }

      await tx.auditLog.create({
        data: {
          actorId: userId,
          action: 'PROFILE_UPDATED',
          resource: 'member_profile',
          resourceId: userId,
          metadata: { fields: Object.keys(input) },
        },
      });

      const updated = await tx.user.findUnique({
        where: { id: userId },
        include: { profile: true },
      });
      if (!updated) throw new NotFoundException('Profil introuvable.');
      return this.serializeProfile(updated);
    });
  }

  async getPreferences(userId: string) {
    const preferences = await this.prisma.matchingPreference.findUnique({
      where: { userId },
      select: { criteria: true, updatedAt: true },
    });
    return preferences ?? { criteria: {}, updatedAt: null };
  }

  async updatePreferences(userId: string, input: UpdateMatchingPreferencesDto) {
    if (
      !input.criteria ||
      Array.isArray(input.criteria) ||
      typeof input.criteria !== 'object' ||
      Buffer.byteLength(JSON.stringify(input.criteria), 'utf8') > 10_000
    ) {
      throw new BadRequestException('Les préférences sont invalides ou trop volumineuses.');
    }

    const preferences = await this.prisma.matchingPreference.upsert({
      where: { userId },
      create: { userId, criteria: input.criteria as Prisma.InputJsonValue },
      update: { criteria: input.criteria as Prisma.InputJsonValue },
      select: { criteria: true, updatedAt: true },
    });

    await this.prisma.auditLog.create({
      data: {
        actorId: userId,
        action: 'MATCHING_PREFERENCES_UPDATED',
        resource: 'matching_preferences',
        resourceId: userId,
      },
    });
    return preferences;
  }

  private serializeProfile(user: {
    id: string;
    firstName: string | null;
    city: string | null;
    birthDate: Date | null;
    profile: {
      bio: string | null;
      interests: string[];
      values: string[];
      habits: string[];
      communicationStyle: string | null;
      relationshipExpectations: string[];
    } | null;
  }) {
    return {
      id: user.id,
      firstName: user.firstName,
      city: user.city,
      birthDate: user.birthDate,
      profile: user.profile
        ? {
            bio: user.profile.bio,
            interests: user.profile.interests,
            values: user.profile.values,
            habits: user.profile.habits,
            communicationStyle: user.profile.communicationStyle,
            relationshipExpectations: user.profile.relationshipExpectations,
          }
        : {
            bio: null,
            interests: [],
            values: [],
            habits: [],
            communicationStyle: null,
            relationshipExpectations: [],
          },
    };
  }
}
