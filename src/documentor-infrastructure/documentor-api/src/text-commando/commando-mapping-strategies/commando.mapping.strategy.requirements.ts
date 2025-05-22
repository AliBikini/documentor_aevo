import { Inject, Logger } from "@nestjs/common";
import { CommandoMappingStrategy } from "./commando.mapping.strategy";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { TCommandoMapping } from "../text.commando.service";
import { TDocplate, TRequirement } from "../../../../../documentor-core/documentor-core";
import { GeneratorJob } from "src/doc-generator/generator.job";
import { GeneratorService } from "src/doc-generator/generator.service";

export class CommandoMappingStrategyRequirements extends CommandoMappingStrategy
{
    constructor(generatorService: GeneratorService, private requirementService: IRequirementService)
    {
        super(generatorService);
    }

    public async createMappings(): Promise<TCommandoMapping[]> 
    {
        const reqsProject = await this.requirementService.getAll();
        const commandoMappings: TCommandoMapping[] = [];

        Logger.debug('huhh:')
        Logger.debug(this.generatorService.getJobCurrent())

        for (let index = 0; index < reqsProject.length; index++) 
        {
            const element = reqsProject[index];
            const commandoMappingsReq = this.createRequirementMappings(element);
            commandoMappings.push(...commandoMappingsReq);
        }

        return commandoMappings;
    }
    
    private createRequirementMappings(req: TRequirement): TCommandoMapping[]
    {
        const commandoMappingCode = this.createRequirementMappingCode(req);
        const commandoMappingTitle = this.createRequirementMappingTitle(req);
        const commandoMappingDesc = this.createRequirementMappingDescription(req);

        return [commandoMappingCode, commandoMappingTitle, commandoMappingDesc];
    }

    private createRequirementMappingCode(req: TRequirement): TCommandoMapping
    {
        const commandoId: string = `injReqs${req.id}code`;
        const commandoPath: string[] =  ["inj", "req", req.id, "code"];

        return {
            commando: {
                commandoId: commandoId,
                commandoPath: commandoPath,
                commandoType: 'inject'
            },
            functions: 
            [
                {
                    function: this.functions.handleReqCommando,
                    args: 
                    [
                        req,
                        'code',
                        this.generatorService.getJobCurrent()
                    ]
                }
            ]
        }
    }

    private createRequirementMappingTitle(req: TRequirement): TCommandoMapping
    {
        const commandoId: string = `injReqs${req.id}title`;
        const commandoPath: string[] =  ["inj", "req", req.id, "title"];
        
        return {
            commando: {
                commandoId: commandoId,
                commandoPath: commandoPath,
                commandoType: 'inject'
            },
            functions: 
            [
                {
                    function: this.functions.handleReqCommando,
                    args: 
                    [
                        req,
                        'title',
                        this.generatorService.getJobCurrent()
                    ]
                }
            ]
        }
    }   

    private createRequirementMappingDescription(req: TRequirement): TCommandoMapping
    {
        const commandoId: string = `injReqs${req.id}description`;
        const commandoPath: string[] =  ["inj", "req", req.id, "description"];
        
        return {
            commando: {
                commandoId: commandoId,
                commandoPath: commandoPath,
                commandoType: 'inject'
            },
            functions: 
            [
                {
                    function: this.functions.handleReqCommando,
                    args: 
                    [
                        req,
                        'desc',
                        this.generatorService.getJobCurrent()
                    ]
                }
            ]
        }
    }
}