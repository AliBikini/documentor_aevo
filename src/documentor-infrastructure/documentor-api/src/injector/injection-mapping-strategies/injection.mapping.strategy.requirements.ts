import { Inject, Logger } from "@nestjs/common";
import { InjectionMappingStrategy } from "./injection.mapping.strategy";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { TInjectionMapping, TInjectorState } from "../injector.service";
import { TRequirement } from "../../../../../documentor-core/documentor-core";

export class InjectionMappingStrategyRequirements extends InjectionMappingStrategy
{
    constructor(private requirementService: IRequirementService)
    {
        super();
    }

    public async createMappings(injectionMappings: TInjectionMapping[], state: TInjectorState): Promise<void> 
    {
        const reqsProject = await this.requirementService.getAll();

        for (let index = 0; index < reqsProject.length; index++) {
            const element = reqsProject[index];
            this.createRequirementMapping(injectionMappings, state, element);
        }
    }
    
    private createRequirementMapping(injectionMappings: TInjectionMapping[], state: TInjectorState, req: TRequirement)
    {
        this.createRequirementMappingCode(injectionMappings, state, req);
        this.createRequirementMappingTitle(injectionMappings, state, req);
        this.createRequirementMappingDescription(injectionMappings, state, req);
    }

    private createRequirementMappingCode(injectionMappings: TInjectionMapping[], state: TInjectorState, req: TRequirement)
    {
        const commandoId: string = `reqs${req.id}code`;
        const commandoPath: string[] =  ["reqs", req.id, "code"];
        const semanticPath: string[] =  ["Eisen", req.code, "Code"];
        
        injectionMappings.push({
            commando: {
                commandoId: commandoId,
                commandoPath: commandoPath,
                semanticPath: semanticPath
            },
            function: this.functions.replaceCommandoWithString,
            state: state,
            args: 
            [
                req.code
            ]
        });

    }

    private createRequirementMappingTitle(injectionMappings: TInjectionMapping[], state: TInjectorState, req: TRequirement)
    {
        const commandoId: string = `reqs${req.id}title`;
        const commandoPath: string[] =  ["reqs", req.id, "title"];
        const semanticPath: string[] =  ["Eisen", req.code, "Titel"];
        
        injectionMappings.push({
            commando: {
                commandoId: commandoId,
                commandoPath: commandoPath,
                semanticPath: semanticPath
            },
            function: this.functions.replaceCommandoWithString,
            state: state,
            args: 
            [
                req.title
            ]
        });

        Logger.log("createTitleCommando:");
        Logger.log(commandoPath);
    }   

    private createRequirementMappingDescription(injectionMappings: TInjectionMapping[], state: TInjectorState, req: TRequirement)
    {
        const commandoId: string = `reqs${req.id}description`;
        const commandoPath: string[] =  ["reqs", req.id, "description"];
        const semanticPath: string[] =  ["Eisen", req.code, "Beschrijving"];
        
        injectionMappings.push({
            commando: {
                commandoId: commandoId,
                commandoPath: commandoPath,
                semanticPath: semanticPath
            },
            function: this.functions.replaceCommandoWithString,
            state: state,
            args: 
            [
                req.description
            ]
        });

        Logger.log("createRequirementCommando:");
        Logger.log(commandoPath);
    }
}