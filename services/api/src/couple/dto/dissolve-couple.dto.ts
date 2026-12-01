import { IsBoolean } from 'class-validator';

export class DissolveCoupleDto {
  @IsBoolean()
  confirm!: boolean;
}
