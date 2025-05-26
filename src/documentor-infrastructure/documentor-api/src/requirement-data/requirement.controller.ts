import {
  Body,
  Controller,
  Get,
  Inject,
  Logger,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import {
  TRequirement,
  TRequirementCreate,
  TRequirementUpdate,
} from '../../../../documentor-core/documentor-core';
import { IRequirementService } from './irequirement.service';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';

@UseGuards(AuthGuardIsValidLogin)
@Controller('req')
export class RequirementController {
  constructor(
    @Inject('IRequirementService')
    private readonly requirementService: IRequirementService,
  ) {}

  @Get('')
  async getAll(): Promise<TRequirement[]> {
    let requirementsAll: TRequirement[] =
      await this.requirementService.getAll();
    return requirementsAll;
  }

  @Get('/project/:idProject')
  async getAllFromProject(
    @Param('idProject') idProject: string,
  ): Promise<TRequirement[]> {
    Logger.log('get all from project');
    let requirementsAll: TRequirement[] =
      await this.requirementService.getAllFromProject(idProject);
    return requirementsAll;
  }

  @Post('')
  async createRequirement(
    @Body() data: TRequirementCreate,
  ): Promise<TRequirement> {
    let result: TRequirement = await this.requirementService.create(data);
    return result;
  }

  @Put('')
  async updateRequirement(
    @Body() data: TRequirementUpdate,
  ): Promise<TRequirement> {
    let result: TRequirement | undefined =
      await this.requirementService.update(data);
    return result;
  }
}
