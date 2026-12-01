import { ServiceUnavailableException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { HealthService } from './health.service';

describe('HealthService', () => {
  const prisma = {
    $queryRawUnsafe: jest.fn(),
  } as unknown as PrismaService;

  let service: HealthService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new HealthService(prisma);
  });

  it('reports healthy when PostgreSQL responds', async () => {
    prisma.$queryRawUnsafe = jest.fn().mockResolvedValue([{ '?column?': 1 }]);

    const result = await service.check();

    expect(result.status).toBe('ok');
    expect(result.database).toBe('ok');
    expect(prisma.$queryRawUnsafe).toHaveBeenCalledWith('SELECT 1');
  });

  it('reports unavailable when PostgreSQL does not respond', async () => {
    prisma.$queryRawUnsafe = jest.fn().mockRejectedValue(new Error('connection refused'));

    await expect(service.check()).rejects.toBeInstanceOf(ServiceUnavailableException);
  });
});
