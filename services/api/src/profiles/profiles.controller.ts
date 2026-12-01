import { Body, Controller, Get, Put } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profiles: ProfilesService) {}

  @Get('me')
  getMine(@CurrentUser() user: AuthenticatedUser) {
    return this.profiles.getMine(user.id);
  }

  @Put('me')
  updateMine(@CurrentUser() user: AuthenticatedUser, @Body() input: UpdateProfileDto) {
    return this.profiles.updateMine(user.id, input);
  }
}
