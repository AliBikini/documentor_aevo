import { firstValueFrom } from "rxjs";
import { TDocplate, TProject, TRequirement } from "../../../../documentor-core/documentor-core";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { TGeneratorModuleText } from "./generator-modules/generator.module.text";
import { IProjectService } from "src/project-data/iproject.service";
import { Inject, Injectable, Logger } from "@nestjs/common";

@Injectable()
export class TextInjectionService
{
    private functionMappings: TCommandoFunctionMapping[] = [];
    private charsCommandoOpen = '{{';
    private charCommandoClose = '}}';

    private state: TTextInjectionState;

    constructor (@Inject('IRequirementService')private requirementService: IRequirementService)
    {}

    public async handleInjections(text: string, docplate: TDocplate) : Promise<string>
    {
        this.state = { text: text, docplate: docplate, isCreatedMappings: false };

        if (!this.state.isCreatedMappings)
        {
            await this.createFunctionMappings();
            this.state.isCreatedMappings = true;
        }

        const commandos = this.getInjectionCommandos(this.state.text);
        Logger.log("commandos:");
        Logger.log(commandos);
        await this.handleCommandos(commandos);

        return this.state.text;
    }

    private async createFunctionMappings()
    {
        this.functionMappings = []

        await this.createRequirementMappings();
    }

    private async createRequirementMappings()
    {
        const reqsProject = await this.requirementService.getAllFromProject(this.state.docplate.idProject);

        for (let index = 0; index < reqsProject.length; index++) 
        {
            const req = reqsProject[index];
            const commandoKey = "eisen." + req.code + ".titel";
            
            this.functionMappings.push({
                commandoKey: commandoKey,
                function: this.injectRequirementTitle,
                state: this.state,
                args: 
                [
                    req
                ]
            });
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
                    const commandoKey = commandoString.replace(/\s/g, "");

                    Logger.log("commandstring: " + commandoFull);

                    const commando: TCommando = {
                        commandoKey: commandoKey,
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
            const functionMapping = this.getFunctionMapping(commando.commandoKey)

            if (!functionMapping)
            {
                Logger.error("Could not find function mapping with commando: " + commando.commandoKey);
                continue;
            }

            await functionMapping.function(functionMapping, commando);
        }
    }

    private getFunctionMapping(commandoKey: string) : TCommandoFunctionMapping | undefined
    {
        for (let index = 0; index < this.functionMappings.length; index++) 
        {
            const element = this.functionMappings[index];
            
            if (element.commandoKey == commandoKey)
            {
                return element;
            }
        }

        return undefined;
    }

    private injectRequirementTitle(functionMapping: TCommandoFunctionMapping, commando: TCommando)
    {
        Logger.log("pow");
        Logger.log(functionMapping);
        const req: TRequirement = functionMapping.args[0];
        functionMapping.state.text = functionMapping.state.text.replace(commando.commandoFull, req.title);
    }
}

export type TCommando = 
{
    commandoKey: string;
    commandoFull: string;
}

export type TCommandoFunctionMapping = 
{
    commandoKey: string;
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