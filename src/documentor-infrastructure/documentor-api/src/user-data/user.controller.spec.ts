import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { UserServiceSQL } from './user.service.sql';
import { SqlConnection } from '../sqlConnection/sql.connection';

describe('User Controller', () => {
  let userController: UserController;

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

      controllers: [UserController],

      providers: [
        { provide: 'IUserService', useClass: UserServiceSQL },
        SqlConnection,
      ],
    }).compile();

    userController = app.get(UserController);
  });

  describe('root', () => {
    it('should exist', () => {
      expect(userController).toBeTruthy();
    });
  });
});
