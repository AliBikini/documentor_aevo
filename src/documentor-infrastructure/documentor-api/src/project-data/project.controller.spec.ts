import { Test, TestingModule } from '@nestjs/testing';
import { ProjectController } from './project.controller';
import { ProjectServiceMemory } from './project.service.memory';
import { ProjectServiceSql } from './project.service.sql';

describe('Project Controller', () => {
  let projectController: ProjectController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProjectController],
      providers: [ProjectServiceSql],
    }).compile();

    projectController = app.get<ProjectController>(ProjectController);
  });

  // describe('F_3.6: getRequirements', () => {
  //   it('should get all requirements in existing project', () => {});
  // });
});
