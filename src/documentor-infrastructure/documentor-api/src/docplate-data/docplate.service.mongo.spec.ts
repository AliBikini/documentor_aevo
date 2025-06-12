import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { MongooseConnection } from '../mongooseConnection/mongooseConnection';
import { Schemas } from '../mongooseConnection/schemas';
import mongoose, { connection, mongo } from 'mongoose';
import {
  TDocplate,
  TDocplateCreate,
  TDocplateCreateBasedOnTemplate,
  TDocplateRevision,
  TDocplateRevisionCreate,
  TDocplateRevisionDelete,
  TDocplateRevisionUpdate,
  TDocplateUpdate,
  TTemplate,
  TTemplateCreate,
  TTemplateUpdate,
} from '../../../../documentor-core/documentor-core';
import { NotFoundException, Provider } from '@nestjs/common';
import { DocplateServiceMongo } from './docplate.service.mongo';
import { TemplateServiceMongo } from '../template-data/template.service.mongo';
import { RevisionType } from '../../../../documentor-core/domain/entities/enums';
import { ObjectId } from 'mongodb';
//import mockingoose from 'mockingoose';
const mockingoose = require('mockingoose');

describe('Docplate Service Mongo', () => {
  let docplateService: DocplateServiceMongo;
  let templateService: TemplateServiceMongo;
  let schemas: Schemas | undefined = undefined;
  let mongoConnection: MongooseConnection;
  let templatesAll: TTemplate[];
  let docplatesDb: any[];

  let isInitialized: boolean = false;
  //let templatesDb: any[];

  beforeEach(async () => {
    let providers: Provider[] = [
      { provide: 'IDocplateService', useClass: DocplateServiceMongo },
      { provide: 'ITemplateService', useClass: TemplateServiceMongo },
      Schemas,
      MongooseConnection,
      ConfigService,
    ];

    if (isInitialized) {
      providers = [
        { provide: 'IDocplateService', useValue: docplateService },
        { provide: 'ITemplateService', useValue: templateService },
        { provide: Schemas, useValue: schemas },
        { provide: MongooseConnection, useValue: mongoConnection },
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

      providers: providers,
    }).compile();

    docplateService = app.get('IDocplateService');
    templateService = app.get('ITemplateService');
    mongoConnection = app.get(MongooseConnection);
    schemas = app.get(Schemas);
    isInitialized = true;

    mockingoose.resetAll();

    templatesAll = [
      {
        id: new ObjectId().toString(),
        docplateModules: [],
        name: 'template0',
      },
      {
        id: new ObjectId().toString(),
        docplateModules: [],
        name: 'template1',
      },
      {
        id: new ObjectId().toString(),
        docplateModules: [],
        name: 'template2',
      },
    ];

    // templatesDb = [
    //   {
    //     _id: new ObjectId().toString(),
    //     docplateModules: [],
    //     name: 'template0',
    //   },
    //   {
    //     _id: new ObjectId().toString(),
    //     docplateModules: [],
    //     name: 'template1',
    //   },
    //   {
    //     _id: new ObjectId().toString(),
    //     docplateModules: [],
    //     name: 'template2',
    //   },
    // ];

    jest.spyOn(templateService, 'getAll').mockImplementation(async () => {
      return templatesAll;
    });

    jest
      .spyOn(templateService, 'get')
      .mockImplementation(async (idTemplate: string) => {
        for (let index = 0; index < templatesAll.length; index++) {
          const element = templatesAll[index];

          console.log(
            `templateGet${index}. Element id: ${element.id}, Templ id: ${idTemplate}`,
          );

          if (element.id == idTemplate) {
            console.log('found, returning ' + element.id);
            return element;
          }
        }
        return undefined;
      });

    jest
      .spyOn(templateService, 'create')
      .mockImplementation(async (templateCreate: TTemplateCreate) => {
        templatesAll.push({
          id: 'newTemplate',
          name: templateCreate.name,
          docplateModules: templateCreate.docplateModules,
        });

        return templatesAll[templatesAll.length - 1];
      });

    jest
      .spyOn(templateService, 'update')
      .mockImplementation(
        async (idTemplate: string, templateUpdate: TTemplateUpdate) => {
          for (let index = 0; index < templatesAll.length; index++) {
            const element = templatesAll[index];

            if (element.id == idTemplate) {
              element.name = templateUpdate.name;
              element.docplateModules = templateUpdate.docplateModules;
              return element;
            }
          }

          return undefined;
        },
      );

    // jest
    //   .spyOn(templateService, 'delete')
    //   .mockImplementation(async (idTemplate) => {
    //     for (let index = 0; index < templatesAll.length; index++) {
    //       const element = templatesAll[index];

    //       if (element.id == idTemplate) {
    //         templatesAll.splice(index, 1);
    //         return true;
    //       }
    //     }

    //     return false;
    //   });

    docplatesDb = [
      {
        _id: new ObjectId().toString(),
        idProject: '0',
        idTemplate: undefined,
        name: 'docplate0',
        docplateData: {
          metaData: {
            title: 'docplate0Title',
          },
          docplateModules: [],
        },
        revisions: [],
      },
      {
        _id: new ObjectId().toString(),
        idProject: '0',
        idTemplate: templatesAll[0].id,
        name: 'docplate1',
        docplateData: {
          metaData: {
            title: 'docplate1Title',
          },
          docplateModules: [],
        },
        revisions: [],
      },
      {
        _id: new ObjectId().toString(),
        idProject: '0',
        idTemplate: templatesAll[0].id,
        name: 'docplate2',
        docplateData: {
          metaData: {
            title: 'docplate2Title',
          },
          docplateModules: [],
        },
        revisions: [
          {
            code: '1.0',
            description: 'description0',
            revisionType: 0,
            docplateData: {
              docplateModules: [],
              metaData: {
                title: 'test',
              },
            },
            date: new Date(),
            index: 0,
            isSystemRevision: false,
            isIncluded: true,
            _id: new ObjectId().toString(),
          },
        ],
      },
    ];
  });

  describe('F_5.1: revisionCreate', () => {
    it('should create revision', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb,
        'find',
      );

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'findOne',
      );

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'save',
      );

      const revCreate: TDocplateRevisionCreate = {
        code: 'test',
        description: 'test',
        idDocplate: docplatesDb[0].id,
        isIncluded: true,
        revisionType: RevisionType.concept,
      };

      expect(await docplateService.revisionCreate(revCreate)).toBeTruthy();
    });
    it('should not create revision on non-existent docplate', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        undefined,
        'find',
      );

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        undefined,
        'findOne',
      );

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        undefined,
        'save',
      );

      const revCreate: TDocplateRevisionCreate = {
        code: 'test',
        description: 'test',
        idDocplate: docplatesDb[0].id,
        isIncluded: true,
        revisionType: RevisionType.concept,
      };

      expect(
        async () => await docplateService.revisionCreate(revCreate),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('F_5.3: revisionUpdate', () => {
    it('should update revision', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[2],
        'findOne',
      );

      const revUpdate: TDocplateRevisionUpdate = {
        code: 'test',
        description: 'test',
        idDocplate: docplatesDb[2]._id,
        idRevision: docplatesDb[2].revisions[0]._id,
        isIncluded: true,
        revisionType: RevisionType.concept,
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn({}, 'save');

      expect(await docplateService.revisionUpdate(revUpdate)).toBeTruthy();
    });
    it('should not update revision on non-existent docplate', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        undefined,
        'findOne',
      );

      const revUpdate: TDocplateRevisionUpdate = {
        code: 'test',
        description: 'test',
        idDocplate: docplatesDb[2]._id,
        idRevision: docplatesDb[2].revisions[0]._id,
        isIncluded: true,
        revisionType: RevisionType.concept,
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn({}, 'save');

      expect(
        async () => await docplateService.revisionUpdate(revUpdate),
      ).rejects.toThrow(NotFoundException);
    });
    it('should not update non-existent revision', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'findOne',
      );

      const revUpdate: TDocplateRevisionUpdate = {
        code: 'test',
        description: 'test',
        idDocplate: docplatesDb[0]._id,
        idRevision: new ObjectId().toString(),
        isIncluded: true,
        revisionType: RevisionType.concept,
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn({}, 'save');

      expect(
        async () => await docplateService.revisionUpdate(revUpdate),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('F_5.3: revisionDelete', () => {
    it('should delete revision', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[2],
        'findOne',
      );

      const revDelete: TDocplateRevisionDelete = {
        idDocplate: docplatesDb[2]._id,
        idRevision: docplatesDb[2].revisions[0]._id,
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn({}, 'save');

      expect(await docplateService.revisionDelete(revDelete)).toBeTruthy();
    });
    it('should not delete revision on non-existent docplate', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        undefined,
        'findOne',
      );

      const revDelete: TDocplateRevisionDelete = {
        idDocplate: new ObjectId().toString(),
        idRevision: new ObjectId().toString(),
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn({}, 'save');

      expect(
        async () => await docplateService.revisionDelete(revDelete),
      ).rejects.toThrow(NotFoundException);
    });
    it('should not delete non-existent revision', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[2],
        'findOne',
      );

      const revDelete: TDocplateRevisionDelete = {
        idDocplate: docplatesDb[2]._id,
        idRevision: new ObjectId().toString(),
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn({}, 'save');

      expect(
        async () => await docplateService.revisionDelete(revDelete),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('F_3.1: createBasedOnTemplate', () => {
    it('should create docplate based on template and should contain all docmodules from template', async () => {
      const docplateCreate: TDocplateCreateBasedOnTemplate = {
        idProject: '0',
        idTemplate: templatesAll[0].id,
        metaData: {
          title: 'test',
        },
        name: 'test',
      };

      const docplateToReturn = docplatesDb[2];

      console.log('intest: ' + docplateCreate.idTemplate);
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplateToReturn,
        'save',
      );
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplateToReturn,
        'findOne',
      );

      const result =
        await docplateService.createBasedOnTemplate(docplateCreate);

      expect(result).toBeTruthy();

      expect(result.docplateData.docplateModules).toHaveLength(
        templatesAll[0].docplateModules.length,
      );
    });
    it('should not create docplate based on non-existent template', async () => {
      const create: TDocplateCreateBasedOnTemplate = {
        idProject: '0',
        idTemplate: 'nonExistent',
        metaData: {
          title: 'test',
        },
        name: 'test',
      };

      expect(
        async () => await docplateService.createBasedOnTemplate(create),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('F_3.2: getAll', () => {
    it('should get all docplates', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb,
        'find',
      );
      expect(await docplateService.getAll()).toBeTruthy();
    });
  });

  describe('F_3.2: get', () => {
    it('should get existing docplate', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'findOne',
      );
      expect(await docplateService.get(docplatesDb[0].id)).toBeTruthy();
    });
  });

  describe('F_3.*: create', () => {
    it('should create docplate', async () => {
      const docplateCreate: TDocplateCreate = {
        name: 'test',
        docplateData: {
          docplateModules: [],
          metaData: {
            title: 'test',
          },
        },
        idProject: '0',
        idTemplate: undefined,
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'save',
      );

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'findOne',
      );

      expect(await docplateService.create(docplateCreate)).toBeTruthy();
    });
  });

  describe('F_3.3: update', () => {
    it('should update existing docplate', async () => {
      const docplateUpdate: TDocplateUpdate = {
        idDocplate: docplatesDb[0]._id,
        docplateModules: [],
        name: 'test',
      };

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'updateOne',
      );

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'findOne',
      );

      expect(
        await docplateService.update(docplatesDb[0]._id, docplateUpdate),
      ).toBeTruthy();
    });
    it('should not update non-existing docplate', async () => {
      const docplateUpdate: TDocplateUpdate = {
        idDocplate: 'nonExistent',
        docplateModules: [],
        name: 'test',
      };

      expect(
        async () => await docplateService.update('nonExistent', docplateUpdate),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('F_3.*: delete', () => {
    it('should delete existing docplate', async () => {
      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        docplatesDb[0],
        'findOne',
      );

      mockingoose(mongoConnection.schemas.modelDocplate).toReturn(
        {
          deletedCount: 1,
        },
        'deleteOne',
      );

      expect(await docplateService.delete(docplatesDb[0]._id)).toBeTruthy();
    });
    it('should not delete non-existing docplate', async () => {
      expect(
        async () => await docplateService.delete('nonExistent'),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
