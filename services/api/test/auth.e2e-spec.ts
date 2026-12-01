import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { createId, createToken, hashToken } from '../src/auth/utils/crypto.util';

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
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();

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
    await prisma.message.deleteMany();
    await prisma.conversation.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.userReport.deleteMany();
    await prisma.userBlock.deleteMany();
    await prisma.couple.deleteMany();
    await prisma.matchingReservation.deleteMany();
    await prisma.matchProposal.deleteMany();
    await prisma.matchingScoringVersion.deleteMany();
    await prisma.questionnaireSubmission.deleteMany();
    await prisma.questionnaireVersion.deleteMany();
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

  async function createTestMember(
    phone: string,
    firstName: string,
    role: 'MEMBER' | 'DIRECTION' = 'MEMBER',
  ) {
    const now = new Date();
    const user = await prisma.user.create({
      data: {
        phone,
        firstName,
        birthDate: new Date('1997-04-10T00:00:00.000Z'),
        city: 'Yaoundé',
        termsAcceptedAt: now,
        privacyAcceptedAt: now,
        adultConfirmedAt: now,
        status: 'ACTIVE',
        role,
      },
    });
    const sessionId = createId();
    const refreshToken = createToken(48);
    const refreshSecret = app.get(ConfigService).getOrThrow<string>('JWT_REFRESH_SECRET');
    await prisma.session.create({
      data: {
        id: sessionId,
        userId: user.id,
        familyId: createId(),
        refreshTokenHash: hashToken(refreshToken, refreshSecret),
        expiresAt: new Date(now.getTime() + 3_600_000),
      },
    });
    const accessToken = await app.get(JwtService).signAsync({
      sub: user.id,
      sid: sessionId,
      role: user.role,
    });
    return { user, accessToken };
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

  it('serves a private adaptive questionnaire and validates completed answers', async () => {
    const phone = '+237699999995';
    const registrationToken = await verifyNewPhone(phone);
    const registration = await request(server())
      .post('/api/v1/auth/register')
      .send({
        registrationToken,
        firstName: 'Mireille',
        birthDate: '1997-04-10',
        city: 'Yaoundé',
        termsAccepted: true,
        privacyAccepted: true,
      })
      .expect(201);
    const accessToken = registration.body.accessToken as string;
    const userId = registration.body.user.id as string;

    const version = await prisma.questionnaireVersion.create({
      data: {
        version: 1,
        title: 'Questionnaire de compatibilité',
        description: 'Version de test',
        createdById: userId,
        status: 'PUBLISHED',
        publishedAt: new Date(),
        definition: {
          sections: [
            {
              id: 'interests',
              title: 'Centres d’intérêt',
              questions: [
                {
                  id: 'likes_music',
                  category: 'INTERESTS',
                  label: 'Aimez-vous la musique ?',
                  type: 'BOOLEAN',
                  required: true,
                },
                {
                  id: 'favorite_music',
                  category: 'INTERESTS',
                  label: 'Quel genre musical appréciez-vous ?',
                  type: 'TEXT',
                  required: true,
                  visibleWhen: { questionId: 'likes_music', equals: true },
                },
                {
                  id: 'relationship_goal',
                  category: 'RELATIONSHIP_EXPECTATIONS',
                  label: 'Quelle relation recherchez-vous ?',
                  type: 'SINGLE_CHOICE',
                  required: true,
                  options: [
                    { label: 'Sérieuse', value: 'SERIOUS' },
                    { label: 'À découvrir', value: 'DISCOVERY' },
                  ],
                },
              ],
            },
          ],
        },
      },
    });

    await request(server())
      .put('/api/v1/matching/questionnaire/current/answers')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ complete: false, answers: { likes_music: false, relationship_goal: 'SERIOUS' } })
      .expect(200);

    const hiddenQuestionnaire = await request(server())
      .get('/api/v1/matching/questionnaire/current')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
    expect(hiddenQuestionnaire.body.sections[0].questions.map((question: { id: string }) => question.id))
      .not.toContain('favorite_music');

    const current = await request(server())
      .get('/api/v1/matching/questionnaire/current')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);
    expect(current.body.version).toBe(1);
    expect(current.body.sections[0].questions).toHaveLength(2);

    await request(server())
      .put('/api/v1/matching/questionnaire/current/answers')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ complete: true, answers: { likes_music: true, favorite_music: 'Afrobeat' } })
      .expect(400);

    const completed = await request(server())
      .put('/api/v1/matching/questionnaire/current/answers')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        complete: true,
        answers: {
          likes_music: true,
          favorite_music: 'Afrobeat',
          relationship_goal: 'SERIOUS',
        },
      })
      .expect(200);
    expect(completed.body.complete).toBe(true);

    await request(server())
      .put('/api/v1/matching/questionnaire/current/answers')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ complete: true, answers: { likes_music: true, favorite_music: 'Afrobeat', relationship_goal: 'SERIOUS' } })
      .expect(409);

    await request(server())
      .get('/api/v1/admin/questionnaires')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(403);

    await request(server())
      .get('/api/v1/matching/questionnaire/current')
      .expect(401);

    expect(version.version).toBe(1);
  });

  it('creates one reciprocal proposal at the 90 percent threshold and forms a couple after two acceptances', async () => {
    const admin = await createTestMember('+237699999996', 'Admin', 'DIRECTION');
    const adminId = admin.user.id;
    const adminAccessToken = admin.accessToken;

    const memberOne = await createTestMember('+237699999997', 'Mireille');
    const memberTwo = await createTestMember('+237699999998', 'Samuel');
    const memberOneId = memberOne.user.id;
    const memberTwoId = memberTwo.user.id;
    const memberOneAccess = memberOne.accessToken;
    const memberTwoAccess = memberTwo.accessToken;

    const questionnaire = await prisma.questionnaireVersion.create({
      data: {
        version: 1,
        title: 'Questionnaire de compatibilité',
        createdById: adminId,
        status: 'PUBLISHED',
        publishedAt: new Date(),
        definition: {
          sections: [
            {
              id: 'values',
              title: 'Valeurs',
              questions: [
                {
                  id: 'respect',
                  category: 'VALUES',
                  label: 'Quelle importance accordez-vous au respect ?',
                  type: 'SINGLE_CHOICE',
                  required: true,
                  options: [
                    { label: 'Essentielle', value: 'ESSENTIAL' },
                    { label: 'Importante', value: 'IMPORTANT' },
                  ],
                },
              ],
            },
          ],
        },
      },
    });

    await prisma.questionnaireSubmission.createMany({
      data: [
        {
          userId: memberOneId,
          questionnaireVersionId: questionnaire.id,
          answers: { respect: 'ESSENTIAL' },
          completedAt: new Date(),
        },
        {
          userId: memberTwoId,
          questionnaireVersionId: questionnaire.id,
          answers: { respect: 'ESSENTIAL' },
          completedAt: new Date(),
        },
      ],
    });

    await prisma.matchingScoringVersion.create({
      data: {
        version: 1,
        categoryWeights: { VALUES: 100 },
        threshold: 90,
        status: 'PUBLISHED',
        createdById: adminId,
        publishedAt: new Date(),
      },
    });

    const run = await request(server())
      .post('/api/v1/admin/matching/run')
      .set('Authorization', `Bearer ${adminAccessToken}`)
      .expect(201);
    expect(run.body.proposalsCreated).toBe(1);
    expect(run.body.threshold).toBe(90);

    const proposalsOne = await request(server())
      .get('/api/v1/matching/proposals')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .expect(200);
    const proposalsTwo = await request(server())
      .get('/api/v1/matching/proposals')
      .set('Authorization', `Bearer ${memberTwoAccess}`)
      .expect(200);
    expect(proposalsOne.body).toHaveLength(1);
    expect(proposalsTwo.body).toHaveLength(1);
    expect(proposalsOne.body[0].compatibilityScore).toBe(100);
    expect(proposalsOne.body[0]).not.toHaveProperty('partner');
    const proposalId = proposalsOne.body[0].id as string;

    const firstDecision = await request(server())
      .post(`/api/v1/matching/proposals/${proposalId}/accept`)
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .expect(201);
    expect(firstDecision.body.coupleFormed).toBe(false);

    const secondDecision = await request(server())
      .post(`/api/v1/matching/proposals/${proposalId}/accept`)
      .set('Authorization', `Bearer ${memberTwoAccess}`)
      .expect(201);
    expect(secondDecision.body.coupleFormed).toBe(true);

    const couple = await request(server())
      .get('/api/v1/couples/me')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .expect(200);
    expect(couple.body.partner.firstName).toBe('Samuel');

    const sent = await request(server())
      .post('/api/v1/couples/me/messages')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .send({ content: 'Bonjour, comment allez-vous ?' })
      .expect(201);
    expect(sent.body.content).toBe('Bonjour, comment allez-vous ?');

    const received = await request(server())
      .get('/api/v1/couples/me/messages')
      .set('Authorization', `Bearer ${memberTwoAccess}`)
      .expect(200);
    expect(received.body.messages).toHaveLength(1);
    expect(received.body.messages[0].readAt).toBeTruthy();

    await request(server())
      .post('/api/v1/safety/blocks')
      .set('Authorization', `Bearer ${memberTwoAccess}`)
      .send({ userId: memberOneId, reason: 'Test block' })
      .expect(201);

    await request(server())
      .post('/api/v1/couples/me/messages')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .send({ content: 'Message après blocage' })
      .expect(403);

    const report = await request(server())
      .post('/api/v1/safety/reports')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .send({
        userId: memberTwoId,
        category: 'OTHER',
        description: 'Signalement de vérification du parcours de modération.',
      })
      .expect(201);

    await request(server())
      .patch(`/api/v1/admin/safety/reports/${report.body.id}`)
      .set('Authorization', `Bearer ${adminAccessToken}`)
      .send({ status: 'RESOLVED', resolution: 'Revue terminée.' })
      .expect(200);

    await request(server())
      .post('/api/v1/couples/me/dissolve')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .send({ confirm: true })
      .expect(201);

    const dissolved = await request(server())
      .get('/api/v1/couples/me')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .expect(200);
    expect(dissolved.body).toEqual({});

    const remainingProposals = await request(server())
      .get('/api/v1/matching/proposals')
      .set('Authorization', `Bearer ${memberOneAccess}`)
      .expect(200);
    expect(remainingProposals.body).toHaveLength(0);
  });

  it('does not propose members who explicitly excluded one another', async () => {
    const admin = await createTestMember('+237699999989', 'Admin', 'DIRECTION');
    const adminId = admin.user.id;
    const adminAccessToken = admin.accessToken;
    const members = [
      await createTestMember('+237699999988', 'Nadia'),
      await createTestMember('+237699999987', 'Jean'),
    ];

    const questionnaire = await prisma.questionnaireVersion.create({
      data: {
        version: 1,
        title: 'Questionnaire de test',
        createdById: adminId,
        status: 'PUBLISHED',
        publishedAt: new Date(),
        definition: {
          sections: [{
            id: 'values',
            title: 'Valeurs',
            questions: [{
              id: 'respect',
              category: 'VALUES',
              label: 'Respect',
              type: 'BOOLEAN',
              required: true,
            }],
          }],
        },
      },
    });
    await prisma.questionnaireSubmission.createMany({
      data: members.map((member) => ({
        userId: member.user.id,
        questionnaireVersionId: questionnaire.id,
        answers: { respect: true },
        completedAt: new Date(),
      })),
    });
    await prisma.matchingPreference.create({
      data: {
        userId: members[0].user.id,
        criteria: { excludedUserIds: [members[1].user.id] },
      },
    });
    await prisma.matchingScoringVersion.create({
      data: {
        version: 1,
        categoryWeights: { VALUES: 100 },
        threshold: 90,
        status: 'PUBLISHED',
        createdById: adminId,
        publishedAt: new Date(),
      },
    });

    const run = await request(server())
      .post('/api/v1/admin/matching/run')
      .set('Authorization', `Bearer ${adminAccessToken}`)
      .expect(201);
    expect(run.body.proposalsCreated).toBe(0);
    expect(run.body.eligiblePairs).toBe(0);
  });

});
