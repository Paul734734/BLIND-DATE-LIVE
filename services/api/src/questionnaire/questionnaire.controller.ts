import { Body, Controller, Get, Put } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { SaveAnswersDto } from './dto/save-answers.dto';
import { QuestionnaireService } from './questionnaire.service';

@Controller('matching/questionnaire')
export class QuestionnaireController {
  constructor(private readonly questionnaire: QuestionnaireService) {}

  @Get('current')
  getCurrent(@CurrentUser() user: AuthenticatedUser) {
    return this.questionnaire.getCurrent(user.id);
  }

  @Put('current/answers')
  saveAnswers(@CurrentUser() user: AuthenticatedUser, @Body() input: SaveAnswersDto) {
    return this.questionnaire.saveAnswers(user.id, input);
  }
}
