import { Body, Controller, Delete, Get, Inject, Logger, NotFoundException, Param, Post, Put, Request, UseGuards } from '@nestjs/common';
import { TDocplateCreate, TDocplate, TTemplate, TDocplateCreateBasedOnTemplate, TDocplateUpdate, TDocplateRevisionCreate, TDocplateRevision, TDtoModuleUidList, TDocplateRevisionUpdate } from '../../../../documentor-core/documentor-core';
import { IDocplateService } from './idocplate.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { ITemplateService } from 'src/template-data/itemplate.service';
import { GeneratorService } from 'src/doc-generator/generator.service';

@UseGuards(AuthGuardIsValidLogin)
@Controller('docplate')
export class DocplateController {
  constructor(@Inject('IDocplateService')private readonly docplateService: IDocplateService,
              @Inject('ITemplateService')private readonly templateService: ITemplateService,
              private readonly generatorService: GeneratorService,
            ) 
  {}

  @Get('')
  async getAllDocplates() : Promise<TDocplate[]>
  {
    let docplatesAll : TDocplate[] = await this.docplateService.getAll();
    return docplatesAll;
  }

  @Get(':idDocplate')
  async get(@Request() req: any, @Param('idDocplate') id: string) : Promise<TDocplate>
  {
    let docplate : TDocplate = await this.docplateService.get(id);
    return docplate;
  }

  @Post()
  async createDocplate(@Request() req: any, @Body() data: TDocplateCreate): Promise<TDocplate>
  {
    let docplateNew : TDocplate = await this.docplateService.create(data);
    return docplateNew;
  }
  
  @Post('/template')
  async createDocplateBasedOnTemplate(@Request() req: any, @Body() data: TDocplateCreateBasedOnTemplate): Promise<TDocplate>
  {
    let docplateNew : TDocplate = await this.docplateService.createBasedOnTemplate(data);
    return docplateNew;
  }

  @Put(':idDocplate')
  async updateDocplate(@Request() req: any, @Param('idDocplate') id: string, @Body() data: TDocplateUpdate): Promise<TDocplate>
  {
    let docplateUpdated : TDocplate = await this.docplateService.update(id, data);
    return docplateUpdated;
  }

  @Post(':idDocplate/revision')
  async createRevision(@Request() req: any, @Param('idDocplate') idDocplate: string, @Body() data: TDocplateRevisionCreate): Promise<TDocplateRevision>
  {
    data.idDocplate = idDocplate;
    let docplateUpdated : TDocplateRevision = await this.docplateService.revisionCreate(data);
    return docplateUpdated;
  }
  
  @Put(':idDocplate/revision/:idRevision')
  async updateRevision(@Request() req: any, @Param('idDocplate') idDocplate: string, @Param('idRevision') idRevision: string, @Body() data: TDocplateRevisionUpdate): Promise<TDocplateRevision>
  {
    let docplateUpdated : TDocplateRevision = await this.docplateService.revisionUpdate(data);
    return docplateUpdated;
  }

  @Delete(':idDocplate/revision/:idRevision')
  async deleteRevision(@Request() req: any, @Param('idDocplate') idDocplate: string, @Param('idRevision') idRevision: string): Promise<boolean>
  {
    let isRevisionDeleted : boolean = await this.docplateService.revisionDelete({idDocplate, idRevision});
    return isRevisionDeleted;
  }

  @Delete(':idDocplate')
  async deleteDocplate(@Request() req: any, @Param('idDocplate') idDocplate: string): Promise<boolean>
  {
    const result = await this.docplateService.delete(idDocplate);
    return result;
  }

  @Get('/modules')
  async getValidModules(@Request() req: any) : Promise<TDtoModuleUidList>
  {
    return this.generatorService.getValidUidModules();
  }
}
