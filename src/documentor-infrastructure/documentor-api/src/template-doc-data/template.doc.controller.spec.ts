import { Test, TestingModule } from '@nestjs/testing';
import { TemplateDocController } from './template.doc.controller';
import { TemplateDocServiceMemory } from './template.doc.service';

describe('AppController', () => {
  let templateController: TemplateDocController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TemplateDocController],
      providers: [TemplateDocServiceMemory],
    }).compile();

    templateController = app.get<TemplateDocController>(TemplateDocController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
