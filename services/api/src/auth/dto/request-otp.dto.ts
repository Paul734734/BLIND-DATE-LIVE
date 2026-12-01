import { IsString, Length } from 'class-validator';

export class RequestOtpDto {
  @IsString()
  @Length(8, 20)
  phone!: string;
}
