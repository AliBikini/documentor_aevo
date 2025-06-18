import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserServiceSQL } from './user.service.sql';
import { SqlConnection } from '..//sqlConnection/sql.connection';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { UserRole } from '../../../../documentor-core/documentor-core';

describe('User Service SQL', () => {
  let userService: UserServiceSQL;
  let sqlConnection: SqlConnection;
  let usersDb;

  beforeEach(async () => {
    usersDb = [
      [
        {
          value: '0',
        },
        {
          value: 'ali@mail.com',
        },
        {
          value: 'aliPassword',
        },
        {
          value: 'leader',
        },
        {
          value: 'ali',
        },
        {
          value: 'baba',
        },
      ],
      [
        {
          value: '1',
        },
        {
          value: 'piet@mail.com',
        },
        {
          value: 'pietPassword',
        },
        {
          value: 'member',
        },
        {
          value: 'piet',
        },
        {
          value: 'peter',
        },
      ],
      [
        {
          value: '2',
        },
        {
          value: 'admin@mail.com',
        },
        {
          value: 'adminPassword',
        },
        {
          value: 'admin',
        },
        {
          value: 'admini',
        },
        {
          value: 'strator',
        },
      ],
    ];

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
        { provide: 'IUserService', useClass: UserServiceSQL },
        SqlConnection,
      ],
    }).compile();

    userService = app.get('IUserService');
    sqlConnection = app.get(SqlConnection);

    jest
      .spyOn(sqlConnection, 'executeSql')
      .mockImplementation(async (query: string) => {
        if (query.includes(`SELECT * FROM "user" WHERE email = `)) {
          let email = query.split(`SELECT * FROM "user" WHERE email = '`)[1];
          email = email.split("'")[0];

          const rows = [];

          for (let index = 0; index < usersDb.length; index++) {
            const row = usersDb[index];
            if (row[1].value == email) {
              rows.push(row);
            }
          }

          return rows;
        }
      });
  });

  describe('F_1.*: getByEmail', () => {
    it('should return user with existing email', async () => {
      expect(await userService.getByEmail('ali@mail.com')).toBeTruthy();
    });

    it('should return no user with non-existent email', async () => {
      expect(await userService.getByEmail('bob@mail.com')).toBeFalsy();
    });
  });

  describe('Not_Implemented', () => {
    it('should throw not implemented error', async () => {
      expect(async () => await userService.getAll()).rejects.toThrow();
    });

    it('should throw not implemented error', async () => {
      expect(async () => await userService.get('0')).rejects.toThrow();
    });

    it('should throw not implemented error', async () => {
      expect(
        async () =>
          await userService.create({
            credentials: { email: 'test', password: 'test' },
            nameFirst: 'test',
            nameLast: 'test',
            role: UserRole.admin,
          }),
      ).rejects.toThrow();
    });

    it('should throw not implemented error', async () => {
      expect(
        async () =>
          await userService.update({
            email: 'test',
            nameFirstUpdated: 'test',
            nameLastUpdated: 'test',
            roleUpdated: UserRole.admin,
          }),
      ).rejects.toThrow();
    });

    it('should throw not implemented error', async () => {
      expect(
        async () =>
          await userService.delete({
            emailUserToDelete: 'test',
          }),
      ).rejects.toThrow();
    });
  });
});
