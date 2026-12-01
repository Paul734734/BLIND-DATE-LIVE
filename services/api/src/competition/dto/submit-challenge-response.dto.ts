import { IsString, Length } from 'class-validator';

export class SubmitChallengeResponseDto {
  @IsString()
  @Length(1, 5000)
  response!: string;
}
