import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { AuthenticatedUser } from '../auth/interfaces/authenticated-user.interface';
import { BlockUserDto } from './dto/block-user.dto';
import { ReportUserDto } from './dto/report-user.dto';
import { SafetyService } from './safety.service';

@Controller('safety')
export class SafetyController {
  constructor(private readonly safety: SafetyService) {}

  @Get('blocks')
  listBlocks(@CurrentUser() user: AuthenticatedUser) {
    return this.safety.listBlocks(user.id);
  }

  @Post('blocks')
  block(@CurrentUser() user: AuthenticatedUser, @Body() input: BlockUserDto) {
    return this.safety.block(user.id, input);
  }

  @Delete('blocks/:userId')
  unblock(@CurrentUser() user: AuthenticatedUser, @Param('userId') userId: string) {
    return this.safety.unblock(user.id, userId);
  }

  @Post('reports')
  report(@CurrentUser() user: AuthenticatedUser, @Body() input: ReportUserDto) {
    return this.safety.report(user.id, input);
  }
}
