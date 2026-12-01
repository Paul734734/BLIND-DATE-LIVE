import { Module } from '@nestjs/common';
import { CouplesController } from './couples.controller';
import { MatchingAdminController } from './matching-admin.controller';
import { MatchingController } from './matching.controller';
import { MatchingService } from './matching.service';

@Module({
  controllers: [MatchingController, MatchingAdminController, CouplesController],
  providers: [MatchingService],
  exports: [MatchingService],
})
export class MatchingModule {}
