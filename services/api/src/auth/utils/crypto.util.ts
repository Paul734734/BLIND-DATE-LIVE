import { createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';

export function createToken(bytes = 32): string {
  return randomBytes(bytes).toString('base64url');
}

export function createId(): string {
  return randomUUID();
}

export function hashToken(value: string, secret: string): string {
  return createHmac('sha256', secret).update(value).digest('hex');
}

export function safeHashEquals(left: string, right: string): boolean {
  if (!/^[a-f0-9]{64}$/i.test(left) || !/^[a-f0-9]{64}$/i.test(right)) {
    return false;
  }
  return timingSafeEqual(Buffer.from(left, 'hex'), Buffer.from(right, 'hex'));
}
