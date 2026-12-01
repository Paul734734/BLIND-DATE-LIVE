import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, QuestionnaireStatus, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuestionnaireDto } from './dto/create-questionnaire.dto';
import { SaveAnswersDto } from './dto/save-answers.dto';
import { UpdateQuestionnaireDto } from './dto/update-questionnaire.dto';
import {
  QUESTION_CATEGORIES,
  QUESTION_TYPES,
  QuestionnaireDefinition,
  QuestionnaireQuestion,
} from './questionnaire.types';

@Injectable()
export class QuestionnaireService {
  constructor(private readonly prisma: PrismaService) {}

  async listVersions() {
    return this.prisma.questionnaireVersion.findMany({
      orderBy: { version: 'desc' },
      select: {
        id: true,
        version: true,
        title: true,
        description: true,
        status: true,
        publishedAt: true,
        createdAt: true,
      },
    });
  }

  async createDraft(input: CreateQuestionnaireDto, actorId: string) {
    const definition = this.validateDefinition(input.definition);
    const latest = await this.prisma.questionnaireVersion.findFirst({
      orderBy: { version: 'desc' },
      select: { version: true },
    });
    return this.prisma.questionnaireVersion.create({
      data: {
        version: (latest?.version ?? 0) + 1,
        title: input.title.trim(),
        description: input.description?.trim(),
        definition: definition as unknown as Prisma.InputJsonValue,
        createdById: actorId,
      },
      select: {
        id: true,
        version: true,
        title: true,
        description: true,
        status: true,
        createdAt: true,
      },
    });
  }

  async updateDraft(id: string, input: UpdateQuestionnaireDto) {
    const current = await this.prisma.questionnaireVersion.findUnique({ where: { id } });
    if (!current) throw new NotFoundException('Version de questionnaire introuvable.');
    if (current.status !== QuestionnaireStatus.DRAFT) {
      throw new ConflictException('Seule une version brouillon peut être modifiée.');
    }

    const definition = input.definition ? this.validateDefinition(input.definition) : undefined;
    return this.prisma.questionnaireVersion.update({
      where: { id },
      data: {
        ...(input.title !== undefined ? { title: input.title.trim() } : {}),
        ...(input.description !== undefined ? { description: input.description.trim() } : {}),
        ...(definition ? { definition: definition as unknown as Prisma.InputJsonValue } : {}),
      },
      select: {
        id: true,
        version: true,
        title: true,
        description: true,
        status: true,
        createdAt: true,
      },
    });
  }

  async publish(id: string, actorId: string) {
    return this.prisma.$transaction(async (tx) => {
      const draft = await tx.questionnaireVersion.findUnique({ where: { id } });
      if (!draft) throw new NotFoundException('Version de questionnaire introuvable.');
      if (draft.status !== QuestionnaireStatus.DRAFT) {
        throw new ConflictException('Cette version n’est plus un brouillon.');
      }

      const definition = this.validateDefinition(draft.definition);
      await tx.questionnaireVersion.updateMany({
        where: { status: QuestionnaireStatus.PUBLISHED },
        data: { status: QuestionnaireStatus.ARCHIVED },
      });
      const published = await tx.questionnaireVersion.update({
        where: { id },
        data: { status: QuestionnaireStatus.PUBLISHED, publishedAt: new Date() },
        select: { id: true, version: true, title: true, status: true, publishedAt: true },
      });
      await tx.auditLog.create({
        data: {
          actorId,
          action: 'QUESTIONNAIRE_VERSION_PUBLISHED',
          resource: 'questionnaire_version',
          resourceId: id,
          metadata: { version: draft.version, questionCount: this.questions(definition).length },
        },
      });
      return published;
    });
  }

  async getCurrent(userId: string) {
    const version = await this.prisma.questionnaireVersion.findFirst({
      where: { status: QuestionnaireStatus.PUBLISHED },
      orderBy: { version: 'desc' },
    });
    if (!version) throw new NotFoundException('Aucun questionnaire de matching n’est actuellement publié.');

    const submission = await this.prisma.questionnaireSubmission.findUnique({
      where: {
        userId_questionnaireVersionId: {
          userId,
          questionnaireVersionId: version.id,
        },
      },
      select: { answers: true, completedAt: true, updatedAt: true },
    });
    const definition = version.definition as unknown as QuestionnaireDefinition;
    const answers = (submission?.answers ?? {}) as Record<string, unknown>;
    return {
      id: version.id,
      version: version.version,
      title: version.title,
      description: version.description,
      sections: this.visibleSections(definition, answers),
      answers,
      completedAt: submission?.completedAt ?? null,
      updatedAt: submission?.updatedAt ?? null,
    };
  }

