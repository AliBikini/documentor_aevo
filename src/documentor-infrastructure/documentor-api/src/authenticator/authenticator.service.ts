import {
  ConflictException,
  Get,
  Inject,
  Logger,
  Module as ModuleNestjs,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { IUserService } from '../user-data/iuser.service';
import {
  TUser,
  TUserLogin,
  TUserRegister,
  UserRole,
} from '../../../../documentor-core/documentor-core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

export class AuthenticatorService {
  constructor(
    @Inject('IUserService') private userService: IUserService,
    private jwtService: JwtService,
  ) {}

  async login(userLogin: TUserLogin): Promise<string> {
    Logger.log('Login ' + userLogin.email);

    const userResult = await this.userService.getByEmail(userLogin.email);

    Logger.log(userResult);

    if (!userResult || userResult.credentials.password != userLogin.password) {
      const errMsg = 'Email not found or password invalid';
      Logger.warn(errMsg + ', email: ' + userLogin.email);
      throw new UnauthorizedException(errMsg);
    }

    const payload = { id: userResult.id, role: userResult.role };

    Logger.debug(payload);
    return await this.jwtService.signAsync(payload);
  }

  async register(
    userRegister: TUserRegister,
    idUserRegisterer: string,
  ): Promise<string> {
    const userRegisterer = await this.userService.get(idUserRegisterer);

    if (userRegisterer == undefined) {
      Logger.warn(`No user found as registerer with id ${idUserRegisterer}`);
      throw new UnauthorizedException('Registerer does not exist');
    }

    if (
      userRegisterer.role != UserRole.leader &&
      userRegisterer.role != UserRole.admin
    ) {
      Logger.warn(
        `User ${userRegisterer.credentials.email} (role: ${userRegisterer.role}) doesn't have authorization to register new users`,
      );
      throw new UnauthorizedException(
        "Role doesn't have authorization to register new users",
      );
    }

    Logger.log('Register ' + userRegister.credentials.email);

    if (await this.userService.getByEmail(userRegister.credentials.email)) {
      Logger.warn('user with email already exists');
      throw new ConflictException('User with email already exists');
    }

    Logger.debug('User not found, creating');
    const userNew = await this.userService.create(userRegister);

    if (userNew == undefined) {
      Logger.error('Error with inserting new user, user service failed');
      throw new ConflictException('Error with inserting new user');
    }

    Logger.debug('User created');
    return await this.login({
      email: userNew.credentials.email,
      password: userNew.credentials.password,
    });
  }
}
