import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

describe('HealthController', () => {
  let controller: HealthController;
  const healthService = { check: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: HealthService, useValue: healthService }],
    }).compile();
    controller = module.get<HealthController>(HealthController);
  });

  it('returns the health status supplied by the service', async () => {
    const expected = {
      status: 'ok',
      database: 'ok',
      timestamp: '2026-12-01T08:00:00.000Z',
    };
    healthService.check.mockResolvedValue(expected);
    await expect(controller.check()).resolves.toEqual(expected);
    expect(healthService.check).toHaveBeenCalledTimes(1);
  });
});
