import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SmsDeliveryService {
  private readonly logger = new Logger(SmsDeliveryService.name);

  constructor(private readonly config: ConfigService) {}

  async sendOtp(phone: string, code: string, expiresInSeconds: number): Promise<void> {
    const mode = this.config.get<string>('OTP_DELIVERY_MODE', 'console');
    const environment = this.config.get<string>('NODE_ENV', 'development');
    if (mode === 'console' && environment !== 'production') {
      this.logger.warn(`OTP de développement pour ${phone}: ${code} (expire dans ${expiresInSeconds}s)`);
      return;
    }
    throw new ServiceUnavailableException({
      code: 'SMS_PROVIDER_NOT_CONFIGURED',
      message: 'Le service SMS n’est pas encore configuré. Réessayez ultérieurement.',
    });
  }
}
