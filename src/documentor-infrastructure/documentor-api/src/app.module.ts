import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { GeneratorController } from './doc-generator/generator.controller';
import { AppService } from './app.service';
import { GeneratorService } from './doc-generator/generator.service';
import { TemplateController } from './template-data/template.controller';
import { DocplateController } from './docplate-data/docplate.controller';
import { ModuleController } from './module-data/module.controller';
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
import { ModuleServiceMongo } from './module-data/module.service.mongo';
import { ProjectController } from './project-data/project.controller';
import { ProjectServiceMemory } from './project-data/project.service.memory';
import { SqlConnection } from './sqlConnection/sql.connection';
import { UserServiceSQL } from './user-data/user.service.sql';
import { InjectorService } from './injector/injector.service';
import { InjectorController } from './injector/injector.controller';
import { HtmlToGeneratorModuleService } from './doc-generator/html.to.generator.module.service';

@Module({
  imports: [
    ConfigModule.forRoot(),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('DOCUMENTOR_API_SECRET', 'undefined'),
        signOptions: { expiresIn: '12 days' }
      }),
      inject: [ConfigService]
    }),
  ],

  controllers: 
  [
    AppController, 
    GeneratorController, 
    TemplateController, 
    DocplateController, 
    ModuleController, 
    UserController,
    AuthenticatorController,
    RequirementController,
    ProjectController,
    InjectorController
  ],
  providers: 
  [
    AppService, 
    GeneratorService, 
    AuthenticatorService,
    Schemas,
    MongooseConnection,
    SqlConnection,
    HtmlToGeneratorModuleService,
    InjectorService,
    {provide: 'IUserService', useClass: UserServiceSQL},
    {provide: 'IRequirementService', useClass: RequirementServiceMemory},
    {provide: 'ITemplateService', useClass: TemplateServiceMongo},
    {provide: 'IDocplateService', useClass: DocplateServiceMongo},
    {provide: 'IModuleService', useClass: ModuleServiceMongo},
    {provide: 'IProjectService', useClass: ProjectServiceMemory},
  ]
})
export class AppModule {}
