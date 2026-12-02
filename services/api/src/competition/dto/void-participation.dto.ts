import { IsString, Length } from 'class-validator';

export class VoidParticipationDto {
  @IsString()
  @Length(10, 500)
  reason!: string;
}