  async saveAnswers(userId: string, input: SaveAnswersDto) {
    if (
      !input.answers ||
      Array.isArray(input.answers) ||
      typeof input.answers !== 'object' ||
      Buffer.byteLength(JSON.stringify(input.answers), 'utf8') > 30_000
    ) {
      throw new BadRequestException('Les réponses sont invalides ou trop volumineuses.');
    }

    const version = await this.prisma.questionnaireVersion.findFirst({
      where: { status: QuestionnaireStatus.PUBLISHED },
      orderBy: { version: 'desc' },
    });
    if (!version) throw new NotFoundException('Aucun questionnaire de matching n’est actuellement publié.');

    const existing = await this.prisma.questionnaireSubmission.findUnique({
      where: {
        userId_questionnaireVersionId: {
          userId,
          questionnaireVersionId: version.id,
        },
      },
    });
    if (existing?.completedAt) {
      throw new ConflictException('Ce questionnaire est déjà validé pour cette version.');
    }

    const definition = version.definition as unknown as QuestionnaireDefinition;
    this.validateAnswers(definition, input.answers, input.complete === true);

    const submission = await this.prisma.questionnaireSubmission.upsert({
      where: {
        userId_questionnaireVersionId: {
          userId,
          questionnaireVersionId: version.id,
        },
      },
      create: {
        userId,
        questionnaireVersionId: version.id,
        answers: input.answers as Prisma.InputJsonValue,
        completedAt: input.complete ? new Date() : null,
      },
      update: {
        answers: input.answers as Prisma.InputJsonValue,
        ...(input.complete ? { completedAt: new Date() } : {}),
      },
      select: { id: true, completedAt: true, updatedAt: true },
    });

    await this.prisma.auditLog.create({
      data: {
        actorId: userId,
        action: input.complete ? 'MATCHING_QUESTIONNAIRE_COMPLETED' : 'MATCHING_QUESTIONNAIRE_SAVED',
        resource: 'questionnaire_submission',
        resourceId: submission.id,
        metadata: { version: version.version, answerCount: Object.keys(input.answers).length },
      },
    });

    return {
      ...submission,
      complete: Boolean(submission.completedAt),
    };
  }

  private validateDefinition(raw: unknown): QuestionnaireDefinition {
    if (
      !raw ||
      Array.isArray(raw) ||
      typeof raw !== 'object' ||
      Buffer.byteLength(JSON.stringify(raw), 'utf8') > 50_000
    ) {
      throw new BadRequestException('La définition du questionnaire est invalide.');
    }

    const definition = raw as QuestionnaireDefinition;
    if (!Array.isArray(definition.sections) || definition.sections.length === 0 || definition.sections.length > 20) {
      throw new BadRequestException('Le questionnaire doit contenir entre 1 et 20 sections.');
    }

    const ids = new Set<string>();
    const questions = this.questions(definition);
    if (definition.sections.some((section) => !section || typeof section !== 'object')) {
      throw new BadRequestException('Une section du questionnaire est invalide.');
    }
    const positions = new Map(questions.map((question, index) => [question.id, index]));
    if (questions.length === 0 || questions.length > 150) {
      throw new BadRequestException('Le questionnaire doit contenir entre 1 et 150 questions.');
    }

    for (const section of definition.sections) {
      if (!section.id || !section.title || !Array.isArray(section.questions)) {
        throw new BadRequestException('Une section du questionnaire est incomplète.');
      }
    }

    for (const question of questions) {
      if (
        !/^[a-zA-Z0-9_-]{2,80}$/.test(question.id) ||
        ids.has(question.id) ||
        !QUESTION_CATEGORIES.includes(question.category) ||
        !QUESTION_TYPES.includes(question.type) ||
        typeof question.label !== 'string' ||
        question.label.length < 3 ||
        question.label.length > 240 ||
        typeof question.required !== 'boolean'
      ) {
        throw new BadRequestException('Une question contient des propriétés invalides.');
      }
      ids.add(question.id);

      if (['SINGLE_CHOICE', 'MULTIPLE_CHOICE'].includes(question.type)) {
        if (!Array.isArray(question.options) || question.options.length < 2 || question.options.length > 20) {
          throw new BadRequestException(`Les options de la question ${question.id} sont invalides.`);
        }
        const values = new Set<string>();
        for (const option of question.options) {
          if (
            !option ||
            typeof option.label !== 'string' ||
            option.label.length > 120 ||
            typeof option.value !== 'string' ||
            option.value.length > 80 ||
            values.has(option.value)
          ) {
            throw new BadRequestException(`Une option de la question ${question.id} est invalide.`);
          }
          values.add(option.value);
        }
      }

      if (question.type === 'SCALE') {
        if (
          !Number.isInteger(question.min) ||
          !Number.isInteger(question.max) ||
          question.min! < 0 ||
          question.max! > 100 ||
          question.min! >= question.max!
        ) {
          throw new BadRequestException(`L’échelle de la question ${question.id} est invalide.`);
        }
      }

      if (
        question.visibleWhen &&
        (!question.visibleWhen.questionId ||
          question.visibleWhen.questionId === question.id ||
          !['string', 'number', 'boolean'].includes(typeof question.visibleWhen.equals))
      ) {
        throw new BadRequestException('Une condition adaptative est invalide.');
      }
    }

    for (const question of questions) {
      if (question.visibleWhen) {
        const dependencyPosition = positions.get(question.visibleWhen.questionId);
        const questionPosition = positions.get(question.id);
        if (dependencyPosition === undefined || dependencyPosition >= questionPosition!) {
          throw new BadRequestException('Une condition adaptative doit référencer une question précédente.');
        }
      }
    }

    return definition;
  }

