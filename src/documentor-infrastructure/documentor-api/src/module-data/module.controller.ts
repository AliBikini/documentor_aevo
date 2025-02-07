import { Body, Controller, Get, Inject, Post, UseGuards, Request, Logger, UnauthorizedException } from '@nestjs/common';
import { DtoModuleCreate, Module, Template, TemplateDoc, UserRole } from '../../../../documentor-core/documentor-core';
import { IModuleService } from './imodule.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@Controller('module')
export class ModuleController {
  constructor(@Inject('IModuleService')private readonly moduleService: IModuleService) {}

  @UseGuards(AuthGuardIsValidLogin)
  @Get('')
  async getAll() : Promise<Module[]>
  {
    let modulesAll : Module[] = await this.moduleService.getAll();
    return modulesAll;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post()
  async createModule(@Request() req: any, @Body() data: DtoModuleCreate) : Promise<Module>
  {
    if (req.role != UserRole.leader && req.role != UserRole.admin)
    {
      Logger.warn(`user (role: ${req.role}, from token) doesn't have authorization`)
      throw new UnauthorizedException("Role doesn't have authorization");
    }

    let moduleCreated : Module = await this.moduleService.create(data);
    return moduleCreated;
  }
}
