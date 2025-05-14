import { Inject, Logger } from "@nestjs/common";
import { CommandoMappingStrategy } from "./commando.mapping.strategy";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { TCommandoMapping } from "../text.commando.service";
import { TDocplate, TRequirement } from "../../../../../documentor-core/documentor-core";

export class CommandoMappingStrategyRequirements extends CommandoMappingStrategy
{
    constructor(private requirementService: IRequirementService)
    {
        super();
    }

    public async createMappings(): Promise<TCommandoMapping[]> 
    {
        const reqsProject = await this.requirementService.getAll();
        const commandoMappings: TCommandoMapping[] = [];

        for (let index = 0; index < reqsProject.length; index++) {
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
                    function: this.functions.replaceCommandoWithString,
                    args: 
                    [
                        req.code
                    ]
                },
                {
                    function: this.functions.makeTextBookmarked,
                    args: 
                    [
                        'req'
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
                    function: this.functions.replaceCommandoWithString,
                    args: 
                    [
                        req.title
                    ]
                },
                {
                    function: this.functions.makeTextBookmarked,
                    args: 
                    [
                        'req'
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
                    function: this.functions.replaceCommandoWithString,
                    args: 
                    [
                        req.description
                    ]
                },
                {
                    function: this.functions.makeTextBookmarked,
                    args: 
                    [
                        'req'
                    ]
                }
            ]
        }
    }
}