import { Controller, Get, Inject, Post } from '@nestjs/common';
import { Template, TemplateDoc } from '../../../../documentor-core/documentor-core';
import { TemplateDocServiceMemory } from './template.doc.service';
import { ITemplateDocService } from './itemplate.doc.service';

@Controller()
export class TemplateDocController {
  constructor(@Inject('ITemplateDocService')private readonly templateDocService: ITemplateDocService) {}

  @Get('')
  async getAllTemplateDocs() : Promise<TemplateDoc[]>
  {
    let templateDocsAll : TemplateDoc[] = await this.templateDocService.getAll();
    return templateDocsAll;
  }
}
