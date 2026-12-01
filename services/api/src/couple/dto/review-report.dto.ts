import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export class ReviewReportDto {
  @IsIn(['IN_REVIEW', 'RESOLVED', 'DISMISSED'])
  status!: 'IN_REVIEW' | 'RESOLVED' | 'DISMISSED';

  @IsOptional()
  @IsString()
  @MaxLength(1500)
  resolution?: string;
}
