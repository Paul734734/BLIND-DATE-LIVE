import { IsObject, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class UpdateQuestionnaireDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsObject()
  definition?: Record<string, unknown>;
}
