import { Module } from '@nestjs/common';
import { AdminReportsController } from './admin-reports.controller';
import { CoupleChatController } from './couple-chat.controller';
import { CoupleChatService } from './couple-chat.service';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { SafetyController } from './safety.controller';
import { SafetyService } from './safety.service';

@Module({
  controllers: [
    AdminReportsController,
    CoupleChatController,
    NotificationsController,
    SafetyController,
  ],
  providers: [CoupleChatService, NotificationsService, SafetyService],
  exports: [CoupleChatService, NotificationsService, SafetyService],
})
export class CoupleModule {}
