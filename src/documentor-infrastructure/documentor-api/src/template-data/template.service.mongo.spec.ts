import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { MongooseConnection } from '../mongooseConnection/mongooseConnection';
import { TemplateServiceMongo } from './template.service.mongo';
import { Schemas } from '../mongooseConnection/schemas';
import mongoose, { connection, mongo } from 'mongoose';
import {
  TTemplate,
  TTemplateCreate,
  TTemplateUpdate,
} from '../../../../documentor-core/documentor-core';
import { NotFoundException } from '@nestjs/common';
//import mockingoose from 'mockingoose';
const mockingoose = require('mockingoose');

describe('Template Service Mongo', () => {
  let templateService: TemplateServiceMongo;
  let schemas: Schemas | undefined = undefined;
  let mongoConnection: MongooseConnection;

  beforeEach(async () => {
    if (schemas != undefined) {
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
          { provide: 'ITemplateService', useClass: TemplateServiceMongo },
          { provide: Schemas, useValue: schemas },
          MongooseConnection,
          ConfigService,
        ],
      }).compile();

      templateService = app.get('ITemplateService');
      mongoConnection = app.get(MongooseConnection);
      schemas = app.get(Schemas);
    } else {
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
          { provide: 'ITemplateService', useClass: TemplateServiceMongo },
          MongooseConnection,
          ConfigService,
          Schemas,
        ],
      }).compile();

      templateService = app.get('ITemplateService');
      mongoConnection = app.get(MongooseConnection);
      schemas = app.get(Schemas);
    }
  });

  describe('F_2.*: getAll', () => {
    it('should get all templates', async () => {
      mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
        [
          {
            _id: '0',
            name: 'template0',
            docplateModules: [],
          },
          {
            _id: '1',
            name: 'template1',
            docplateModules: [],
          },
          {
            _id: '2',
            name: 'template2',
            docplateModules: [],
          },
          {
            _id: '3',
            name: 'template3',
            docplateModules: [],
          },
        ],
        'find',
      );

      expect(await templateService.getAll()).toHaveLength(4);
    });
  });

  describe('F_2.*: get', () => {
    it('should get one template', async () => {
      mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
        {
          _id: '0',
          name: 'template0',
          docplateModules: [],
        },
        'findOne',
      );

      expect(await templateService.get('0')).toBeTruthy();
    });
  });

  describe('F_2.*: create', () => {
    it('should create valid template as valid user', async () => {
      const templateCreate: TTemplateCreate = {
        name: 'test',
        docplateModules: [],
      };

      mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
        {
          _id: '0',
          name: templateCreate.name,
          docplateModules: templateCreate.docplateModules,
        },
        'save',
      );

      expect(await templateService.create(templateCreate)).toBeTruthy();
    });
  });

  describe('F_2.*: update', () => {
    it('should update existing template with valid data', async () => {
      const templateExisting: TTemplate = {
        id: '0',
        name: 'test',
        docplateModules: [],
      };

      mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
        templateExisting,
        'findOne',
      );

      const templateUpdate: TTemplateUpdate = {
        name: 'newTestName',
        docplateModules: [],
      };

      mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
        {
          _id: '0',
          name: templateUpdate.name,
          docplateModules: templateUpdate.docplateModules,
        },
        'updateOne',
      );

      expect(await templateService.update('0', templateUpdate)).toBeTruthy();
    });

    it('should throw error when updating non-existent template', async () => {
      mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
        undefined,
        'findOne',
      );

      const templateUpdate: TTemplateUpdate = {
        name: 'newTestName',
        docplateModules: [],
      };

      expect(
        async () => await templateService.update('0', templateUpdate),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
