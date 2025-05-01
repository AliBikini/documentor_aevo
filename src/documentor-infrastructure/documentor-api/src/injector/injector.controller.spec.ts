import { Test, TestingModule } from '@nestjs/testing';
import { InjectorController } from './injector.controller';

describe('AppController', () => {
  let injectorController: InjectorController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [InjectorController],
      providers: [],
    }).compile();

    injectorController = app.get<InjectorController>(InjectorController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
