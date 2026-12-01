import { Controller, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { CompetitionService } from './competition.service';

@Controller('competition')
export class CompetitionController {
  constructor(private readonly competition: CompetitionService) {}

  @Get('challenges')
  listChallenges() {
    return this.competition.listChallenges();
  }

  @Post('challenges/:id/participate')
  participate(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.competition.participate(user.id, id);
  }

  @Get('leaderboards/weekly')
  weeklyLeaderboard() {
    return this.competition.weeklyLeaderboard();
  }

  @Get('leaderboards/seasons/:seasonId')
  seasonLeaderboard(@Param('seasonId') seasonId: string) {
    return this.competition.seasonLeaderboard(seasonId);
  }

  @Get('me/progress')
  myProgress(@CurrentUser() user: AuthenticatedUser) {
    return this.competition.myProgress(user.id);
  }
}
