import { IsDateString, IsInt, IsString, Length, Min } from 'class-validator';

export class CreateSeasonDto {
  @IsInt()
  @Min(1)
  number!: number;

  @IsString()
  @Length(3, 160)
  name!: string;

  @IsString()
  @Length(1, 40)
  rulesVersion!: string;

  @IsDateString()
  startsAt!: string;

  @IsDateString()
  endsAt!: string;
}
