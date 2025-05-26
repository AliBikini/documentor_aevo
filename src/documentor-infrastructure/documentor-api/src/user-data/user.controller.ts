import { Controller, Get, Inject, Post } from '@nestjs/common';
import { IUserService } from './iuser.service';

@Controller('user')
export class UserController {
  constructor(
    @Inject('IUserService') private readonly userService: IUserService,
  ) {}
}
