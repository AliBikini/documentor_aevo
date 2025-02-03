import { Test, TestingModule } from '@nestjs/testing';
import { TemplateController } from './template.controller';
import { TemplateServiceMemory } from './template.service';

describe('AppController', () => {
  let templateController: TemplateController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TemplateController],
      providers: [TemplateServiceMemory],
    }).compile();

    templateController = app.get<TemplateController>(TemplateController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
