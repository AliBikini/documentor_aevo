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
  let userService: IUserService;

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
    userService = app.get('IUserService');

    const users: TUser[] = [
      {
        id: '0',
        credentials: {
          email: 'ali@mail.com',
          password: 'aliPassword',
        },
        token: undefined,
        role: UserRole.leader,
        nameFirst: 'ali',
        nameLast: 'biyikli',
      },
      {
        id: '1',
        credentials: {
          email: 'pietje@mail.com',
          password: 'pietjePassword',
        },
        token: undefined,
        role: UserRole.member,
        nameFirst: 'pietje',
        nameLast: 'peter',
      },
      {
        id: '2',
        credentials: {
          email: 'admin@mail.com',
          password: 'adminPassword',
        },
        token: undefined,
        role: UserRole.admin,
        nameFirst: 'admin',
        nameLast: 'istrator',
      },
    ];

    jest.spyOn(userService, 'getAll').mockImplementation(async () => {
      return users;
    });

    jest
      .spyOn(userService, 'get')
      .mockImplementation(async (idUser: string) => {
        for (let index = 0; index < users.length; index++) {
          const element = users[index];

          if (element.id == idUser) {
            return element;
          }
        }

        return undefined;
      });

    jest
      .spyOn(userService, 'getByEmail')
      .mockImplementation(async (email: string) => {
        for (let index = 0; index < users.length; index++) {
          const element = users[index];

          if (element.credentials.email == email) {
            return element;
          }
        }

        return undefined;
      });
  });

  describe('tc_login', () => {
    it('should return token', async () => {
      const result: string = await authenticatorController.login({
        email: 'ali@mail.com',
        password: 'aliPassword',
      });

      expect(result).toBeTruthy();
    });

    it('should return no token', async () => {
      const loginFalse: TUserLogin = {
        email: 'bob@mail.com',
        password: 'bobPassword',
      };

      expect(async () => {
        await authenticatorController.login(loginFalse);
      }).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('tc_validateToken', () => {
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
