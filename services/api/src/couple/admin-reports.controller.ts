import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { ReviewReportDto } from './dto/review-report.dto';
import { SafetyService } from './safety.service';

@Controller('admin/safety/reports')
@Roles(UserRole.DIRECTION, UserRole.SUPER_ADMIN)
export class AdminReportsController {
  constructor(private readonly safety: SafetyService) {}

  @Get()
  list() {
    return this.safety.listReports();
  }

  @Patch(':id')
  review(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() input: ReviewReportDto,
  ) {
    return this.safety.reviewReport(id, user.id, input);
  }
}
