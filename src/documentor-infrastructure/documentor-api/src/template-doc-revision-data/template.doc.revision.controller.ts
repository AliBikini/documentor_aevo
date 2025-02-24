import { Body, Controller, Get, Inject, Logger, Param, Post, Request, UseGuards } from '@nestjs/common';
import { TTemplateDocCreate,TTemplateDocRevisionCreate, TTemplateDocRevision } from '../../../../documentor-core/documentor-core';
import { ITemplateDocRevisionService } from './itemplate.doc.revision.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@UseGuards(AuthGuardIsValidLogin)
@Controller('revision')
export class TemplateDocRevisionController {
  constructor(@Inject('ITemplateDocRevisionService')private readonly revisionService: ITemplateDocRevisionService) {}

  @Get('')
  async getAllRevisions() : Promise<TTemplateDocRevision[]>
  {
    let revisionsAll : TTemplateDocRevision[] = await this.revisionService.getAll();
    return revisionsAll;
  }

  @Get(':idRevision')
  async getRevision(@Param('idRevision') idRevision: string) : Promise<TTemplateDocRevision>
  {
    let revision : TTemplateDocRevision = await this.revisionService.get(idRevision);
    return revision;
  }

  @Post()
  async createRevision(@Request() req: any, @Body() data: TTemplateDocRevisionCreate): Promise<TTemplateDocRevision>
  {
    let revisionNew : TTemplateDocRevision = await this.revisionService.create(data);
    return revisionNew;
  }

  @Post(':idRevision')
  async updateRevision(@Request() req: any, @Param('idRevision') id: string, @Body() data: TTemplateDocRevisionCreate): Promise<TTemplateDocRevision>
  {
    Logger.debug(data);
    let revisionUpdated : TTemplateDocRevision = await this.revisionService.update(id, data);
    return revisionUpdated;
  }
}
