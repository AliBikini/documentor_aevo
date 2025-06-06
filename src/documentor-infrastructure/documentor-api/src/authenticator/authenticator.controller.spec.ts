import { Test, TestingModule } from '@nestjs/testing';
import { AuthenticatorController } from './authenticator.controller';
import { AuthenticatorService } from './authenticator.service';
import {
  TUser,
  TUserLogin,
  UserRole,
} from '../../../../documentor-core/documentor-core';
import { IUserService } from '../user-data/iuser.service';
import { UserServiceSQL } from '../user-data/user.service.sql';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { NotFoundException, UnauthorizedException } from '@nestjs/common';
import { AuthGuardIsValidLogin } from './auth.guards';

describe('Authenticator Controller', () => {
  let authenticatorController: AuthenticatorController;
  let authenticatorService: AuthenticatorService;

  const authGuardIsValidLoginMock = {
    canActivate(ctx) {
      return true;
    },
  };

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        JwtModule.registerAsync({
          imports: [ConfigModule],
          useFactory: async (configService: ConfigService) => ({
            secret: configService.get('DOCUMENTOR_API_SECRET', 'undefined'),
            signOptions: { expiresIn: '12 days' },
          }),
          inject: [ConfigService],
        }),
      ],

      controllers: [AuthenticatorController],
      providers: [
        AuthenticatorService,
        { provide: 'IUserService', useClass: UserServiceSQL },
        SqlConnection,
      ],
    })
      .overrideGuard(AuthGuardIsValidLogin)
      .useValue(authGuardIsValidLoginMock)
      .compile();

    authenticatorController = app.get(AuthenticatorController);
    authenticatorService = app.get(AuthenticatorService);

    const users: TUser[] = [
      {
        id: '0',
        credentials: {
          email: 'ali@mail.com',
          password: 'aliPassword',
        },
        nameFirst: 'ali',
        nameLast: 'baba',
        role: UserRole.admin,
        token: undefined,
      },
    ];

    jest
      .spyOn(authenticatorService, 'login')
      .mockImplementation(async (login: TUserLogin) => {
        for (let index = 0; index < users.length; index++) {
          const element = users[index];

          if (
            element.credentials.email == login.email &&
            element.credentials.password == login.password
          ) {
            return 'ok';
          }
        }

        return undefined;
      });

    jest
      .spyOn(authenticatorService, 'register')
      .mockImplementation(async () => {
        return 'ok';
      });
  });

  describe('F_1.1: login', () => {
    it('should return token with valid user', async () => {
      const result: string = await authenticatorController.login({
        email: 'ali@mail.com',
        password: 'aliPassword',
      });

      expect(result).toBeTruthy();
    });

    it('should return no token with invalid user', async () => {
      const result: string = await authenticatorController.login({
        email: 'bob@mail.com',
        password: 'bobPassword',
      });

      expect(result).toBeFalsy();
    });
  });

  describe('F_1.*: validate', () => {
    it('should validate', async () => {
      // const token: string = await authenticatorController.login({
      //   email: 'ali@mail.com',
      //   password: 'aliPassword',
      // });

      // expect(token).toBeTruthy();

      expect(async () => {
        const result = await authenticatorController.validate();
        console.log('log:');
        console.log(result);
        return result;
      }).toBeTruthy();
    });
  });
});
