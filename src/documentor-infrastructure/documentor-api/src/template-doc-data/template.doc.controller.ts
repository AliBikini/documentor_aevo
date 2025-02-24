import { Body, Controller, Get, Inject, Logger, Param, Post, Request, UseGuards } from '@nestjs/common';
import { DtoTemplateDocCreate, Template, TemplateDoc, TTemplateDoc } from '../../../../documentor-core/documentor-core';
import { ITemplateDocService } from './itemplate.doc.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@Controller('templateDoc')
export class TemplateDocController {
  constructor(@Inject('ITemplateDocService')private readonly templateDocService: ITemplateDocService) {}

  @Get('')
  async getAllTemplateDocs() : Promise<TTemplateDoc[]>
  {
    let templateDocsAll : TTemplateDoc[] = await this.templateDocService.getAll();
    return templateDocsAll;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Get(':idTemplateDoc')
  async get(@Request() req: any, @Param('idTemplateDoc') id: string) : Promise<TTemplateDoc>
  {
    let templateDoc : TTemplateDoc = await this.templateDocService.get(id);
    return templateDoc;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post()
  async createTemplateDoc(@Request() req: any, @Body() data: DtoTemplateDocCreate): Promise<TTemplateDoc>
  {
    let templateDocNew : TTemplateDoc = await this.templateDocService.create(data);
    return templateDocNew;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post(':idTemplateDoc')
  async updateTemplateDoc(@Request() req: any, @Param('idTemplateDoc') id: string, @Body() data: DtoTemplateDocCreate): Promise<TTemplateDoc>
  {
    Logger.debug(data);
    let tempalteDocUpdated : TTemplateDoc = await this.templateDocService.update(id, data);
    return tempalteDocUpdated;
  }
}
