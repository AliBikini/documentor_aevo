import { firstValueFrom } from "rxjs";
import { TDocplate, TProject, TRequirement } from "../../../../../documentor-core/documentor-core";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { TGeneratorModuleText } from "../generator-modules/generator.module.text";
import { IProjectService } from "src/project-data/iproject.service";
import { Inject, Injectable, Logger } from "@nestjs/common";
import { FunctionMappingStrategy } from "./function.mapping.strategy";
import { FunctionMappingStrategyRequirements } from "./function.mapping.strategy.requirements";

@Injectable()
export class TextInjectionService
{
    private functionMappings: TFunctionMapping[] = [];
    private charsCommandoOpen = '{{';
    private charCommandoClose = '}}';

    private state: TTextInjectionState;

    private functionMappingStrategies: FunctionMappingStrategy[] = [];

    constructor (@Inject('IRequirementService')private requirementService: IRequirementService)
    {
        this.functionMappingStrategies.push(new FunctionMappingStrategyRequirements(requirementService));
    }

    public async handleInjections(text: string, docplate: TDocplate) : Promise<string>
    {
        this.state = { text: text, docplate: docplate, isCreatedMappings: false };

        if (!this.state.isCreatedMappings)
        {
            this.functionMappings = [];
            await this.handleFunctionMappingStrategies();
            this.state.isCreatedMappings = true;
        }

        const commandos = this.getInjectionCommandos(this.state.text);
        await this.handleCommandos(commandos);

        return this.state.text;
    }

    private async handleFunctionMappingStrategies()
    {
        for (let index = 0; index < this.functionMappingStrategies.length; index++) 
        {
            const element = this.functionMappingStrategies[index];
            await element.createMappings(this.functionMappings, this.state);
        }
    }

    private getInjectionCommandos(text: string) : TCommando[]
    {
        let isCommando = false;

        let indexStart: number = -1;
        let commandoString = '';

        const commandos: TCommando[] = [];

        for (let index = 0; index < text.length; index++) 
        {
            if (index + 1 >= text.length)
            {
                break;
            }

            const element = text[index];
            const elementNext = text[index + 1];
            
            if (isCommando)
            {
                if (element == this.charCommandoClose[0] && elementNext == this.charCommandoClose[1])
                {
                    const commandoFull = this.charsCommandoOpen + commandoString + this.charCommandoClose;
                    //const commandoKey = commandoString.replace(/\s/g, "");
                    const commandoPath: string[] = commandoString.split('.');

                    Logger.log("commandstring: " + commandoFull);

                    const commando: TCommando = {
                        commandoPath: commandoPath,
                        commandoFull: commandoFull
                    };

                    commandos.push(commando);

                    isCommando = false;
                    commandoString = '';
                    indexStart = -1;
                }
                else
                {
                    commandoString += element;
                }
            }
            else
            {
                if (element == this.charsCommandoOpen[0] && elementNext == this.charsCommandoOpen[1])
                {
                    isCommando = true;
                    index++;
                    indexStart = index;
                }
            }
        }

        return commandos;
    }

    private async handleCommandos(commandos: TCommando[])
    {
        for (let index = 0; index < commandos.length; index++) 
        {
            const commando = commandos[index];
            const functionMapping = this.getFunctionMapping(commando.commandoPath)

            if (!functionMapping)
            {
                Logger.error("Could not find function mapping with commandoPath: " + commando.commandoPath);
                continue;
            }

            await functionMapping.function(functionMapping, commando);
        }
    }

    private getFunctionMapping(commandoPath: string[]) : TFunctionMapping | undefined
    {
        for (let iFunctionMapping = 0; iFunctionMapping < this.functionMappings.length; iFunctionMapping++) 
        {
            const functionMapping = this.functionMappings[iFunctionMapping];

            if (functionMapping.commandoPath.length != commandoPath.length)
            {
                continue;
            }

            let isFound: boolean = true;

            for (let iFunctionMappingPathPart = 0; iFunctionMappingPathPart < functionMapping.commandoPath.length; iFunctionMappingPathPart++) 
            {
                const functionMappingPathPart: string = functionMapping.commandoPath[iFunctionMappingPathPart];
                const commandoPathPart: string = commandoPath[iFunctionMappingPathPart]

                if (functionMappingPathPart != commandoPathPart)
                {
                    isFound = false;
                    break;
                }
            }
            
            if (isFound)
            {
                return functionMapping;
            }
        }

        return undefined;
    }

    public getFunctionMappings(): TFunctionMapping[]
    {
        return this.functionMappings;
    }
}

export type TCommando = 
{
    commandoPath: string[];
    commandoFull: string;
}

export type TFunctionMapping = 
{
    commandoPath: string[];
    semanticPath: string[];
    function: Function;
    state: TTextInjectionState;
    args: any[];
}

export type TTextInjectionState = 
{
    text: string;
    docplate: TDocplate;
    isCreatedMappings: boolean;
}