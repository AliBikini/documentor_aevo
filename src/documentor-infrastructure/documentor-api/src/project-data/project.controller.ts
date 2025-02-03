import { Controller, Get, Inject, Logger, Param, Post, UseGuards } from '@nestjs/common';
import { Project, Requirement } from '../../../../documentor-core/documentor-core';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { IProjectService } from './iproject.service';

@Controller('project')
export class ProjectController {
  constructor(@Inject('IProjectService')private readonly projectService: IProjectService) {}

  @UseGuards(AuthGuardIsValidLogin)
  @Get('')
  async getAll() : Promise<Project[]>
  {
    let projectsAll : Project[] = await this.projectService.getAll();
    return projectsAll;
  }
}
