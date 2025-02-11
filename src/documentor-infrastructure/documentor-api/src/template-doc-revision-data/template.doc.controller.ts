import { Body, Controller, Get, Inject, Logger, Param, Post, Request, UseGuards } from '@nestjs/common';
import { DtoTemplateDocCreate, DtoTemplateDocRevisionCreate, Template, TemplateDoc, TemplateDocRevision } from '../../../../documentor-core/documentor-core';
import { ITemplateDocRevisionService } from './itemplate.doc.revision.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@Controller('revision')
export class TemplateDocRevisionController {
  constructor(@Inject('ITemplateDocRevisionService')private readonly revisionService: ITemplateDocRevisionService) {}

  @UseGuards(AuthGuardIsValidLogin)
  @Get('')
  async getAllRevisions() : Promise<TemplateDocRevision[]>
  {
    let revisionsAll : TemplateDocRevision[] = await this.revisionService.getAll();
    return revisionsAll;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Get(':idRevision')
  async getRevision(@Param('idRevision') idRevision: string) : Promise<TemplateDocRevision>
  {
    let revision : TemplateDocRevision = await this.revisionService.get(idRevision);
    return revision;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post()
  async createRevision(@Request() req: any, @Body() data: DtoTemplateDocRevisionCreate): Promise<TemplateDocRevision>
  {
    let revisionNew : TemplateDocRevision = await this.revisionService.create(data);
    return revisionNew;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post(':idRevision')
  async updateRevision(@Request() req: any, @Param('idRevision') id: string, @Body() data: DtoTemplateDocRevisionCreate): Promise<TemplateDocRevision>
  {
    Logger.debug(data);
    let revisionUpdated : TemplateDocRevision = await this.revisionService.update(id, data);
    return revisionUpdated;
  }
}
