import { Test, TestingModule } from '@nestjs/testing';
import { ProjectController } from './project.controller';
import { ProjectServiceSql } from './project.service.sql';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { SqlConnection } from '../sqlConnection/sql.connection';

describe('Project Service SQL', () => {
  let projectService: ProjectServiceSql;
  let sqlConnection: SqlConnection;
  let projectsDb;

  beforeEach(async () => {
    projectsDb = [
      [
        {
          value: '0',
        },
        {
          value: 'project1name',
        },
        {
          value: 'project1desc',
        },
        {
          value: 'project1employer',
        },
      ],
      [
        {
          value: '1',
        },
        {
          value: 'project2name',
        },
        {
          value: 'project2desc',
        },
        {
          value: 'project2employer',
        },
      ],
      [
        {
          value: '2',
        },
        {
          value: 'project3name',
        },
        {
          value: 'project3desc',
        },
        {
          value: 'project3employer',
        },
      ],
    ];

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

      providers: [
        { provide: 'IProjectService', useClass: ProjectServiceSql },
        SqlConnection,
      ],
    }).compile();

    projectService = app.get('IProjectService');
    sqlConnection = app.get(SqlConnection);

    jest
      .spyOn(sqlConnection, 'executeSql')
      .mockImplementation(async (query: string) => {
        if (query == 'SELECT * FROM "project"') {
          return projectsDb;
        }

        if (query.includes(`SELECT * FROM "project" WHERE id = '`)) {
          let id = query.split(`SELECT * FROM "project" WHERE id = '`)[1];
          id = id.split('')[0];
          const rows = [];

          for (let index = 0; index < projectsDb.length; index++) {
            const row = projectsDb[index];

            if (row[0].value == id) {
              rows.push(row);
            }
          }

          return rows;
        }
      });
  });

  describe('F_2.*: getAll', () => {
    it('should get all projects', async () => {
      expect(await projectService.getAll()).toHaveLength(projectsDb.length);
    });
  });

  describe('F_2.*: get', () => {
    it('should get one project based on existing id', async () => {
      expect(await projectService.get('0')).toBeTruthy();
    });

    it('should get no project based on non-existing id', async () => {
      expect(await projectService.get('nonExistentId')).toBeFalsy();
    });
  });

  describe('Not_Implemented', () => {
    it('should throw not implemented error', async () => {
      expect(
        async () =>
          await projectService.update({
            employer: 'test',
            name: 'test',
            requirements: [],
          }),
      ).rejects.toThrow();
    });

    it('should throw not implemented error', async () => {
      expect(async () => await projectService.delete('0')).rejects.toThrow();
    });

    it('should throw not implemented error', async () => {
      expect(
        async () =>
          await projectService.create({
            employer: 'test',
            name: 'test',
            requirements: [],
          }),
      ).rejects.toThrow();
    });
  });
});
