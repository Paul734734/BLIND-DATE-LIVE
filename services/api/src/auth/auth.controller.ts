import { Body, Controller, Get, Ip, Post, Req, Res, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import { RequestOtpDto } from './dto/request-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { CompleteProfileDto } from './dto/complete-profile.dto';
import { REFRESH_COOKIE_NAME, REFRESH_SESSION_DAYS } from './auth.constants';

type AuthenticatedRequest = Request & {
  user: { id: string; phone: string; firstName: string | null; status: string };
};

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService, private readonly config: ConfigService) {}

  private cookieOptions() {
    return {
      httpOnly: true,
      secure: this.config.get<string>('NODE_ENV') === 'production',
      sameSite: 'lax' as const,
      path: '/api/v1/auth',
      maxAge: REFRESH_SESSION_DAYS * 24 * 60 * 60 * 1000,
    };
  }

  @Post('otp/request')
  requestOtp(@Body() body: RequestOtpDto) {
    return this.auth.requestOtp(body.phone);
  }

  @Post('otp/verify')
  async verifyOtp(@Body() body: VerifyOtpDto, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.verifyOtp(body.phone, body.code);
    response.cookie(REFRESH_COOKIE_NAME, result.refreshToken, this.cookieOptions());
    const { refreshToken: _refreshToken, ...safeResult } = result;
    return safeResult;
  }

  @Post('session/refresh')
  async refresh(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    const result = await this.auth.refresh(this.readCookie(request, REFRESH_COOKIE_NAME));
    response.cookie(REFRESH_COOKIE_NAME, result.refreshToken, this.cookieOptions());
    const { refreshToken: _refreshToken, ...safeResult } = result;
    return safeResult;
  }

  @UseGuards(AuthGuard)
  @Post('profile')
  completeProfile(@Req() request: AuthenticatedRequest, @Body() body: CompleteProfileDto, @Ip() ip: string) {
    return this.auth.completeProfile(request.user.id, body, ip);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  me(@Req() request: AuthenticatedRequest) {
    return request.user;
  }

  @UseGuards(AuthGuard)
  @Post('logout')
  async logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    await this.auth.logout(this.readCookie(request, REFRESH_COOKIE_NAME));
    response.clearCookie(REFRESH_COOKIE_NAME, this.cookieOptions());
    return { success: true };
  }

  private readCookie(request: Request, name: string): string | undefined {
    const header = request.headers.cookie;
    if (!header) return undefined;
    const entry = header.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
    if (!entry) return undefined;
    try {
      return decodeURIComponent(entry.slice(name.length + 1));
    } catch {
      return undefined;
    }
  }
}
