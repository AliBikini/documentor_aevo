import { Test, TestingModule } from '@nestjs/testing';
import { ProjectController } from './project.controller';
import { ProjectServiceSql } from './project.service.sql';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { TProject } from '../../../../documentor-core/documentor-core';

describe('Project Controller', () => {
  let projectController: ProjectController;
  let projectService: ProjectServiceSql;
  let projectsAll: TProject[];

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot(),
        JwtModule.registerAsync({
          imports: [ConfigModule],
          useFactory: async (configService: ConfigService) => ({
            secret: configService.get('DOCUMENTOR_API_SECRET', 'undefined'),
            signOptions: { expiresIn: '12 days' },
          }),
          inject: [ConfigService],
        }),
      ],

      controllers: [ProjectController],

      providers: [
        { provide: 'IProjectService', useClass: ProjectServiceSql },
        SqlConnection,
      ],
    }).compile();

    projectController = app.get(ProjectController);
    projectService = app.get('IProjectService');

    projectsAll = [
      {
        id: '0',
        employer: 'empl1',
        name: 'proj1',
      },
      {
        id: '1',
        employer: 'empl2',
        name: 'proj2',
      },
      {
        id: '2',
        employer: 'empl3',
        name: 'proj3',
      },
    ];

    jest.spyOn(projectService, 'getAll').mockImplementation(async () => {
      return projectsAll;
    });

    jest.spyOn(projectService, 'get').mockImplementation(async (id: string) => {
      for (let index = 0; index < projectsAll.length; index++) {
        const element = projectsAll[index];

        if (element.id == id) {
          return element;
        }
      }

      return undefined;
    });
  });

  describe('F_2.*: getAll', () => {
    it('should get all projects', async () => {
      expect(await projectController.getAll()).toHaveLength(projectsAll.length);
    });
  });

  describe('F_2.*: get', () => {
    it('should get existing project', async () => {
      expect(await projectController.get(projectsAll[0].id)).toBe(
        projectsAll[0],
      );
    });

    it('should get undefined if non existing project', async () => {
      expect(await projectController.get('nonExisting')).toBeFalsy();
    });
  });
});
