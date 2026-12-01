import { IsEnum, IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';
import { UserReportCategory } from '@prisma/client';

export class ReportUserDto {
  @IsUUID()
  userId!: string;

  @IsEnum(UserReportCategory)
  category!: UserReportCategory;

  @IsString()
  @MinLength(10)
  @MaxLength(1500)
  description!: string;
}
