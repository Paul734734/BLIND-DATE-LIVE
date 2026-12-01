import { IsObject, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateQuestionnaireDto {
  @IsString()
  @MinLength(3)
  @MaxLength(160)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsObject()
  definition!: Record<string, unknown>;
}
