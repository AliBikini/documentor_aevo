import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { GeneratorController } from './doc-generator/generator.controller';
import { AppService } from './app.service';
import { GeneratorService } from './doc-generator/generator.service';
import { TemplateController } from './template-data/template.controller';
import { DocplateController } from './docplate-data/docplate.controller';
import { UserController } from './user-data/user.controller';
import { AuthenticatorController } from './authenticator/authenticator.controller';
import { AuthenticatorService } from './authenticator/authenticator.service';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { RequirementController } from './requirement-data/requirement.controller';
import { RequirementServiceMemory } from './requirement-data/requirement.service.memory';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseConnection } from './mongooseConnection/mongooseConnection';
import { TemplateServiceMongo } from './template-data/template.service.mongo';
import { Schemas } from './mongooseConnection/schemas';
import { DocplateServiceMongo } from './docplate-data/docplate.service.mongo';
import { ProjectController } from './project-data/project.controller';
import { SqlConnection } from './sqlConnection/sql.connection';
import { UserServiceSQL } from './user-data/user.service.sql';
import { TextCommandoService } from './text-commando/text.commando.service';
import { TextCommandoController } from './text-commando/text.commando.controller';
import { GeneratorModuleFactory } from './doc-generator/generator-module-factory';
import { TextPreparerService } from './doc-generator/text-preparer/text.preparer.service';
import { RequirementServiceSql } from './requirement-data/requirement.service.sql';
import { ProjectServiceSql } from './project-data/project.service.sql';
import { GeneratorJobService } from './doc-generator/generator.job.service';

@Module({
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

  controllers: [
    AppController,
    GeneratorController,
    TemplateController,
    DocplateController,
    UserController,
    AuthenticatorController,
    RequirementController,
    ProjectController,
    TextCommandoController,
  ],
  providers: [
    AppService,
    AuthenticatorService,
    Schemas,
    MongooseConnection,
    SqlConnection,
    TextPreparerService,
    TextCommandoService,
    GeneratorModuleFactory,
    GeneratorService,
    GeneratorJobService,
    { provide: 'IUserService', useClass: UserServiceSQL },
    { provide: 'IRequirementService', useClass: RequirementServiceSql },
    { provide: 'ITemplateService', useClass: TemplateServiceMongo },
    { provide: 'IDocplateService', useClass: DocplateServiceMongo },
    { provide: 'IProjectService', useClass: ProjectServiceSql },
  ],
})
export class AppModule {}
