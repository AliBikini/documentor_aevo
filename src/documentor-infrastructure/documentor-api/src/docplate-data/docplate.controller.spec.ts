import { Test, TestingModule } from '@nestjs/testing';
import { DocplateController } from './docplate.controller';
import { DocplateServiceMongo } from './docplate.service.mongo';
import { NotFoundException, Provider } from '@nestjs/common';
import { TemplateServiceMongo } from '../template-data/template.service.mongo';
import { Schemas } from '../mongooseConnection/schemas';
import { MongooseConnection } from '../mongooseConnection/mongooseConnection';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GeneratorService } from '../doc-generator/generator.service';
import { RequirementServiceSql } from '../requirement-data/requirement.service.sql';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { JwtModule } from '@nestjs/jwt';
import { ProjectServiceSql } from '../project-data/project.service.sql';
import { GeneratorModuleFactory } from '../doc-generator/generator-module-factory';
import { GeneratorJobService } from '../doc-generator/generator.job.service';
import { TextPreparerService } from '../doc-generator/text-preparer/text.preparer.service';
import { TextCommandoService } from '../text-commando/text.commando.service';
import {
  TDocplate,
  TRequirement,
} from '../../../../documentor-core/documentor-core';

describe('Docplate Controller', () => {
  let isInitialized: boolean = false;
  let docplateService: DocplateServiceMongo;
  let generatorService: GeneratorService;
  let templateService: TemplateServiceMongo;
  let requirementService: RequirementServiceSql;
  let projectService: ProjectServiceSql;
  let mongoConnection: MongooseConnection;
  let schemas: Schemas;
  let sqlConnection: SqlConnection;
  let generatorModuleFactoryService: GeneratorModuleFactory;
  let generatorJobService: GeneratorJobService;
  let textPreparerService: TextPreparerService;
  let textCommandoService: TextCommandoService;
  let controller: DocplateController;

  beforeEach(async () => {
    let providers: Provider[] = [
      { provide: 'IDocplateService', useClass: DocplateServiceMongo },
      { provide: 'ITemplateService', useClass: TemplateServiceMongo },
      { provide: 'IRequirementService', useClass: RequirementServiceSql },
      { provide: 'IProjectService', useClass: ProjectServiceSql },
      GeneratorModuleFactory,
      TextPreparerService,
      TextCommandoService,
      GeneratorService,
      GeneratorJobService,
      Schemas,
      MongooseConnection,
      SqlConnection,
      ConfigService,
    ];

    if (isInitialized) {
      providers = [
        { provide: 'IDocplateService', useValue: docplateService },
        { provide: 'ITemplateService', useValue: templateService },
        { provide: 'IRequirementService', useValue: requirementService },
        { provide: 'IProjectService', useValue: projectService },
        {
          provide: GeneratorModuleFactory,
          useValue: generatorModuleFactoryService,
        },
        { provide: GeneratorService, useValue: generatorService },
        { provide: GeneratorJobService, useValue: generatorJobService },
        { provide: TextPreparerService, useValue: textPreparerService },
        { provide: TextCommandoService, useValue: textCommandoService },
        { provide: Schemas, useValue: schemas },
        { provide: MongooseConnection, useValue: mongoConnection },
        { provide: SqlConnection, useValue: sqlConnection },
        ConfigService,
      ];
    }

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

      controllers: [DocplateController],

      providers: providers,
    }).compile();

    docplateService = app.get('IDocplateService');
    templateService = app.get('ITemplateService');
    requirementService = app.get('IRequirementService');
    projectService = app.get('IProjectService');
    generatorModuleFactoryService = app.get(GeneratorModuleFactory);
    generatorService = app.get(GeneratorService);
    mongoConnection = app.get(MongooseConnection);
    schemas = app.get(Schemas);
    sqlConnection = app.get(SqlConnection);
    controller = app.get(DocplateController);

    isInitialized = true;
  });

  describe('*.*: getAllContainingReq', () => {
    it('should get all docplates containing requirement', async () => {
      const docplateWithOneReqField: TDocplate = {
        id: '0',
        docplateData: {
          docplateModules: [
            {
              uid: 0,
              uidModule: 'alinea',
              uidParent: undefined,
              position: 0,
              moduleTemplateData: undefined,
              moduleData: {
                values: [
                  {
                    key: 'text',
                    value:
                      '<p>This is test text. Here is a requirement field: {{inj.req.0.code}}</p>',
                  },
                ],
              },
            },
          ],
          metaData: {
            title: 'test',
          },
        },
        idProject: '0',
        idTemplate: undefined,
        name: 'test',
        revisions: [],
      };
      const docplateWithNoReqField: TDocplate = {
        id: '0',
        docplateData: {
          docplateModules: [
            {
              uid: 0,
              uidModule: 'alinea',
              uidParent: undefined,
              position: 0,
              moduleTemplateData: undefined,
              moduleData: {
                values: [
                  {
                    key: 'text',
                    value: '<p>This is test text.</p>',
                  },
                ],
              },
            },
          ],
          metaData: {
            title: 'test',
          },
        },
        idProject: '0',
        idTemplate: undefined,
        name: 'test',
        revisions: [],
      };

      const docplatesAll: TDocplate[] = [
        docplateWithOneReqField,
        docplateWithNoReqField,
      ];

      jest.spyOn(requirementService, 'get').mockImplementation(async () => {
        return {
          id: '0',
          code: 'testCode',
          description: 'testDescription',
          project: { id: '0', employer: 'test', name: 'test' },
          requirementParent: undefined,
          title: 'test',
        };
      });
      jest.spyOn(requirementService, 'getAll').mockImplementation(async () => {
        return [
          {
            id: '0',
            code: 'testCode',
            description: 'testDescription',
            project: { id: '0', employer: 'test', name: 'test' },
            requirementParent: undefined,
            title: 'test',
          },
        ];
      });
      jest
        .spyOn(requirementService, 'getAllFromProject')
        .mockImplementation(async () => {
          return [
            {
              id: '0',
              code: 'testCode',
              description: 'testDescription',
              project: { id: '0', employer: 'test', name: 'test' },
              requirementParent: undefined,
              title: 'test',
            },
          ];
        });
      jest.spyOn(docplateService, 'getAll').mockImplementation(async () => {
        return docplatesAll;
      });

      expect(await controller.getAllContainingReq({}, '0')).toEqual([
        docplatesAll[0],
      ]);
    });

    it('should throw error if requirement does not exist', async () => {
      jest.spyOn(requirementService, 'get').mockImplementation(async () => {
        return undefined;
      });

      expect(
        async () => await controller.getAllContainingReq({}, 'nonExistent'),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('*.*: getAllReqsInDocplateRequest', () => {
    it('should get all requirements inside of docplate', async () => {
      const docplateWithTwoReqFields: TDocplate = {
        id: '0',
        docplateData: {
          docplateModules: [
            {
              uid: 0,
              uidModule: 'alinea',
              uidParent: undefined,
              position: 0,
              moduleTemplateData: undefined,
              moduleData: {
                values: [
                  {
                    key: 'text',
                    value:
                      '<p>This is test text. Here is a requirement field: {{inj.req.0.code}}</p>',
                  },
                ],
              },
            },
            {
              uid: 1,
              uidModule: 'alinea',
              uidParent: undefined,
              position: 1,
              moduleTemplateData: undefined,
              moduleData: {
                values: [
                  {
                    key: 'text',
                    value:
                      '<p>This is test text. Here is a requirement field: {{inj.req.1.title}}</p>',
                  },
                ],
              },
            },
          ],
          metaData: {
            title: 'test',
          },
        },
        idProject: '0',
        idTemplate: undefined,
        name: 'test',
        revisions: [],
      };

      const reqsAll: TRequirement[] = [
        {
          id: '0',
          code: 'test',
          description: 'test',
          project: {
            id: '0',
            employer: 'test',
            name: 'test',
          },
          requirementParent: undefined,
          title: 'test',
        },
        {
          id: '1',
          code: 'test',
          description: 'test',
          project: {
            id: '0',
            employer: 'test',
            name: 'test',
          },
          requirementParent: undefined,
          title: 'test',
        },
        {
          id: '2',
          code: 'test',
          description: 'test',
          project: {
            id: '0',
            employer: 'test',
            name: 'test',
          },
          requirementParent: undefined,
          title: 'test',
        },
      ];

      jest.spyOn(requirementService, 'getAll').mockImplementation(async () => {
        return reqsAll;
      });

      jest
        .spyOn(requirementService, 'getAllFromProject')
        .mockImplementation(async () => {
          return reqsAll;
        });

      jest.spyOn(docplateService, 'get').mockImplementation(async () => {
        return docplateWithTwoReqFields;
      });

      expect(
        await controller.getAllReqsInDocplateRequest(
          {},
          docplateWithTwoReqFields.id,
        ),
      ).toHaveLength(2);
    });

    it('should throw error if docplate does not exist', async () => {
      jest.spyOn(docplateService, 'get').mockImplementation(async () => {
        return undefined;
      });

      expect(
        async () =>
          await controller.getAllReqsInDocplateRequest({}, 'nonExistent'),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
