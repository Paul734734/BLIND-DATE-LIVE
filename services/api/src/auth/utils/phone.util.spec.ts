import { BadRequestException } from '@nestjs/common';
import { normalizePhone } from './phone.util';

describe('normalizePhone', () => {
  it('normalizes a valid Cameroon E.164 phone number', () => {
    expect(normalizePhone('+237699999999')).toBe('+237699999999');
  });

  it('requires the international prefix', () => {
    expect(() => normalizePhone('699999999')).toThrow(BadRequestException);
  });

  it('rejects invalid phone numbers', () => {
    expect(() => normalizePhone('+237123')).toThrow(BadRequestException);
  });
});
