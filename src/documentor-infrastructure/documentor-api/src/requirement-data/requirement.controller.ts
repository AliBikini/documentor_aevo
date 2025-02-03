import { Controller, Get, Inject, Logger, Param, Post, UseGuards } from '@nestjs/common';
import { Requirement } from '../../../../documentor-core/documentor-core';
import { IRequirementService } from './irequirement.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@Controller('requirement')
export class RequirementController {
  constructor(@Inject('IRequirementService')private readonly requirementService: IRequirementService) {}

  @UseGuards(AuthGuardIsValidLogin)
  @Get('')
  async getAll() : Promise<Requirement[]>
  {
    let requirementsAll : Requirement[] = await this.requirementService.getAll();
    return requirementsAll;
  }

  @UseGuards(AuthGuardIsValidLogin)
  @Get('/project/:idProject')
  async getAllFromProject(@Param('idProject') idProject: string) : Promise<Requirement[]>
  {
    Logger.log("get all from project");
    let requirementsAll : Requirement[] = await this.requirementService.getAllFromProject(idProject);
    return requirementsAll;
  }
}
