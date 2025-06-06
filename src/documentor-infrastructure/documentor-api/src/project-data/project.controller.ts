import {
  Controller,
  Get,
  Inject,
  Logger,
  NotFoundException,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuardIsValidLogin } from 'src/authenticator/auth.guards';
import { IProjectService } from './iproject.service';
import { TProject } from '../../../../documentor-core/domain/entities/project';

@UseGuards(AuthGuardIsValidLogin)
@Controller('project')
export class ProjectController {
  constructor(
    @Inject('IProjectService') private readonly projectService: IProjectService,
  ) {}

  @Get('')
  async getAll(): Promise<TProject[]> {
    let projectsAll: TProject[] = await this.projectService.getAll();
    return projectsAll;
  }

  @Get(':idProject')
  async get(@Param('idProject') idProject: string): Promise<TProject> {
    let project: TProject = await this.projectService.get(idProject);
    return project;
  }

  // @Get(':idProject/reqs')
  // async getRequirements(
  //   @Param('idProject') idProject: string,
  // ): Promise<TProject> {
  //   let project: TProject | undefined =
  //     await this.projectService.get(idProject);

  //   if (!project) {
  //     throw new NotFoundException(
  //       'Could not find project with id: ' + idProject,
  //     );
  //   }

  //   Logger.debug('Hit');
  //   return project;
  // }
}
