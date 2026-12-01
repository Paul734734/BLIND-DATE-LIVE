import { Body, Controller, Get, Post } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { CoupleChatService } from './couple-chat.service';
import { DissolveCoupleDto } from './dto/dissolve-couple.dto';
import { SendMessageDto } from './dto/send-message.dto';

@Controller('couples/me')
export class CoupleChatController {
  constructor(private readonly chat: CoupleChatService) {}

  @Get('messages')
  getMessages(@CurrentUser() user: AuthenticatedUser) {
    return this.chat.getMessages(user.id);
  }

  @Post('messages')
  sendMessage(@CurrentUser() user: AuthenticatedUser, @Body() input: SendMessageDto) {
    return this.chat.sendMessage(user.id, input);
  }

  @Post('dissolve')
  dissolve(@CurrentUser() user: AuthenticatedUser, @Body() input: DissolveCoupleDto) {
    return this.chat.dissolve(user.id, input);
  }
}
