import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { verifyAccessToken } from './auth.utils';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authorization = request.headers.authorization as string | undefined;
    const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : '';
    const payload = verifyAccessToken(token, this.config.getOrThrow<string>('ACCESS_TOKEN_SECRET'));
    if (!payload) {
      throw new UnauthorizedException({ code: 'INVALID_ACCESS_TOKEN', message: 'Session invalide ou expirée.' });
    }

    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, phone: true, firstName: true, birthDate: true, city: true, role: true, status: true },
    });
    if (!user || ['SUSPENDED', 'CLOSED', 'RESTRICTED'].includes(user.status)) {
      throw new UnauthorizedException({ code: 'ACCOUNT_UNAVAILABLE', message: 'Ce compte ne peut pas accéder à cette ressource.' });
    }
    request.user = user;
    return true;
  }
}
