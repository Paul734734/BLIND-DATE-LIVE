import { ChallengeType } from '@prisma/client';
import { IsBoolean, IsDateString, IsEnum, IsObject, IsOptional, IsString, IsUUID, Length } from 'class-validator';

export class CreateChallengeDto {
  @IsUUID()
  seasonId!: string;

  @IsString()
  @Length(1, 160)
  title!: string;

  @IsOptional()
  @IsString()
  @Length(0, 2000)
  description?: string;

  @IsEnum(ChallengeType)
  type!: ChallengeType;

  @IsOptional()
  @IsBoolean()
  isMain?: boolean;

  @IsDateString()
  opensAt!: string;

  @IsDateString()
  closesAt!: string;

  @IsObject()
  rubric!: Record<string, unknown>;
}
