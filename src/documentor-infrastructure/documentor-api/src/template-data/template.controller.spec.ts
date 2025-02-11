import { Test, TestingModule } from '@nestjs/testing';
import { TemplateController } from './template.controller';
import { TemplateServiceMongo } from './template.service.mongo';

describe('AppController', () => {
  let templateController: TemplateController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TemplateController],
      providers: [TemplateServiceMongo],
    }).compile();

    templateController = app.get<TemplateController>(TemplateController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
