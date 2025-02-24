import { Body, ConflictException, Controller, Get, Inject, Logger, Param, Post, Request, UnauthorizedException, UseGuards } from '@nestjs/common';
import { DtoTemplateCreate, DtoTemplateUpdate, Template, TemplateDoc, UserRole } from '../../../../documentor-core/documentor-core';
import { ITemplateService } from './itemplate.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@Controller('template')
export class TemplateController {
  constructor(@Inject('ITemplateService')private templateService: ITemplateService) {}

  @Get('')
  async getAllTemplates() : Promise<Template[]>
  {
    let templatesAll : Template[] = await this.templateService.getAll();
    return templatesAll;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Get(':idTemplate')
  async get(@Request() req: any, @Param('idTemplate') id: string) : Promise<Template>
  {
    Logger.debug("input id: " + id);
    let template : Template = await this.templateService.get(id);
    return template;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Post('')
  async createTemplate(@Request() req: any, @Body() data: DtoTemplateCreate)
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

  @UseGuards(AuthGuardIsValidLogin)
  @Post(':id')
  async updateTemplate(@Request() req: any, @Param('id') id: string, @Body() data: DtoTemplateUpdate)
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
