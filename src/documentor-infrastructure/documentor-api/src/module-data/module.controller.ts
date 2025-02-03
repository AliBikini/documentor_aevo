import { Controller, Get, Post } from '@nestjs/common';
import { Module, Template, TemplateDoc } from '../../../../documentor-core/documentor-core';
import { ModuleServiceMemory } from './module.service';

@Controller()
export class ModuleController {
  constructor(private readonly moduleService: ModuleServiceMemory) {}

  @Get('')
  async getAll() : Promise<Module[]>
  {
    let templatesAll : Module[] = await this.moduleService.getAll();
    return templatesAll;
  }
}
