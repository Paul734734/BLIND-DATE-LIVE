process.env.NODE_ENV = 'test';
if (!process.env.JWT_ACCESS_SECRET || process.env.JWT_ACCESS_SECRET.length < 32) {
  process.env.JWT_ACCESS_SECRET = 'test-only-access-secret-0123456789abcdef';
}
if (!process.env.JWT_REFRESH_SECRET || process.env.JWT_REFRESH_SECRET.length < 32) {
  process.env.JWT_REFRESH_SECRET = 'test-only-refresh-secret-0123456789abcdef';
}
if (!process.env.OTP_HASH_SECRET || process.env.OTP_HASH_SECRET.length < 32) {
  process.env.OTP_HASH_SECRET = 'test-only-otp-hash-secret-0123456789abcdef';
}
process.env.OTP_PROVIDER ??= 'development';
process.env.OTP_DEV_CODE ??= '123456';
process.env.CORS_ORIGINS ??= 'http://localhost:5173';
