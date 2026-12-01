import { IsObject } from 'class-validator';

export class CreateScoringVersionDto {
  @IsObject()
  categoryWeights!: Record<string, number>;
}
