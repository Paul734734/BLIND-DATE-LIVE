import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { CreateQuestionnaireDto } from './dto/create-questionnaire.dto';
import { UpdateQuestionnaireDto } from './dto/update-questionnaire.dto';
import { QuestionnaireService } from './questionnaire.service';

@Controller('admin/questionnaires')
@Roles(UserRole.DIRECTION, UserRole.SUPER_ADMIN)
export class QuestionnaireAdminController {
  constructor(private readonly questionnaire: QuestionnaireService) {}

  @Get()
  list() {
    return this.questionnaire.listVersions();
  }

  @Post()
  create(@CurrentUser() user: AuthenticatedUser, @Body() input: CreateQuestionnaireDto) {
    return this.questionnaire.createDraft(input, user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() input: UpdateQuestionnaireDto) {
    return this.questionnaire.updateDraft(id, input);
  }

  @Post(':id/publish')
  publish(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.questionnaire.publish(id, user.id);
  }
}
