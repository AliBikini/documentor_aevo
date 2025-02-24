import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { GeneratorController } from './doc-generator/generator.controller';
import { AppService } from './app.service';
import { GeneratorService } from './doc-generator/generator.service';
import { TemplateController } from './template-data/template.controller';
import { TemplateDocController } from './template-doc-data/template.doc.controller';
import { ModuleController } from './module-data/module.controller';
import { UserController } from './user-data/user.controller';
import { UserServiceMemory } from './user-data/user.service.memory';
import { IUserService } from './user-data/iuser.service';
import { AuthenticatorController } from './authenticator/authenticator.controller';
import { AuthenticatorService } from './authenticator/authenticator.service';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { RequirementController } from './requirement-data/requirement.controller';
import { RequirementServiceMemory } from './requirement-data/requirement.service.memory';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseConnection } from './mongooseConnection/mongooseConnection';
import { TemplateServiceMongo } from './template-data/template.service.mongo';
import { Schemas } from './mongooseConnection/schemas';
import { TemplateDocServiceMongo } from './template-doc-data/template.doc.service.mongo';
import { ModuleServiceMongo } from './module-data/module.service.mongo';
import { TemplateDocRevisionController } from './template-doc-revision-data/template.doc.revision.controller';
import { TemplateDocRevisionServiceMongo } from './template-doc-revision-data/template.doc.revision.service.mongo';
import { ProjectController } from './project-data/project.controller';
import { ProjectServiceMemory } from './project-data/project.service.memory';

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
    TemplateDocController, 
    ModuleController, 
    UserController,
    AuthenticatorController,
    RequirementController,
    TemplateDocRevisionController,
    ProjectController
  ],
  providers: 
  [
    AppService, 
    GeneratorService, 
    AuthenticatorService,
    Schemas,
    MongooseConnection,
    {provide: 'IUserService', useClass: UserServiceMemory},
    {provide: 'IRequirementService', useClass: RequirementServiceMemory},
    {provide: 'ITemplateService', useClass: TemplateServiceMongo},
    {provide: 'ITemplateDocService', useClass: TemplateDocServiceMongo},
    {provide: 'IModuleService', useClass: ModuleServiceMongo},
    {provide: 'ITemplateDocRevisionService', useClass: TemplateDocRevisionServiceMongo},
    {provide: 'IProjectService', useClass: ProjectServiceMemory},
  ]
})
export class AppModule {}
