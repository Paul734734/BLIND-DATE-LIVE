import { Injectable } from '@nestjs/common';
import { OtpDeliveryRequest, OtpProvider } from '../interfaces/otp-provider.interface';

@Injectable()
export class DevelopmentOtpProvider implements OtpProvider {
  async send(_request: OtpDeliveryRequest): Promise<void> {
    return;
  }
}
