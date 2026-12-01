import { BadRequestException } from '@nestjs/common';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

export function normalizePhone(value: string): string {
  if (!value.startsWith('+')) {
    throw new BadRequestException('Utilisez un numéro avec indicatif international, par exemple +237.');
  }
  const phone = parsePhoneNumberFromString(value);
  if (!phone || !phone.isValid()) {
    throw new BadRequestException('Le numéro de téléphone est invalide.');
  }
  return phone.number;
}
