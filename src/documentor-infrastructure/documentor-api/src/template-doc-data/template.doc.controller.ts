import { Body, Controller, Get, Inject, Logger, Param, Post, Request, UseGuards } from '@nestjs/common';
import { TTemplateDocCreate, TTemplateDoc } from '../../../../documentor-core/documentor-core';
import { ITemplateDocService } from './itemplate.doc.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@UseGuards(AuthGuardIsValidLogin)
@Controller('templateDoc')
export class TemplateDocController {
  constructor(@Inject('ITemplateDocService')private readonly templateDocService: ITemplateDocService) {}

  @Get('')
  async getAllTemplateDocs() : Promise<TTemplateDoc[]>
  {
    let templateDocsAll : TTemplateDoc[] = await this.templateDocService.getAll();
    return templateDocsAll;
  }

  @Get(':idTemplateDoc')
  async get(@Request() req: any, @Param('idTemplateDoc') id: string) : Promise<TTemplateDoc>
  {
    Logger.debug('uhh: ' + id);
    let templateDoc : TTemplateDoc = await this.templateDocService.get(id);
    return templateDoc;
  }

  @Post()
  async createTemplateDoc(@Request() req: any, @Body() data: TTemplateDocCreate): Promise<TTemplateDoc>
  {
    let templateDocNew : TTemplateDoc = await this.templateDocService.create(data);
    return templateDocNew;
  }

  @Post(':idTemplateDoc')
  async updateTemplateDoc(@Request() req: any, @Param('idTemplateDoc') id: string, @Body() data: TTemplateDocCreate): Promise<TTemplateDoc>
  {
    Logger.debug(data);
    let tempalteDocUpdated : TTemplateDoc = await this.templateDocService.update(id, data);
    return tempalteDocUpdated;
  }
}
