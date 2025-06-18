import { Test, TestingModule } from '@nestjs/testing';
import { TextCommandoController } from './text.commando.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { RequirementServiceSql } from '../requirement-data/requirement.service.sql';
import { ProjectServiceSql } from '../project-data/project.service.sql';
import { GeneratorJobService } from '../doc-generator/generator.job.service';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { TextCommandoService } from './text.commando.service';
import { CommandoClose, CommandoOpen } from '../syntax.constants';

describe('Text Commando Service', () => {
  let textCommandoService: TextCommandoService;
  let requirementService: RequirementServiceSql;
  let projectService: ProjectServiceSql;
  let generatorJobService: GeneratorJobService;
  let sqlConnection: SqlConnection;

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
        { provide: 'IRequirementService', useClass: RequirementServiceSql },
        { provide: 'IProjectService', useClass: ProjectServiceSql },
        GeneratorJobService,
        SqlConnection,
        TextCommandoService,
      ],
    }).compile();

    textCommandoService = app.get(TextCommandoService);
    requirementService = app.get('IRequirementService');
    projectService = app.get('IProjectService');
    generatorJobService = app.get(GeneratorJobService);
    sqlConnection = app.get(SqlConnection);
  });

  describe('root', () => {
    it('should return two commandotexts', () => {
      const commandoOpen = CommandoOpen;
      const commandoClose = CommandoClose;
      expect(
        textCommandoService.getCommandosInText(
          `This text has two commandos, this one: ${commandoOpen}test${commandoClose}, and this one: ${commandoOpen}test${commandoClose}`,
        ),
      ).toHaveLength(2);
    });

    it('should return no commandotexts', () => {
      expect(
        textCommandoService.getCommandosInText(`This text has no commandos`),
      ).toHaveLength(0);
    });

    it('should return only commandotexts if with open and close tag', () => {
      const commandoOpen = CommandoOpen;
      const commandoClose = CommandoClose;
      expect(
        textCommandoService.getCommandosInText(
          `This text has one commando, this one: ${commandoOpen}test. However, it's missing the closing tag.`,
        ),
      ).toHaveLength(0);

      expect(
        textCommandoService.getCommandosInText(
          `This text has two commandos, this one: ${commandoOpen}test${commandoClose}, and this one: ${commandoOpen}test. No closing tag on second one.`,
        ),
      ).toHaveLength(1);

      expect(
        textCommandoService.getCommandosInText(
          `This text has two commandos, this one: ${commandoOpen}test, and this one: ${commandoOpen}test${commandoClose}. No closing tag on second one.`,
        ),
      ).toHaveLength(1);
    });
  });
});
