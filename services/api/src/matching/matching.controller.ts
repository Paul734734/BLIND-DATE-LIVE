import { Controller, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { MatchingService } from './matching.service';

@Controller('matching')
export class MatchingController {
  constructor(private readonly matching: MatchingService) {}

  @Get('proposals')
  getProposals(@CurrentUser() user: AuthenticatedUser) {
    return this.matching.getMyProposals(user.id);
  }

  @Post('proposals/:id/accept')
  accept(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.matching.acceptProposal(user.id, id);
  }

  @Post('proposals/:id/reject')
  reject(@CurrentUser() user: AuthenticatedUser, @Param('id') id: string) {
    return this.matching.rejectProposal(user.id, id);
  }
}
