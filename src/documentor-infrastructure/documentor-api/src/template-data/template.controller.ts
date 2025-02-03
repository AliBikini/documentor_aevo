import { Controller, Get, Post } from '@nestjs/common';
import { Template, TemplateDoc } from '../../../../documentor-core/documentor-core';
import { TemplateServiceMemory } from './template.service';

@Controller()
export class TemplateController {
  constructor(private readonly templateService: TemplateServiceMemory) {}

  @Get('')
  async getAllTemplates() : Promise<Template[]>
  {
    let templatesAll : Template[] = await this.templateService.getAll();
    return templatesAll;
  }
}
