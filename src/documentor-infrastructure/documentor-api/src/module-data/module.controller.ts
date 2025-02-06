import { Controller, Get, Inject, Post } from '@nestjs/common';
import { Module, Template, TemplateDoc } from '../../../../documentor-core/documentor-core';
import { IModuleService } from './imodule.service';

@Controller()
export class ModuleController {
  constructor(@Inject('IModuleService')private readonly moduleService: IModuleService) {}

  @Get('')
  async getAll() : Promise<Module[]>
  {
    let templatesAll : Module[] = await this.moduleService.getAll();
    return templatesAll;
  }
}
