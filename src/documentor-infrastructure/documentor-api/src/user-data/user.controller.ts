import { Controller, Get, Inject, Post } from '@nestjs/common';
import { Template, TemplateDoc, User } from '../../../../documentor-core/documentor-core';
import { IUserService } from './iuser.service';

@Controller('user')
export class UserController {
  constructor(@Inject('IUserService')private readonly userService: IUserService) {}
}