  private validateAnswers(
    definition: QuestionnaireDefinition,
    answers: Record<string, unknown>,
    complete: boolean,
  ) {
    const questions = this.questions(definition);
    const byId = new Map(questions.map((question) => [question.id, question]));
    const visible = new Set(
      questions
        .filter((question) => this.isVisible(question, answers))
        .map((question) => question.id),
    );

    for (const key of Object.keys(answers)) {
      const question = byId.get(key);
      if (!question || !visible.has(key)) {
        throw new BadRequestException('Une réponse concerne une question inconnue ou non affichée.');
      }
      const value = answers[key];
      if (this.isEmptyAnswer(value)) {
        if (question.required && complete) {
          throw new BadRequestException(`La réponse à « ${question.label} » est obligatoire.`);
        }
        continue;
      }

      if (question.type === 'TEXT' && (typeof value !== 'string' || value.length > 1000)) {
        throw new BadRequestException(`La réponse à « ${question.label} » est invalide.`);
      }
      if (question.type === 'BOOLEAN' && typeof value !== 'boolean') {
        throw new BadRequestException(`La réponse à « ${question.label} » est invalide.`);
      }
      if (question.type === 'SCALE' && (
        typeof value !== 'number' || !Number.isInteger(value) ||
        value < question.min! || value > question.max!
      )) {
        throw new BadRequestException(`La réponse à « ${question.label} » est invalide.`);
      }
      if (question.type === 'SINGLE_CHOICE' && (
        typeof value !== 'string' || !question.options?.some((option) => option.value === value)
      )) {
        throw new BadRequestException(`La réponse à « ${question.label} » est invalide.`);
      }
      if (question.type === 'MULTIPLE_CHOICE' && (
        !Array.isArray(value) ||
        new Set(value).size !== value.length ||
        value.some((choice) => typeof choice !== 'string' || !question.options?.some((option) => option.value === choice))
      )) {
        throw new BadRequestException(`La réponse à « ${question.label} » est invalide.`);
      }
    }

    if (complete) {
      for (const question of questions) {
        if (visible.has(question.id) && question.required) {
          const value = answers[question.id];
          if (this.isEmptyAnswer(value)) {
            throw new BadRequestException(`La réponse à « ${question.label} » est obligatoire.`);
          }
        }
      }
    }
  }

  private isEmptyAnswer(value: unknown) {
    return value === undefined || value === null || (typeof value === 'string' && value.trim() === '') || (Array.isArray(value) && value.length === 0);
  }

  private visibleSections(definition: QuestionnaireDefinition, answers: Record<string, unknown>) {
    return definition.sections
      .map((section) => ({
        ...section,
        questions: section.questions.filter((question) => this.isVisible(question, answers)),
      }))
      .filter((section) => section.questions.length > 0);
  }

  private isVisible(question: QuestionnaireQuestion, answers: Record<string, unknown>) {
    if (!question.visibleWhen) return true;
    return JSON.stringify(answers[question.visibleWhen.questionId]) === JSON.stringify(question.visibleWhen.equals);
  }

  private questions(definition: QuestionnaireDefinition) {
    return Array.isArray(definition?.sections)
      ? definition.sections.flatMap((section) =>
          section && Array.isArray(section.questions) ? section.questions : [],
        )
      : [];
  }
}
