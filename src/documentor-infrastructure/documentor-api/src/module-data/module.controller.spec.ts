import { Test, TestingModule } from '@nestjs/testing';
import { ModuleController } from './module.controller';
import { ModuleServiceMongo } from './module.service.mongo';

describe('AppController', () => {
  let moduleController: ModuleController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ModuleController],
      providers: [ModuleServiceMongo],
    }).compile();

    moduleController = app.get<ModuleController>(ModuleController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
