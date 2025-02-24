import { Controller, Get, Inject, Logger, Param, Post, UseGuards } from '@nestjs/common';
import { TRequirement } from '../../../../documentor-core/documentor-core';
import { IRequirementService } from './irequirement.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@UseGuards(AuthGuardIsValidLogin)
@Controller('requirement')
export class RequirementController {
  constructor(@Inject('IRequirementService')private readonly requirementService: IRequirementService) {}

  @Get('')
  async getAll() : Promise<TRequirement[]>
  {
    let requirementsAll : TRequirement[] = await this.requirementService.getAll();
    return requirementsAll;
  }

  @Get('/project/:idProject')
  async getAllFromProject(@Param('idProject') idProject: string) : Promise<TRequirement[]>
  {
    Logger.log("get all from project");
    let requirementsAll : TRequirement[] = await this.requirementService.getAllFromProject(idProject);
    return requirementsAll;
  }
}
