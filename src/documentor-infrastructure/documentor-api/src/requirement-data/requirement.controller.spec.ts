import { Test, TestingModule } from '@nestjs/testing';
import { RequirementController } from './requirement.controller';
import { RequirementServiceMemory } from './requirement.service.memory';
import { RequirementServiceSql } from './requirement.service.sql';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AuthenticatorService } from 'src/authenticator/authenticator.service';
import { UserServiceSQL } from 'src/user-data/user.service.sql';
import { AuthGuardIsValidLogin } from '../authenticator/auth.guards';
import { ProjectServiceSql } from '../project-data/project.service.sql';
import { IRequirementService } from './irequirement.service';
import {
  TProject,
  TRequirement,
  TRequirementCreate,
  TRequirementUpdate,
} from '../../../../documentor-core/documentor-core';

describe('Requirement Controller', () => {
  let requirementController: RequirementController;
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

      controllers: [RequirementController],
      providers: [
        { provide: 'IRequirementService', useClass: RequirementServiceSql },
        { provide: 'IProjectService', useClass: ProjectServiceSql },
        SqlConnection,
      ],
    }).compile();

    requirementController = app.get<RequirementController>(
      RequirementController,
    );

    requirementService = app.get('IRequirementService');

    jest
      .spyOn(requirementService, 'getAll')
      .mockImplementation(async (): Promise<TRequirement[]> => {
        return [];
      });

    jest
      .spyOn(requirementService, 'getAllFromProject')
      .mockImplementation(async (): Promise<TRequirement[]> => {
        return [];
      });

    jest
      .spyOn(requirementService, 'create')
      .mockImplementation(async (): Promise<TRequirement | undefined> => {
        return {
          code: 'created',
          description: 'created',
          id: 'created',
          project: {
            employer: 'test',
            id: 'test',
            name: 'test',
          },
          requirementParent: undefined,
          title: 'created',
        };
      });

    jest
      .spyOn(requirementService, 'update')
      .mockImplementation(async (): Promise<TRequirement | undefined> => {
        return {
          code: 'updated',
          description: 'updated',
          id: 'updated',
          project: {
            employer: 'test',
            id: 'test',
            name: 'test',
          },
          requirementParent: undefined,
          title: 'updated',
        };
      });
  });

  describe('F_2.2: Requirement Controller', () => {
    it('should get all requirements', async () => {
      expect(await requirementController.getAll()).toBeTruthy();
    });

    it('should get all requirements from the same project', async () => {
      expect(await requirementController.getAllFromProject('0')).toBeTruthy();
    });

    it('should create valid requirement', () => {
      const reqCreate: TRequirementCreate = {
        title: 'test',
        code: 'test',
        description: 'test',
        project: {
          employer: 'test',
          id: 'test',
          name: 'test',
        },
        requirementParent: undefined,
      };

      expect(requirementController.createRequirement(reqCreate)).toBeTruthy();
    });

    it('should update valid requirement', () => {
      const reqUpdate: TRequirementUpdate = {
        title: 'test',
        code: 'test',
        description: 'test',
        requirementParent: undefined,
        id: 'test',
      };

      expect(requirementController.updateRequirement(reqUpdate)).toBeTruthy();
    });
  });
});
