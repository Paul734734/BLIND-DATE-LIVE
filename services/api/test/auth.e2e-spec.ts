import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

function cookiePair(header: string | string[] | undefined): string {
  const value = Array.isArray(header) ? header[0] : header;
  if (!value) {
    throw new Error('Le cookie de session est absent de la réponse.');
  }
  return value.split(';', 1)[0];
}

describe('Identity HTTP flow', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  const server = () => app.getHttpServer();
  const trustedOrigin = 'http://localhost:5173';

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.use(cookieParser());
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }));
    await app.init();
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    await prisma.session.deleteMany();
    await prisma.auditLog.deleteMany();
    await prisma.registrationTicket.deleteMany();
    await prisma.otpChallenge.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  async function verifyNewPhone(phone: string): Promise<string> {
    const otpRequest = await request(server())
      .post('/api/v1/auth/otp/request')
      .send({ phone })
      .expect(200);

    expect(otpRequest.body).not.toHaveProperty('code');

    const verification = await request(server())
      .post('/api/v1/auth/otp/verify')
      .send({ phone, code: process.env.OTP_DEV_CODE ?? '123456' })
      .expect(200);

    expect(verification.body.registrationRequired).toBe(true);
    return verification.body.registrationToken as string;
  }

  it('verifies a phone and blocks an underage registration', async () => {
    const phone = '+237699999991';
    const registrationToken = await verifyNewPhone(phone);

    await request(server())
      .post('/api/v1/auth/register')
      .send({
        registrationToken,
        firstName: 'Test',
        birthDate: '2010-01-01',
        city: 'Yaoundé',
        termsAccepted: true,
        privacyAccepted: true,
      })
      .expect(403);

    await expect(prisma.user.findUnique({ where: { phone } })).resolves.toBeNull();
  });

  it('registers an adult, authenticates and rotates refresh tokens', async () => {
    const phone = '+237699999992';
    const registrationToken = await verifyNewPhone(phone);

    const registration = await request(server())
      .post('/api/v1/auth/register')
      .send({
        registrationToken,
        firstName: 'Aline',
        birthDate: '1998-05-12',
        city: 'Douala',
        termsAccepted: true,
        privacyAccepted: true,
      })
      .expect(201);

    expect(registration.body.user.phone).toBe(phone);
    expect(registration.body.accessToken).toBeTruthy();
    expect(registration.headers['set-cookie']).toBeDefined();

    const accessToken = registration.body.accessToken as string;
    const oldCookie = cookiePair(registration.headers['set-cookie']);

    await request(server())
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    const refreshed = await request(server())
      .post('/api/v1/auth/refresh')
      .set('Origin', trustedOrigin)
      .set('Cookie', oldCookie)
      .expect(200);

    expect(refreshed.body.accessToken).toBeTruthy();
    const newCookie = cookiePair(refreshed.headers['set-cookie']);

    await request(server())
      .post('/api/v1/auth/refresh')
      .set('Origin', trustedOrigin)
      .set('Cookie', oldCookie)
      .expect(401);

    await request(server())
      .post('/api/v1/auth/refresh')
      .set('Origin', trustedOrigin)
      .set('Cookie', newCookie)
      .expect(401);
  });

  it('revokes the current session on logout', async () => {
    const phone = '+237699999993';
    const registrationToken = await verifyNewPhone(phone);
    const registration = await request(server())
      .post('/api/v1/auth/register')
      .send({
        registrationToken,
        firstName: 'Paul',
        birthDate: '1999-03-20',
        city: 'Yaoundé',
        termsAccepted: true,
        privacyAccepted: true,
      })
      .expect(201);

    const accessToken = registration.body.accessToken as string;

    await request(server())
      .post('/api/v1/auth/logout')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(204);

    await request(server())
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(401);
  });
  it('keeps profile details and matching preferences private to the authenticated member', async () => {
    const phone = '+237699999994';
    const registrationToken = await verifyNewPhone(phone);
    const registration = await request(server())
      .post('/api/v1/auth/register')
      .send({
        registrationToken,
        firstName: 'Aline',
        birthDate: '1998-05-12',
        city: 'Douala',
        termsAccepted: true,
        privacyAccepted: true,
      })
      .expect(201);
    const accessToken = registration.body.accessToken as string;

    const initialProfile = await request(server())
      .get('/api/v1/profiles/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
    expect(initialProfile.body.firstName).toBe('Aline');
    expect(initialProfile.body.profile.interests).toEqual([]);

    const updatedProfile = await request(server())
      .put('/api/v1/profiles/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        firstName: 'Aline',
        city: 'Yaoundé',
        bio: 'J’aime la musique et les découvertes.',
        interests: ['Musique', 'Lecture'],
        values: ['Respect', 'Honnêteté'],
        habits: ['Sport'],
        communicationStyle: 'Communication ouverte',
        relationshipExpectations: ['Relation sérieuse'],
      })
      .expect(200);
    expect(updatedProfile.body.city).toBe('Yaoundé');
    expect(updatedProfile.body.profile.interests).toEqual(['Musique', 'Lecture']);

    const preferences = await request(server())
      .put('/api/v1/matching/preferences')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ criteria: { preferredTopics: ['Musique'], excludedCriteria: [] } })
      .expect(200);
    expect(preferences.body.criteria.preferredTopics).toEqual(['Musique']);

    await request(server())
      .get('/api/v1/matching/preferences')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    await request(server())
      .get('/api/v1/profiles/me')
      .expect(401);
  });

});
