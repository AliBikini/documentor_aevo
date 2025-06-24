import { Test, TestingModule } from '@nestjs/testing';
import { GeneratorController } from './generator.controller';
import { GeneratorService } from './generator.service';
import { GeneratorModuleFactory } from './generator-module-factory';
import { GeneratorJobService } from './generator.job.service';
import { TextPreparerService } from './text-preparer/text.preparer.service';
import { TextCommandoService } from '../text-commando/text.commando.service';
import { RequirementServiceSql } from '../requirement-data/requirement.service.sql';
import { ProjectServiceSql } from '../project-data/project.service.sql';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import {
  TDocplateGenerate,
  TDocplateModule,
  TDocplateRevision,
} from '../../../../documentor-core/documentor-core';
import { RevisionType } from '../../../../documentor-core/domain/entities/enums';

describe('GeneratorService', () => {
  let generatorService: GeneratorService;
  let requirementService: RequirementServiceSql;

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

      providers: [
        GeneratorService,
        GeneratorModuleFactory,
        GeneratorJobService,
        TextPreparerService,
        TextCommandoService,
        {
          provide: 'IRequirementService',
          useClass: RequirementServiceSql,
        },
        {
          provide: 'IProjectService',
          useClass: ProjectServiceSql,
        },
        SqlConnection,
        ConfigService,
      ],
    }).compile();

    generatorService = app.get(GeneratorService);
    requirementService = app.get('IRequirementService');
  });

  describe('root', () => {
    it('should generate docplate with every possible module and return buffer', async () => {
      jest
        .spyOn(requirementService, 'getAllFromProject')
        .mockImplementation(async () => {
          return [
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
          ];
        });

      jest.spyOn(requirementService, 'getAll').mockImplementation(async () => {
        return [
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
        ];
      });

      const docplateModules: TDocplateModule[] = [
        {
          uid: 0,
          uidModule: 'alinea',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [
              {
                key: 'text',
                value:
                  '<p>This is alinea text. <strong>This is a bold line</strong>. <em>Here is an italic line</em>. <strong><em>Here is bold and italic</em></strong>.<br>There was a break here. Here is a requirement injection: {{inj.req.0.code}}</p>',
              },
            ],
          },
        },
        {
          uid: 1,
          uidModule: 'cover',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [],
          },
        },
        {
          uid: 2,
          uidModule: 'designChoices',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [
              {
                key: 'designChoices',
                value: [
                  {
                    number: '0',
                    designChoice: 'test',
                    motivation: 'test',
                    reqReference: 'test',
                  },
                ],
              },
              {
                key: 'headingNumber',
                value: 1,
              },
            ],
          },
        },
        {
          uid: 3,
          uidModule: 'image',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [
              {
                key: 'subText',
                value: 'This is subtext',
              },
              {
                key: 'url',
                value:
                  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNdkNnSDVHSI8bYmY4EAtVBOeKyQBih6vuUg&s',
              },
              {
                key: 'width',
                value: '100',
              },
              {
                key: 'height',
                value: '100',
              },
            ],
          },
        },
        {
          uid: 4,
          uidModule: 'pageBreak',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [],
          },
        },
        {
          uid: 5,
          uidModule: 'paragraph',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [
              {
                key: 'text',
                value: 'Paragraph Text',
              },
              {
                key: 'heading',
                value: 1,
              },
              {
                key: 'isPageBreak',
                value: true,
              },
              {
                key: 'isNumbered',
                value: true,
              },
            ],
          },
        },
        {
          uid: 6,
          uidModule: 'reqIndex',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [
              {
                key: 'headerNumber',
                value: 1,
              },
            ],
          },
        },
        {
          uid: 7,
          uidModule: 'revisionTable',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [
              {
                key: 'headerNumber',
                value: 1,
              },
            ],
          },
        },
        {
          uid: 8,
          uidModule: 'table',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [
              {
                key: 'subText',
                value: 'Table subtext',
              },
              {
                key: 'cells',
                value: [
                  {
                    x: 0,
                    y: 0,
                    value: '0.0',
                  },
                  {
                    x: 1,
                    y: 0,
                    value: '1.0',
                  },
                  {
                    x: 2,
                    y: 0,
                    value: '2.0',
                  },
                  {
                    x: 0,
                    y: 1,
                    value: '0.1',
                  },
                  {
                    x: 1,
                    y: 1,
                    value: '1.1',
                  },
                  {
                    x: 2,
                    y: 1,
                    value: '2.1',
                  },
                ],
              },
            ],
          },
        },
        {
          uid: 9,
          uidModule: 'toc',
          moduleTemplateData: undefined,
          position: 0,
          uidParent: undefined,
          moduleData: {
            values: [],
          },
        },
      ];

      const revisions: TDocplateRevision[] = [
        {
          id: '0',
          code: 'test',
          date: new Date(),
          description: 'test',
          index: 0,
          isIncluded: true,
          isSystemRevision: false,
          revisionType: RevisionType.concept,
          docplateData: {
            metaData: {
              title: 'test',
            },
            docplateModules: [],
          },
        },
        {
          id: '1',
          code: 'test',
          date: new Date(),
          description: 'test',
          index: 1,
          isIncluded: true,
          isSystemRevision: false,
          revisionType: RevisionType.definitive,
          docplateData: {
            metaData: {
              title: 'test',
            },
            docplateModules: [],
          },
        },
        {
          id: '2',
          code: 'test',
          date: new Date(),
          description: 'test',
          index: 2,
          isIncluded: true,
          isSystemRevision: false,
          revisionType: RevisionType.concept,
          docplateData: {
            metaData: {
              title: 'test',
            },
            docplateModules: docplateModules,
          },
        },
      ];

      const docplateGenerate: TDocplateGenerate = {
        revision: revisions[2],
        docplate: {
          id: '0',
          idProject: '0',
          idTemplate: undefined,
          name: 'doc',
          revisions: [],
          docplateData: {
            metaData: {
              title: 'test',
            },
            docplateModules: docplateModules,
          },
        },
      };

      expect(await generatorService.createDoc(docplateGenerate)).toBeTruthy();
    }, 10000);
  });
});
