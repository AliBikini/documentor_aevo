import { Test, TestingModule } from '@nestjs/testing';
import { TemplateDocRevisionController } from './template.doc.revision.controller';
import { ITemplateDocRevisionService } from './itemplate.doc.revision.service';
import { TemplateDocRevisionServiceMongo } from './template.doc.revision.service.mongo';

describe('AppController', () => {
  let revisionController: TemplateDocRevisionController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TemplateDocRevisionController],
      providers: [TemplateDocRevisionServiceMongo],
    }).compile();

    revisionController = app.get<TemplateDocRevisionController>(TemplateDocRevisionController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
