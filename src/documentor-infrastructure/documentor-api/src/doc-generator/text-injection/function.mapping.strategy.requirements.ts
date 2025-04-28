import { Inject, Logger } from "@nestjs/common";
import { FunctionMappingStrategy } from "./function.mapping.strategy";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { TFunctionMapping, TTextInjectionState } from "./text.injection.service";
import { TRequirement } from "../../../../../documentor-core/documentor-core";

export class FunctionMappingStrategyRequirements extends FunctionMappingStrategy
{
    constructor(private requirementService: IRequirementService)
    {
        super();
    }

    public async createMappings(functionMappings: TFunctionMapping[], state: TTextInjectionState): Promise<void> 
    {
        const reqsProject = await this.requirementService.getAllFromProject(state.docplate.idProject);
        Logger.log("idProj:");
        Logger.log(state.docplate.idProject);

        for (let index = 0; index < reqsProject.length; index++) {
            const element = reqsProject[index];
            this.createRequirementMapping(functionMappings, state, element);
        }
    }
    
    private createRequirementMapping(functionMappings: TFunctionMapping[], state: TTextInjectionState, req: TRequirement)
    {
        this.createRequirementMappingCode(functionMappings, state, req);
        this.createRequirementMappingTitle(functionMappings, state, req);
        this.createRequirementMappingDescription(functionMappings, state, req);
    }

    private createRequirementMappingCode(functionMappings: TFunctionMapping[], state: TTextInjectionState, req: TRequirement)
    {
        const commandoPath: string[] =  ["reqs", req.id, "code"];
        const semanticPath: string[] =  ["Eisen", req.code, "Code"];
        
        functionMappings.push({
            commandoPath: commandoPath,
            semanticPath: semanticPath,
            function: this.functions.replaceCommandoWithString,
            state: state,
            args: 
            [
                req.code
            ]
        });

    }

    private createRequirementMappingTitle(functionMappings: TFunctionMapping[], state: TTextInjectionState, req: TRequirement)
    {
        const commandoPath: string[] =  ["reqs", req.id, "title"];
        const semanticPath: string[] =  ["Eisen", req.code, "Titel"];
        
        functionMappings.push({
            commandoPath: commandoPath,
            semanticPath: semanticPath,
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

    private createRequirementMappingDescription(functionMappings: TFunctionMapping[], state: TTextInjectionState, req: TRequirement)
    {
        const commandoPath: string[] =  ["reqs", req.id, "description"];
        const semanticPath: string[] =  ["Eisen", req.code, "Beschrijving"];
        
        functionMappings.push({
            commandoPath: commandoPath,
            semanticPath: semanticPath,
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