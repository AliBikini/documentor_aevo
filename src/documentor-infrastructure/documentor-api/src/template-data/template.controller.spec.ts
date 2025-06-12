import { Test, TestingModule } from '@nestjs/testing';
import { TemplateController } from './template.controller';
import { TemplateServiceMongo } from './template.service.mongo';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import {
  TTemplate,
  TTemplateCreate,
  TTemplateUpdate,
  UserRole,
} from '../../../../documentor-core/documentor-core';
import { MongooseConnection } from '../mongooseConnection/mongooseConnection';
import { Schemas } from '../mongooseConnection/schemas';
import { Provider, UnauthorizedException } from '@nestjs/common';

describe('Template Controller', () => {
  let templateController: TemplateController;
  let templateService: TemplateServiceMongo;
  let templatesAll: TTemplate[];
  let schemas: Schemas | undefined = undefined;

  beforeEach(async () => {
    let providers: Provider[] = [
      { provide: 'ITemplateService', useClass: TemplateServiceMongo },
      MongooseConnection,
      Schemas,
      ConfigService,
    ];

    if (schemas != undefined) {
      providers = [
        { provide: 'ITemplateService', useClass: TemplateServiceMongo },
        MongooseConnection,
        { provide: Schemas, useValue: schemas },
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

      controllers: [TemplateController],

      providers: providers,
    }).compile();

    templateController = app.get(TemplateController);
    templateService = app.get('ITemplateService');
    schemas = app.get(Schemas);

    templatesAll = [
      {
        id: '0',
        docplateModules: [],
        name: 'template0',
      },
      {
        id: '1',
        docplateModules: [],
        name: 'template1',
      },
      {
        id: '2',
        docplateModules: [],
        name: 'template2',
      },
    ];

    jest
      .spyOn(templateService, 'get')
      .mockImplementation(async (id: string): Promise<TTemplate> => {
        for (let index = 0; index < templatesAll.length; index++) {
          const element = templatesAll[index];

          if (element.id == id) {
            return element;
          }
        }

        return undefined;
      });

    jest.spyOn(templateService, 'getAll').mockImplementation(async () => {
      return templatesAll;
    });

    jest
      .spyOn(templateService, 'create')
      .mockImplementation(
        async (template: TTemplateCreate): Promise<TTemplate> => {
          templatesAll.push({
            id: 'newTemplate',
            docplateModules: template.docplateModules,
            name: template.name,
          });

          return templatesAll[templatesAll.length - 1];
        },
      );

    jest
      .spyOn(templateService, 'update')
      .mockImplementation(
        async (
          id: string,
          templateUpdate: TTemplateUpdate,
        ): Promise<TTemplate> => {
          for (let index = 0; index < templatesAll.length; index++) {
            const element = templatesAll[index];

            if (element.id == id) {
              element.name = templateUpdate.name;
              element.docplateModules = templateUpdate.docplateModules;
              return element;
            }
          }

          return undefined;
        },
      );
  });

  describe('F_3.1: createTemplate', () => {
    it('should create template as valid user role', async () => {
      const templateCreate: TTemplateCreate = {
        name: 'newName',
        docplateModules: [],
      };

      expect(
        await templateController.createTemplate(
          { role: UserRole.admin },
          templateCreate,
        ),
      ).toBeTruthy();
    });

    it('should not create template as invalid user role', async () => {
      const templateCreate: TTemplateCreate = {
        name: 'newName',
        docplateModules: [],
      };

      expect(
        async () =>
          await templateController.createTemplate(
            { role: UserRole.member },
            templateCreate,
          ),
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('F_2.*: updateTemplate', () => {
    it('should update template as valid user role', async () => {
      const templateUpdate: TTemplateUpdate = {
        name: 'newName',
        docplateModules: [],
      };

      expect(
        await templateController.updateTemplate(
          { role: UserRole.admin },
          '0',
          templateUpdate,
        ),
      ).toBeTruthy();
    });

    it('should not update template as invalid user role', async () => {
      const templateUpdate: TTemplateUpdate = {
        name: 'newName',
        docplateModules: [],
      };

      expect(
        async () =>
          await templateController.updateTemplate(
            { role: UserRole.member },
            '0',
            templateUpdate,
          ),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
