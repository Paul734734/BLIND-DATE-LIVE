import { IsDateString } from 'class-validator';

export class DivisionCycleDto {
  @IsDateString()
  cycleStart!: string;

  @IsDateString()
  cycleEnd!: string;
}
