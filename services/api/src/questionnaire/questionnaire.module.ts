import { Module } from '@nestjs/common';
import { QuestionnaireAdminController } from './questionnaire-admin.controller';
import { QuestionnaireController } from './questionnaire.controller';
import { QuestionnaireService } from './questionnaire.service';

@Module({
  controllers: [QuestionnaireController, QuestionnaireAdminController],
  providers: [QuestionnaireService],
  exports: [QuestionnaireService],
})
export class QuestionnaireModule {}
