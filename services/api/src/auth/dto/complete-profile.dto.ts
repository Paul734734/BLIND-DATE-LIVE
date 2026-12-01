import { IsBoolean, IsDateString, IsString, Length } from 'class-validator';

export class CompleteProfileDto {
  @IsString()
  @Length(2, 80)
  firstName!: string;

  @IsDateString()
  birthDate!: string;

  @IsString()
  @Length(2, 100)
  city!: string;

  @IsBoolean()
  termsAccepted!: boolean;

  @IsBoolean()
  privacyAccepted!: boolean;
}
