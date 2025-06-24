import { CommandoMappingStrategy } from './commando.mapping.strategy';
import { IRequirementService } from '../../requirement-data/irequirement.service';
import { TRequirement } from '../../../../../documentor-core/documentor-core';
import { GeneratorJobService } from '../../doc-generator/generator.job.service';
import { TCommandoMapping } from '../commando';
import { Logger } from '@nestjs/common';

export class CommandoMappingStrategyRequirements extends CommandoMappingStrategy {
  constructor(
    generatorJobService: GeneratorJobService,
    private requirementService: IRequirementService,
  ) {
    super(generatorJobService);
  }

  public async createMappings(): Promise<TCommandoMapping[]> {
    Logger.debug(this.generatorJobService.jobCurrent);
    let reqsProject: TRequirement[] = [];

    if (this.generatorJobService.jobCurrent != undefined) {
      reqsProject = await this.requirementService.getAllFromProject(
        this.generatorJobService.jobCurrent.getProjectId(),
      );
    }
    {
      reqsProject = await this.requirementService.getAll();
    }

    const commandoMappings: TCommandoMapping[] = [];

    for (let index = 0; index < reqsProject.length; index++) {
      const element = reqsProject[index];
      const commandoMappingsReq = this.createRequirementMappings(element);
      commandoMappings.push(...commandoMappingsReq);
    }

    return commandoMappings;
  }

  private createRequirementMappings(req: TRequirement): TCommandoMapping[] {
    const commandoMappingCode = this.createRequirementMappingCode(req);
    const commandoMappingTitle = this.createRequirementMappingTitle(req);
    const commandoMappingDesc = this.createRequirementMappingDescription(req);

    return [commandoMappingCode, commandoMappingTitle, commandoMappingDesc];
  }

  private createRequirementMappingCode(req: TRequirement): TCommandoMapping {
    const commandoId: string = `injReqs${req.id}code`;
    const commandoPath: string[] = ['inj', 'req', req.id, 'code'];

    return {
      commando: {
        commandoId: commandoId,
        commandoPath: commandoPath,
        commandoType: 'inject',
      },
      functions: [
        {
          function: this.functions.handleReqCommando,
          args: [req, 'code', this.generatorJobService.jobCurrent],
        },
      ],
    };
  }

  private createRequirementMappingTitle(req: TRequirement): TCommandoMapping {
    const commandoId: string = `injReqs${req.id}title`;
    const commandoPath: string[] = ['inj', 'req', req.id, 'title'];

    return {
      commando: {
        commandoId: commandoId,
        commandoPath: commandoPath,
        commandoType: 'inject',
      },
      functions: [
        {
          function: this.functions.handleReqCommando,
          args: [req, 'title', this.generatorJobService.jobCurrent],
        },
      ],
    };
  }

  private createRequirementMappingDescription(
    req: TRequirement,
  ): TCommandoMapping {
    const commandoId: string = `injReqs${req.id}description`;
    const commandoPath: string[] = ['inj', 'req', req.id, 'description'];

    return {
      commando: {
        commandoId: commandoId,
        commandoPath: commandoPath,
        commandoType: 'inject',
      },
      functions: [
        {
          function: this.functions.handleReqCommando,
          args: [req, 'desc', this.generatorJobService.jobCurrent],
        },
      ],
    };
  }
}
