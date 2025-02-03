import { Controller, Get, Post } from '@nestjs/common';
import { Template, TemplateDoc } from '../../../../documentor-core/documentor-core';
import { TemplateDocServiceMemory } from './template.doc.service';

@Controller()
export class TemplateDocController {
  constructor(private readonly templateDocService: TemplateDocServiceMemory) {}

  @Get('')
  async getAllTemplateDocs() : Promise<TemplateDoc[]>
  {
    let templateDocsAll : TemplateDoc[] = await this.templateDocService.getAll();
    return templateDocsAll;
  }
}
