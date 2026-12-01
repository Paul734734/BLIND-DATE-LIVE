import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { SmsDeliveryService } from './sms-delivery.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, AuthGuard, SmsDeliveryService],
  exports: [AuthGuard],
})
export class AuthModule {}
