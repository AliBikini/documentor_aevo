import { Body, Controller, Get, Logger, Post, UseGuards, Request, Inject, UnauthorizedException } from '@nestjs/common';
import { Module, Template, TemplateDoc, UserRole } from '../../../../documentor-core/documentor-core';
import { AuthenticatorService } from './authenticator.service'
import { DtoUserLogin, DtoUserRegister, User } from '../../../../documentor-core/documentor-core';
import { AuthGuardIsValidLogin } from './auth.guards';
import { IUserService } from 'src/user-data/iuser.service';
import { debug } from 'console';

@Controller('auth')
export class AuthenticatorController {
  constructor(private readonly authenticatorService: AuthenticatorService, @Inject('IUserService')private userService: IUserService) {}

  @Post('login')
  async login(@Body() data: DtoUserLogin) : Promise<string>
  {
    Logger.log('Login...');

    return this.authenticatorService.login(data);
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post('register')
  async register(@Request() req: any, @Body() data: DtoUserRegister) : Promise<string>
  {
    Logger.log('Register...');

    if (req.role != UserRole.leader && req.role != UserRole.admin)
    {
      Logger.warn(`user ${data.email} (role: ${req.role}, from token) doesn't have authorization to register new users`)
      throw new UnauthorizedException("Role doesn't have authorization to register new users");
    }

    return this.authenticatorService.register(data);
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Get('validate')
  async validate(): Promise<any>
  {
      Logger.debug("Token is valid");
      return "Token is valid";
  }
}
