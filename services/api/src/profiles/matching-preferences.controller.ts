import { Body, Controller, Get, Put } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { UpdateMatchingPreferencesDto } from './dto/update-matching-preferences.dto';
import { ProfilesService } from './profiles.service';

@Controller('matching/preferences')
export class MatchingPreferencesController {
  constructor(private readonly profiles: ProfilesService) {}

  @Get()
  getMine(@CurrentUser() user: AuthenticatedUser) {
    return this.profiles.getPreferences(user.id);
  }

  @Put()
  updateMine(@CurrentUser() user: AuthenticatedUser, @Body() input: UpdateMatchingPreferencesDto) {
    return this.profiles.updatePreferences(user.id, input);
  }
}
