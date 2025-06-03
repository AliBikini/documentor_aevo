import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { IProjectService } from '../project-data/iproject.service';
import { ProjectServiceSql } from '../project-data/project.service.sql';
import { RequirementServiceSql } from '../requirement-data/requirement.service.sql';
import { SqlConnection } from '../sqlConnection/sql.connection';
import {
  TProject,
  TRequirementCreate,
  TRequirementUpdate,
} from '../../../../documentor-core/documentor-core';

describe('Requirement Service SQL', () => {
  let requirementService: RequirementServiceSql;
  let sqlConnectionMocked: SqlConnection;
  let projectServiceMocked: IProjectService;
  let projectsAll: TProject[];
  let reqDbResultAll;

  beforeEach(async () => {
    projectsAll = [
      {
        id: '0',
        employer: 'testEmployer1',
        name: 'testName1',
      },
      {
        id: '1',
        employer: 'testEmployer2',
        name: 'testName2',
      },
      {
        id: '2',
        employer: 'testEmployer3',
        name: 'testName3',
      },
      {
        id: '3',
        employer: 'testEmployer4',
        name: 'testName4',
      },
    ];

    reqDbResultAll = [
      [
        {
          value: '0',
        },
        {
          value: '0',
        },
        {
          value: null,
        },
        {
          value: 'req1Code',
        },
        {
          value: 'req1Name',
        },
        {
          value: 'req1Desc',
        },
      ],
      [
        {
          value: '1',
        },
        {
          value: '0',
        },
        {
          value: '0',
        },
        {
          value: 'req2Code',
        },
        {
          value: 'req2Name',
        },
        {
          value: 'req2Desc',
        },
      ],
      [
        {
          value: '2',
        },
        {
          value: '1',
        },
        {
          value: null,
        },
        {
          value: 'req3Code',
        },
        {
          value: 'req3Name',
        },
        {
          value: 'req3Desc',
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
        { provide: 'IRequirementService', useClass: RequirementServiceSql },
        { provide: 'IProjectService', useClass: ProjectServiceSql },
        SqlConnection,
      ],
    }).compile();

    requirementService = app.get('IRequirementService');
    projectServiceMocked = app.get('IProjectService');
    sqlConnectionMocked = app.get(SqlConnection);

    jest
      .spyOn(projectServiceMocked, 'getAll')
      .mockImplementation(async (): Promise<TProject[]> => {
        return projectsAll;
      });

    jest
      .spyOn(projectServiceMocked, 'get')
      .mockImplementation(async (id: string): Promise<TProject | undefined> => {
        for (let index = 0; index < projectsAll.length; index++) {
          const element = projectsAll[index];
          if (element.id == id) {
            return element;
          }
        }

        return undefined;
      });

    jest
      .spyOn(sqlConnectionMocked, 'executeSql')
      .mockImplementation(async (query: string): Promise<unknown> => {
        if (query.includes('INSERT')) {
          reqDbResultAll.push([
            {
              value: 'idNewReq',
            },
            {
              value: '1',
            },
            {
              value: null,
            },
            {
              value: 'reqNewCode',
            },
            {
              value: 'reqNewName',
            },
            {
              value: 'reqNewDesc',
            },
          ]);
          return [[{ value: 'idNewReq' }]];
        }

        if (query == 'SELECT * FROM "requirement"') {
          return reqDbResultAll;
        }

        if (query.includes(`SELECT * FROM \"requirement\" WHERE id = `)) {
          let id = query.split(`SELECT * FROM \"requirement\" WHERE id = `)[1];
          id = id.replaceAll("'", '');

          const rows = [];

          for (let index = 0; index < reqDbResultAll.length; index++) {
            const row = reqDbResultAll[index];

            if (row[0].value == id) {
              rows.push(row);
            }
          }

          return rows;
        }

        if (
          query.includes(`SELECT * FROM \"requirement\" WHERE idProject = `)
        ) {
          let idProject = query.split(
            `SELECT * FROM \"requirement\" WHERE idProject = `,
          )[1];
          idProject = idProject.replaceAll("'", '');

          const rows = [];

          for (let index = 0; index < reqDbResultAll.length; index++) {
            const row = reqDbResultAll[index];

            if (row[1].value == idProject) {
              rows.push(row);
            }
          }

          return rows;
        }

        if (query.includes('UPDATE')) {
          const whereString = query.split("WHERE id = '")[1];
          const id = whereString.split("';")[0];

          for (let index = 0; index < reqDbResultAll.length; index++) {
            const row = reqDbResultAll[index];

            if (row[0].value == id) {
              return row[0];
            }
          }

          return undefined;
        }
      });
  });

  describe('F_2.2: Requirement Service SQL', () => {
    it('should add valid requirement', async () => {
      const reqCreate: TRequirementCreate = {
        code: 'test',
        description: 'test',
        project: projectsAll[0],
        requirementParent: {
          id: '1',
          code: '',
          description: '',
          project: projectsAll[0],
          requirementParent: undefined,
          title: '',
        },
        title: 'test',
      };

      expect(await requirementService.create(reqCreate)).toBeTruthy();
    });

    it('should not add requirement with non existent requirement parent', async () => {
      const reqCreate: TRequirementCreate = {
        code: 'test',
        description: 'test',
        project: projectsAll[0],
        requirementParent: {
          id: 'nonExistentRequirement',
          code: '',
          description: '',
          project: projectsAll[0],
          requirementParent: undefined,
          title: '',
        },
        title: 'test',
      };

      expect(await requirementService.create(reqCreate)).toBeUndefined();
    });

    it('should not add requirement with non existent project', async () => {
      const reqCreate: TRequirementCreate = {
        code: 'test',
        description: 'test',
        project: {
          id: 'nonExistentProject',
          employer: '',
          name: '',
        },
        requirementParent: {
          id: '1',
          code: '',
          description: '',
          project: projectsAll[0],
          requirementParent: undefined,
          title: '',
        },
        title: 'test',
      };

      expect(await requirementService.create(reqCreate)).toBeUndefined();
    });

    it('should not add requirement with requirement parent from a different project', async () => {
      const reqCreate: TRequirementCreate = {
        code: 'test',
        description: 'test',
        project: projectsAll[0],
        requirementParent: {
          id: '2',
          code: '',
          description: '',
          project: projectsAll[1],
          requirementParent: undefined,
          title: '',
        },
        title: 'test',
      };

      expect(await requirementService.create(reqCreate)).toBeUndefined();
    });

    it('should update existing requirement with valid data', async () => {
      const reqUpdate1: TRequirementUpdate = {
        id: '0',
        code: '',
        description: '',
        requirementParent: {
          id: '1',
          code: '',
          description: '',
          project: projectsAll[0],
          requirementParent: undefined,
          title: '',
        },
        title: '',
      };

      const reqUpdate2: TRequirementUpdate = {
        id: '0',
        code: '',
        description: '',
        requirementParent: undefined,
        title: '',
      };

      expect(await requirementService.update(reqUpdate1)).toBeTruthy();
      expect(await requirementService.update(reqUpdate2)).toBeTruthy();
    });

    it('should not update existing requirement with non existent requirement parent', async () => {
      const result: TRequirementUpdate = {
        id: '0',
        code: '',
        description: '',
        requirementParent: {
          id: 'nonExistentReq',
          code: '',
          description: '',
          project: projectsAll[0],
          requirementParent: undefined,
          title: '',
        },
        title: '',
      };

      expect(await requirementService.update(result)).toBeFalsy();
    });

    it('should not update existing requirement with itself as parent', async () => {
      const result: TRequirementUpdate = {
        id: '0',
        code: '',
        description: '',
        requirementParent: {
          id: '0',
          code: '',
          description: '',
          project: projectsAll[0],
          requirementParent: undefined,
          title: '',
        },
        title: '',
      };

      expect(await requirementService.update(result)).toBeFalsy();
    });

    it('should not update non-existing requirement', async () => {
      const reqUpdate: TRequirementUpdate = {
        id: 'nonExistentReq',
        code: '',
        description: '',
        requirementParent: undefined,
        title: '',
      };

      expect(await requirementService.update(reqUpdate)).toBeFalsy();
    });

    it('should get all requirements', async () => {
      expect(await requirementService.getAll()).toHaveLength(3);
    });

    it('should get existing requirement', async () => {
      expect(await requirementService.get('0')).toBeTruthy();
      expect(await requirementService.get('nonExistentReqId')).toBeFalsy();
    });

    it('should get all requirements from the same project', async () => {
      let countReqsInProj0 = 0;
      let countReqsInProj1 = 0;
      let countReqsInProj2 = 0;
      let countReqsInProj3 = 0;

      for (let index = 0; index < reqDbResultAll.length; index++) {
        const row = reqDbResultAll[index];
        if (row[1].value == '0') {
          countReqsInProj0++;
        }

        if (row[1].value == '1') {
          countReqsInProj1++;
        }

        if (row[1].value == '2') {
          countReqsInProj2++;
        }

        if (row[1].value == '3') {
          countReqsInProj3++;
        }
      }

      expect(await requirementService.getAllFromProject('0')).toHaveLength(
        countReqsInProj0,
      );
      expect(await requirementService.getAllFromProject('1')).toHaveLength(
        countReqsInProj1,
      );
      expect(await requirementService.getAllFromProject('2')).toHaveLength(
        countReqsInProj2,
      );
      expect(await requirementService.getAllFromProject('3')).toHaveLength(
        countReqsInProj3,
      );
    });
  });
});
