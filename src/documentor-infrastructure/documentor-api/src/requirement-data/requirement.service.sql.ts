import {
  ConflictException,
  Inject,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  TRequirementCreate,
  TRequirement,
  TRequirementUpdate,
  TProject,
} from '../../../../documentor-core/documentor-core';
import { IRequirementService } from './irequirement.service';
import { SqlConnection } from '../sqlConnection/sql.connection';
import { IProjectService } from '../project-data/iproject.service';

export class RequirementServiceSql implements IRequirementService {
  constructor(
    @Inject() private conn: SqlConnection,
    @Inject('IProjectService') private projectService: IProjectService,
  ) {}

  async create(
    requirementCreate: TRequirementCreate,
  ): Promise<TRequirement | undefined> {
    let idReqParent: string = 'null';

    if (requirementCreate.requirementParent != undefined) {
      idReqParent = `'${requirementCreate.requirementParent.id}'`;
      const reqParentResult = await this.get(idReqParent);

      if (reqParentResult == undefined) {
        return undefined;
        throw new NotFoundException('Could not find requirement parent');
      }

      if (reqParentResult.project.id != requirementCreate.project.id) {
        return undefined;
        throw new ConflictException(
          'Parent requirement is from a different project',
        );
      }
    }

    const projectResult = await this.projectService.get(
      requirementCreate.project.id,
    );

    if (projectResult == undefined) {
      return undefined;
      throw new NotFoundException('Could not find project');
    }

    const queryString = `INSERT INTO \"requirement\" (idProject, idRequirementParent, code, name, description) VALUES (${requirementCreate.project.id}, ${idReqParent}, '${requirementCreate.code}', '${requirementCreate.title}', '${requirementCreate.description}'); select @@identity`;
    Logger.debug(queryString);

    return await this.conn
      .executeSql(queryString)
      .then(async (result: any[]) => {
        Logger.debug('Create result:');
        Logger.debug(result);

        if (result != undefined) {
          if (result[0][0].value != null) {
            const reqCreated = await this.get(result[0][0].value);
            Logger.warn('reqCreated:');
            Logger.warn(reqCreated);
            return reqCreated;
          }
        }

        return undefined;
      });
  }

  async getAll(): Promise<TRequirement[]> {
    return await this.conn
      .executeSql('SELECT * FROM "requirement"')
      .then(async (result: any[]) => {
        if (result.length == 0) {
          return undefined;
        }

        const projectsAll: TProject[] = await this.projectService.getAll();
        const requirementsResult: TRequirement[] = [];

        for (let index = 0; index < result.length; index++) {
          const element = result[index];
          let projectReq: TProject | undefined = undefined;

          for (let index = 0; index < projectsAll.length; index++) {
            const project = projectsAll[index];

            if (project.id == element[1].value) {
              projectReq = project;
              break;
            }
          }

          const idReqParent: any = element[2];

          let reqParent: TRequirement | undefined = undefined;

          if (idReqParent.value != null) {
            reqParent = await this.get(idReqParent.value);
          }

          const req: TRequirement = {
            id: element[0].value,
            project: projectReq,
            requirementParent: reqParent,
            code: element[3].value,
            title: element[4].value,
            description: element[5].value,
          };

          requirementsResult.push(req);
        }

        return requirementsResult;
      });
  }

  async getAllFromProject(idProject: string): Promise<TRequirement[]> {
    return await this.conn
      .executeSql(
        `SELECT * FROM \"requirement\" WHERE idProject = '${idProject}'`,
      )
      .then(async (result: any[]) => {
        if (result.length == 0) {
          return [];
        }

        const requirementsResult: TRequirement[] = [];
        const projectsAll = await this.projectService.getAll();

        for (let index = 0; index < result.length; index++) {
          const element = result[index];
          let projectReq: TProject | undefined = undefined;

          for (let index = 0; index < projectsAll.length; index++) {
            const project = projectsAll[index];

            if (project.id == element[1].value) {
              projectReq = project;
              break;
            }
          }

          const idReqParent: any = element[2];

          let reqParent: TRequirement | undefined = undefined;

          if (idReqParent.value != null) {
            reqParent = await this.get(idReqParent.value);
          }

          const req: TRequirement = {
            id: element[0].value,
            project: projectReq,
            requirementParent: reqParent,
            code: element[3].value,
            title: element[4].value,
            description: element[5].value,
          };

          requirementsResult.push(req);
        }

        return requirementsResult;
      });
  }

  async get(id: string): Promise<TRequirement | undefined> {
    return await this.conn
      .executeSql(`SELECT * FROM \"requirement\" WHERE id = '${id}'`)
      .then(async (result: any[]) => {
        if (result.length == 0) {
          return undefined;
        }

        const project: TProject = await this.projectService.get(
          result[0][1].value,
        );
        const idReqParent: any = result[0][2];

        let reqParent: TRequirement | undefined = undefined;

        if (idReqParent.value != null) {
          reqParent = await this.get(idReqParent.value);
        }

        const req: TRequirement = {
          id: result[0][0].value,
          project: project,
          requirementParent: reqParent,
          code: result[0][3].value,
          title: result[0][4].value,
          description: result[0][5].value,
        };

        return req;
      });
  }

  async update(
    requirementUpdate: TRequirementUpdate,
  ): Promise<TRequirement | undefined> {
    let idReqParent: string = 'null';

    if (requirementUpdate.requirementParent != undefined) {
      const reqToUpdate = await this.get(requirementUpdate.id);

      if (reqToUpdate == undefined) {
        return undefined;
        throw new NotFoundException('Could not find requirement to update');
      }

      idReqParent = `'${requirementUpdate.requirementParent.id}'`;
      const reqParentResult = await this.get(idReqParent);

      if (reqParentResult == undefined) {
        return undefined;
        throw new NotFoundException('Could not find requirement parent');
      }

      if (reqParentResult.project.id != reqToUpdate.project.id) {
        return undefined;
        throw new ConflictException(
          'Parent requirement is from a different project',
        );
      }

      if (reqParentResult.id == reqToUpdate.id) {
        return undefined;
        throw new ConflictException('Parent requirement cannot be itself');
      }
    }

    const queryString = `UPDATE \"requirement\" SET idRequirementParent = ${idReqParent}, code = '${requirementUpdate.code}', name = '${requirementUpdate.title}', description = '${requirementUpdate.description}' WHERE id = '${requirementUpdate.id}'; select @@identity`;

    return await this.conn
      .executeSql(queryString)
      .then(async (result: any[]) => {
        Logger.debug('Update result:');
        Logger.debug(result);

        if (result != undefined) {
          const reqUpdated = await this.get(requirementUpdate.id);
          Logger.warn('reqUpdated:');
          Logger.warn(reqUpdated);
          return reqUpdated;
        }

        return undefined;
      });
  }

  delete(id: string): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
}
