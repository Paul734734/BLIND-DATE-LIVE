import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { CreateScoringVersionDto } from './dto/create-scoring-version.dto';
import { MatchingService } from './matching.service';

@Controller('admin/matching')
@Roles(UserRole.DIRECTION, UserRole.SUPER_ADMIN)
export class MatchingAdminController {
  constructor(private readonly matching: MatchingService) {}

  @Get('scoring-versions')
  listScoringVersions() {
    return this.matching.listScoringVersions();
  }

  @Post('scoring-versions')
  createScoringVersion(
    @CurrentUser() user: AuthenticatedUser,
    @Body() input: CreateScoringVersionDto,
  ) {
    return this.matching.createScoringDraft(input, user.id);
  }

  @Post('scoring-versions/:id/publish')
  publishScoringVersion(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
  ) {
    return this.matching.publishScoringVersion(id, user.id);
  }

  @Post('run')
  run(@CurrentUser() user: AuthenticatedUser) {
    return this.matching.runMatching(user.id);
  }
}
