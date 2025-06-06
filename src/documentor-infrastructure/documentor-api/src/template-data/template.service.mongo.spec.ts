import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { MongooseConnection } from '../mongooseConnection/mongooseConnection';
import { TemplateServiceMongo } from './template.service.mongo';
import { Schemas } from '../mongooseConnection/schemas';
import mongoose, { mongo } from 'mongoose';
//import mockingoose from 'mockingoose';
const mockingoose = require('mockingoose');

describe('Template Service Mongo', () => {
  let templateService: TemplateServiceMongo;
  let mongoConnection: MongooseConnection;
  let templatesDb;

  beforeEach(async () => {
    templatesDb = [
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
        { provide: 'ITemplateService', useClass: TemplateServiceMongo },
        MongooseConnection,
        ConfigService,
        Schemas,
      ],
    }).compile();

    templateService = app.get('ITemplateService');
    mongoConnection = app.get(MongooseConnection);
  });

  describe('F_2.*: getAll', () => {
    it('should get all templates', async () => {
      // mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
      //   [
      //     {
      //       _id: '0',
      //       name: 'template0',
      //       docplateModules: [],
      //     },
      //     {
      //       _id: '1',
      //       name: 'template1',
      //       docplateModules: [],
      //     },
      //     {
      //       _id: '2',
      //       name: 'template2',
      //       docplateModules: [],
      //     },
      //     {
      //       _id: '3',
      //       name: 'template3',
      //       docplateModules: [],
      //     },
      //   ],
      //   'find',
      // );

      expect(await templateService.getAll()).toHaveLength(4);
    });
  });

  describe('F_2.*: get', () => {
    it('should get one template', async () => {
      // mockingoose(mongoConnection.schemas.modelTemplate).toReturn(
      //   {
      //     _id: '0',
      //     name: 'template0',
      //     docplateModules: [],
      //   },
      //   'findOne',
      // );

      expect(await templateService.get('0')).toBeTruthy();
    });
  });
});
