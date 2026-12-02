import { IsBoolean, IsInt, IsOptional, Max, Min } from 'class-validator';

export class EvaluateParticipationDto {
  @IsBoolean()
  participationValid!: boolean;

  @IsBoolean()
  objectiveAchieved!: boolean;

  @IsBoolean()
  victory!: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  scoreA?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  scoreB?: number;
}
