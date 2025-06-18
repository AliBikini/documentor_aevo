import {
  Controller,
  Get,
  Inject,
  Post,
  UseGuards,
  Request,
  NotFoundException,
} from '@nestjs/common';
import { IUserService } from './iuser.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { TUser } from '../../../../documentor-core/documentor-core';

@Controller('user')
export class UserController {
  constructor(
    @Inject('IUserService') private readonly userService: IUserService,
  ) {}

  @UseGuards(AuthGuardIsValidLogin)
  @Get('userByToken')
  async getUserFromToken(@Request() req: any): Promise<TUser | undefined> {
    const user = await this.userService.get(req.id);

    if (user == undefined) {
      throw new NotFoundException('Could not find user from token');
    }

    return {
      id: user.id,
      credentials: undefined,
      nameFirst: user.nameFirst,
      nameLast: user.nameLast,
      role: user.role,
      token: undefined,
    };
  }
}
