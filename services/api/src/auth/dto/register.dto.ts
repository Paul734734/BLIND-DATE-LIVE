import { Equals, IsBoolean, IsString, Length, Matches } from 'class-validator';

export class RegisterDto {
  @IsString()
  @Length(40, 100)
  registrationToken!: string;

  @IsString()
  @Length(2, 80)
  firstName!: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  birthDate!: string;

  @IsString()
  @Length(2, 100)
  city!: string;

  @IsBoolean()
  @Equals(true)
  termsAccepted!: boolean;

  @IsBoolean()
  @Equals(true)
  privacyAccepted!: boolean;
}
