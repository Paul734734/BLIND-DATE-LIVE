import { IsBoolean, IsObject, IsOptional } from 'class-validator';

export class SaveAnswersDto {
  @IsObject()
  answers!: Record<string, unknown>;

  @IsOptional()
  @IsBoolean()
  complete?: boolean;
}
