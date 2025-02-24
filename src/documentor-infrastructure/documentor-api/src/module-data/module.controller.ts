import { Body, Controller, Get, Inject, Post, UseGuards, Request, Logger, UnauthorizedException, Param } from '@nestjs/common';
import { Template, TemplateDoc, TModule, TModuleCreate, UserRole } from '../../../../documentor-core/documentor-core';
import { IModuleService } from './imodule.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@UseGuards(AuthGuardIsValidLogin)
@Controller('module')
export class ModuleController {
  constructor(@Inject('IModuleService')private readonly moduleService: IModuleService) {}

  @Get('')
  async getAll() : Promise<TModule[]>
  {
    let modulesAll : TModule[] = await this.moduleService.getAll();
    Logger.debug(modulesAll);
    return modulesAll;
  }

  @Get(':idModule')
  async get(@Request() req: any, @Param('idModule') idModule: string) : Promise<TModule>
  {
    let module : TModule = await this.moduleService.get(idModule);
    return module;
  }

  @Post()
  async createModule(@Request() req: any, @Body() data: TModuleCreate) : Promise<TModule>
  {
    if (req.role != UserRole.leader && req.role != UserRole.admin)
    {
      Logger.warn(`user (role: ${req.role}, from token) doesn't have authorization`)
      throw new UnauthorizedException("Role doesn't have authorization");
    }

    let moduleCreated : TModule = await this.moduleService.create(data);
    return moduleCreated;
  }
}
