import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { MatchingService } from './matching.service';

@Controller('couples')
export class CouplesController {
  constructor(private readonly matching: MatchingService) {}

  @Get('me')
  getMine(@CurrentUser() user: AuthenticatedUser) {
    return this.matching.getMyCouple(user.id);
  }
}
