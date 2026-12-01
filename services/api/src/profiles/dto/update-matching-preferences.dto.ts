import { IsObject } from 'class-validator';

export class UpdateMatchingPreferencesDto {
  @IsObject()
  criteria!: Record<string, unknown>;
}
