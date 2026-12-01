import { IsOptional, IsString, IsUUID, Matches } from 'class-validator';

export class TournamentWinnerDto {
  @IsUUID()
  coupleId!: string;

  @IsOptional()
  @IsString()
  @Matches(/^\\d{4}-\\d{2}-\\d{2}$/)
  weekKey?: string;
}
