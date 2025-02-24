import { Body, ConflictException, Controller, Get, Inject, Logger, Param, Post, Request, UnauthorizedException, UseGuards } from '@nestjs/common';
import { TTemplate, TTemplateCreate, TTemplateUpdate, UserRole } from '../../../../documentor-core/documentor-core';
import { ITemplateService } from './itemplate.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@UseGuards(AuthGuardIsValidLogin)
@Controller('template')
export class TemplateController {
  constructor(@Inject('ITemplateService')private templateService: ITemplateService) {}

  @Get('')
  async getAllTemplates() : Promise<TTemplate[]>
  {
    let templatesAll : TTemplate[] = await this.templateService.getAll();
    return templatesAll;
  }

  @Get(':idTemplate')
  async get(@Request() req: any, @Param('idTemplate') id: string) : Promise<TTemplate>
  {
    Logger.debug("input id: " + id);
    let template : TTemplate = await this.templateService.get(id);
    return template;
  }

  @Post('')
  async createTemplate(@Request() req: any, @Body() data: TTemplateCreate)
  {
    if (req.role != UserRole.leader && req.role != UserRole.admin)
    {
      Logger.warn(`user (role: ${req.role}, from token) doesn't have authorization`)
      throw new UnauthorizedException("Role doesn't have authorization");
    }
    
    try
    {
      const result = await this.templateService.create(data);
      return result;
    }
    catch (e)
    {
      Logger.error(e.message);
      throw new ConflictException("Template data invalid");
    }
  }

  @Post(':id')
  async updateTemplate(@Request() req: any, @Param('id') id: string, @Body() data: TTemplateUpdate)
  {
    if (req.role != UserRole.leader && req.role != UserRole.admin)
    {
      Logger.warn(`user (role: ${req.role}, from token) doesn't have authorization`)
      throw new UnauthorizedException("Role doesn't have authorization");
    }
    
    try
    {
      const result = await this.templateService.update(id, data);
      return result;
    }
    catch (e)
    {
      Logger.error(e.message);
      throw new ConflictException("Template data invalid");
    }
  }
}
