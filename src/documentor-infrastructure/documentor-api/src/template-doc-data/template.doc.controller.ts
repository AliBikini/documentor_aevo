import { Body, Controller, Get, Inject, Logger, Param, Post, Request, UseGuards } from '@nestjs/common';
import { DtoTemplateDocCreate, Template, TemplateDoc } from '../../../../documentor-core/documentor-core';
import { ITemplateDocService } from './itemplate.doc.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@Controller('templateDoc')
export class TemplateDocController {
  constructor(@Inject('ITemplateDocService')private readonly templateDocService: ITemplateDocService) {}

  @Get('')
  async getAllTemplateDocs() : Promise<TemplateDoc[]>
  {
    let templateDocsAll : TemplateDoc[] = await this.templateDocService.getAll();
    return templateDocsAll;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post()
  async createTemplateDoc(@Request() req: any, @Body() data: DtoTemplateDocCreate): Promise<TemplateDoc>
  {
    let templateDocNew : TemplateDoc = await this.templateDocService.create(data);
    return templateDocNew;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post(':idTemplateDoc')
  async updateTemplateDoc(@Request() req: any, @Param('idTemplateDoc') id: string, @Body() data: DtoTemplateDocCreate): Promise<TemplateDoc>
  {
    Logger.debug(data);
    let tempalteDocUpdated : TemplateDoc = await this.templateDocService.update(id, data);
    return tempalteDocUpdated;
  }
}
