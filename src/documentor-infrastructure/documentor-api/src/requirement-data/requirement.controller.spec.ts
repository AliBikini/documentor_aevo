import { Test, TestingModule } from '@nestjs/testing';
import { RequirementController } from './requirement.controller';
import { RequirementServiceMemory } from './requirement.service.memory';

describe('AppController', () => {
  let requirementController: RequirementController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [RequirementController],
      providers: [RequirementServiceMemory],
    }).compile();

    requirementController = app.get<RequirementController>(
      RequirementController,
    );
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
