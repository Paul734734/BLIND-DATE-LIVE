import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { CompetitionService } from './competition.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { CreateSeasonDto } from './dto/create-season.dto';
import { DivisionCycleDto } from './dto/division-cycle.dto';
import { EvaluateParticipationDto } from './dto/evaluate-participation.dto';
import { TournamentWinnerDto } from './dto/tournament-winner.dto';
import { VoidParticipationDto } from './dto/void-participation.dto';

@Controller('admin/competition')
@Roles(UserRole.COMPETITION_ADMIN, UserRole.DIRECTION, UserRole.SUPER_ADMIN)
export class CompetitionAdminController {
  constructor(private readonly competition: CompetitionService) {}

  @Get('seasons')
  listSeasons() {
    return this.competition.listSeasons();
  }

  @Get('seasons/:seasonId/challenges')
  listSeasonChallenges(@Param('seasonId') seasonId: string) {
    return this.competition.listSeasonChallenges(seasonId);
  }

  @Get('challenges/:challengeId/participations')
  listChallengeParticipations(@Param('challengeId') challengeId: string) {
    return this.competition.listChallengeParticipations(challengeId);
  }

  @Post('seasons')
  createSeason(@CurrentUser() user: AuthenticatedUser, @Body() input: CreateSeasonDto) {
    return this.competition.createSeason(input, user.id);
  }

  @Post('seasons/:id/publish')
  publishSeason(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.competition.publishSeason(id, user.id);
  }

  @Post('seasons/:id/activate')
  activateSeason(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.competition.activateSeason(id, user.id);
  }

  @Post('seasons/:id/complete')
  completeSeason(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.competition.completeSeason(id, user.id);
  }

  @Post('challenges')
  createChallenge(@CurrentUser() user: AuthenticatedUser, @Body() input: CreateChallengeDto) {
    return this.competition.createChallenge(input, user.id);
  }

  @Post('challenges/:id/publish')
  publishChallenge(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.competition.publishChallenge(id, user.id);
  }

  @Post('challenges/:id/close')
  closeChallenge(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.competition.closeChallenge(id, user.id);
  }

  @Post('participations/:id/evaluate')
  evaluateParticipation(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() input: EvaluateParticipationDto,
  ) {
    return this.competition.evaluateParticipation(id, input, user.id);
  }

  @Post('participations/:id/void')
  voidParticipation(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
    @Body() input: VoidParticipationDto,
  ) {
    return this.competition.voidParticipation(id, input.reason, user.id);
  }

  @Post('seasons/:seasonId/weekly-tournament-winner')
  awardWeeklyWinner(
    @CurrentUser() user: AuthenticatedUser,
    @Param('seasonId') seasonId: string,
    @Body() input: TournamentWinnerDto,
  ) {
    return this.competition.awardWeeklyTournamentWinner(seasonId, input.coupleId, user.id, input.weekKey);
  }

  @Post('seasons/:seasonId/division-cycle')
  applyDivisionCycle(
    @CurrentUser() user: AuthenticatedUser,
    @Param('seasonId') seasonId: string,
    @Body() input: DivisionCycleDto,
  ) {
    return this.competition.applyDivisionCycle(seasonId, input.cycleStart, input.cycleEnd, user.id);
  }
}
