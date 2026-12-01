import { Module } from '@nestjs/common';
import { MatchingPreferencesController } from './matching-preferences.controller';
import { ProfilesController } from './profiles.controller';
import { ProfilesService } from './profiles.service';

@Module({
  controllers: [ProfilesController, MatchingPreferencesController],
  providers: [ProfilesService],
  exports: [ProfilesService],
})
export class ProfilesModule {}
