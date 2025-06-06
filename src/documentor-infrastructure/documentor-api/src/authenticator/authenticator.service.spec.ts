import { Test, TestingModule } from '@nestjs/testing';
import { AuthenticatorService } from './authenticator.service';
import {
  TUser,
  TUserLogin,
  TUserRegister,
  UserRole,
} from '../../../../documentor-core/documentor-core';
import { IUserService } from '../user-data/iuser.service';
import { UserServiceSQL } from '../user-data/user.service.sql';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuardIsValidLogin } from './auth.guards';

describe('Authenticator Service', () => {
  let authenticatorService: AuthenticatorService;
  let userService: IUserService;
  let users: TUser[];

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

      providers: [
        AuthenticatorService,
        { provide: 'IUserService', useClass: UserServiceSQL },
        SqlConnection,
      ],
    })
      .overrideGuard(AuthGuardIsValidLogin)
      .useValue(authGuardIsValidLoginMock)
      .compile();

    authenticatorService = app.get(AuthenticatorService);
    userService = app.get('IUserService');

    users = [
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

    jest
      .spyOn(userService, 'create')
      .mockImplementation(async (userRegister: TUserRegister) => {
        users.push({
          id: 'newUser',
          credentials: {
            email: userRegister.credentials.email,
            password: userRegister.credentials.password,
          },
          nameFirst: userRegister.nameFirst,
          nameLast: userRegister.nameLast,
          role: userRegister.role,
          token: undefined,
        });

        return users[users.length - 1];
      });
  });

  describe('F_1.1: login', () => {
    it('should return token with valid login', async () => {
      const result = await authenticatorService.login({
        email: 'ali@mail.com',
        password: 'aliPassword',
      });

      expect(result).toBeTruthy();
    });

    it('should return no token with invalid login', async () => {
      const loginFalse: TUserLogin = {
        email: 'bob@mail.com',
        password: 'bobPassword',
      };

      expect(async () => {
        await authenticatorService.login(loginFalse);
      }).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('F_1.3: register', () => {
    it('should register valid new user', async () => {
      const userRegister: TUserRegister = {
        credentials: {
          email: 'alice@mail.com',
          password: 'alicePassword',
        },
        nameFirst: 'alice',
        nameLast: 'alicia',
        role: UserRole.member,
      };

      expect(
        await authenticatorService.register(userRegister, users[0].id),
      ).toBeTruthy();
    });

    it('should not register user with already existing email', async () => {
      const userRegister: TUserRegister = {
        credentials: {
          email: 'ali@mail.com',
          password: 'aliPassword',
        },
        nameFirst: 'ali',
        nameLast: 'baba',
        role: UserRole.member,
      };

      expect(
        async () =>
          await authenticatorService.register(userRegister, users[0].id),
      ).rejects.toThrow(ConflictException);
    });

    it('should not register valid user with non existing registerer', async () => {
      const userRegister: TUserRegister = {
        credentials: {
          email: 'alice@mail.com',
          password: 'alicePassword',
        },
        nameFirst: 'alice',
        nameLast: 'alicia',
        role: UserRole.member,
      };

      expect(
        async () =>
          await authenticatorService.register(
            userRegister,
            'nonExistentRegisterer',
          ),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should not register valid user with registerer with wrong role', async () => {
      const userRegister: TUserRegister = {
        credentials: {
          email: 'alice@mail.com',
          password: 'alicePassword',
        },
        nameFirst: 'alice',
        nameLast: 'alicia',
        role: UserRole.member,
      };

      expect(
        async () =>
          await authenticatorService.register(userRegister, users[1].id),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
