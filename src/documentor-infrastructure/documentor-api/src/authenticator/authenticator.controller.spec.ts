import { Test, TestingModule } from '@nestjs/testing';
import { AuthenticatorController } from './authenticator.controller';
import { AuthenticatorService } from './authenticator.service';

describe('AppController', () => {
  let authenticatorController: AuthenticatorController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AuthenticatorController],
      providers: [AuthenticatorService],
    }).compile();

    authenticatorController = app.get<AuthenticatorController>(
      AuthenticatorController,
    );
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
