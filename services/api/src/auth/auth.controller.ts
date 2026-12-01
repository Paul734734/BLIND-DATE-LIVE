import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  Ip,
  Param,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Throttle } from '@nestjs/throttler';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { REFRESH_COOKIE_NAME } from './auth.constants';
import { CurrentUser } from './decorators/current-user.decorator';
import { Public } from './decorators/public.decorator';
import { RegisterDto } from './dto/register.dto';
import { RequestOtpDto } from './dto/request-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { AuthenticatedUser } from './interfaces/authenticated-user.interface';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  @Public()
  @Post('otp/request')
  @HttpCode(200)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  requestOtp(@Body() body: RequestOtpDto, @Ip() ipAddress?: string) {
    return this.authService.requestOtp(body.phone, ipAddress);
  }

  @Public()
  @Post('otp/verify')
  @HttpCode(200)
  @Throttle({ default: { limit: 8, ttl: 60_000 } })
  async verifyOtp(
    @Body() body: VerifyOtpDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.verifyOtp(body.phone, body.code, this.sessionContext(request));
    if ('refreshToken' in result) {
      this.setRefreshCookie(response, result.refreshToken, result.refreshExpiresAt);
      return {
        registrationRequired: false,
        authenticated: true,
        accessToken: result.accessToken,
        tokenType: 'Bearer',
        user: result.user,
      };
    }
    return result;
  }

  @Public()
  @Post('register')
  @HttpCode(201)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  async register(
    @Body() body: RegisterDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.register(body, this.sessionContext(request));
    this.setRefreshCookie(response, result.refreshToken, result.refreshExpiresAt);
    return {
      accessToken: result.accessToken,
      tokenType: 'Bearer',
      user: result.user,
    };
  }

  @Public()
  @Post('refresh')
  @HttpCode(200)
  @Throttle({ default: { limit: 12, ttl: 60_000 } })
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    this.assertTrustedOrigin(request);
    const refreshToken = request.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    if (!refreshToken) {
      throw new UnauthorizedException('Aucune session de renouvellement disponible.');
    }
    const result = await this.authService.refresh(refreshToken, this.sessionContext(request));
    this.setRefreshCookie(response, result.refreshToken, result.refreshExpiresAt);
    return {
      accessToken: result.accessToken,
      tokenType: 'Bearer',
      user: result.user,
    };
  }

  @Post('logout')
  @HttpCode(204)
  async logout(
    @CurrentUser() user: AuthenticatedUser,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.authService.logout(user.id, user.sessionId);
    this.clearRefreshCookie(response);
  }

  @Get('me')
  me(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.getMe(user.id);
  }

  @Get('sessions')
  sessions(@CurrentUser() user: AuthenticatedUser) {
    return this.authService.listSessions(user.id, user.sessionId);
  }

  @Delete('sessions/:id')
  @HttpCode(204)
  revokeSession(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') sessionId: string,
  ) {
    return this.authService.revokeSession(user.id, sessionId);
  }

  private assertTrustedOrigin(request: Request) {
    const origin = request.headers.origin;
    const allowedOrigins = this.config
      .get<string>('CORS_ORIGINS', '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);

    if (!origin || !allowedOrigins.includes(origin)) {
      throw new ForbiddenException('Origine non autorisée pour renouveler cette session.');
    }
  }

  private sessionContext(request: Request) {
    const userAgent = request.headers['user-agent'];
    return {
      ipAddress: request.ip,
      userAgent: Array.isArray(userAgent) ? userAgent.join(' ') : userAgent,
    };
  }

  private cookieOptions() {
    const production = this.config.get<string>('NODE_ENV') === 'production';
    const domain = this.config.get<string>('COOKIE_DOMAIN');
    return {
      httpOnly: true,
      secure: production,
      sameSite: production ? ('none' as const) : ('lax' as const),
      path: '/api/v1/auth',
      ...(domain ? { domain } : {}),
    };
  }

  private setRefreshCookie(response: Response, token: string, expiresAt: Date) {
    response.cookie(REFRESH_COOKIE_NAME, token, {
      ...this.cookieOptions(),
      expires: expiresAt,
    });
  }

  private clearRefreshCookie(response: Response) {
    response.clearCookie(REFRESH_COOKIE_NAME, this.cookieOptions());
  }
}
