import { Test, TestingModule } from '@nestjs/testing';
import { DocplateController } from './docplate.controller';
import { DocplateServiceMongo } from './docplate.service.mongo';

describe('AppController', () => {
  let templateController: DocplateController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [DocplateController],
      providers: [DocplateServiceMongo],
    }).compile();

    templateController = app.get<DocplateController>(DocplateController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
