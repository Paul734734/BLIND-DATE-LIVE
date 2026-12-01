import { IsString, Matches, MaxLength } from 'class-validator';

export class RequestOtpDto {
  @IsString()
  @MaxLength(20)
  @Matches(/^\+[1-9][0-9\s().-]{7,18}$/)
  phone!: string;
}
