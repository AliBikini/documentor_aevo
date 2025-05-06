import { TDocplate } from "../../../../documentor-core/documentor-core";
import { IRequirementService } from "src/requirement-data/irequirement.service";
import { Inject, Injectable, Logger } from "@nestjs/common";
import { InjectionMappingStrategy as InjectionMappingStrategy } from "./injection-mapping-strategies/injection.mapping.strategy";
import { InjectionMappingStrategyRequirements as InjectionMappingStrategyRequirements } from "./injection-mapping-strategies/injection.mapping.strategy.requirements";

@Injectable()
export class InjectorService
{
    private docplate: TDocplate;
    private injectionMappings: TInjectionMapping[] = [];
    private charsCommandoOpen = '{{';
    private charCommandoClose = '}}';

    private state: TInjectorState;

    private injectionMappingStrategies: InjectionMappingStrategy[] = [];

    constructor (@Inject('IRequirementService')requirementService: IRequirementService)
    {
        this.injectionMappingStrategies.push(new InjectionMappingStrategyRequirements(requirementService));
    }

    public setDocplate(docplate: TDocplate)
    {
        this.docplate = docplate;
    }

    public async processText(text: string, docplate: TDocplate) : Promise<string>
    {
        this.state = { text: text, docplate: docplate, isCreatedMappings: false };

        if (!this.state.isCreatedMappings)
        {
            this.injectionMappings = [];
            await this.handleInjectionMappingStrategies();
            this.state.isCreatedMappings = true;
        }

        const commandosText = this.getCommandosInText(this.state.text);
        await this.handleCommandosText(commandosText);

        return this.state.text;
    }

    public async updateInjectionMappings()
    {
        this.injectionMappings = [];
        await this.handleInjectionMappingStrategies();
        Logger.log("InjectionMappings: ");
        Logger.log(this.injectionMappings);
    }

    private async handleInjectionMappingStrategies()
    {
        for (let index = 0; index < this.injectionMappingStrategies.length; index++) 
        {
            const element = this.injectionMappingStrategies[index];
            await element.createMappings(this.injectionMappings, this.state);
        }
    }

    private getCommandosInText(text: string) : TTextCommando[]
    {
        let isCommando = false;

        let indexStart: number = -1;
        let commandoString = '';

        const commandos: TTextCommando[] = [];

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
                    const commandoText = commandoString;
                    const commandoTextFull = this.charsCommandoOpen + commandoString + this.charCommandoClose;
                    const commandoPath: string[] = commandoString.split('.');

                    const commando: TTextCommando = {
                        commandoText: commandoText,
                        commandoTextFull: commandoTextFull,
                        commandoPath: commandoPath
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

    private async handleCommandosText(commandosText: TTextCommando[])
    {
        for (let index = 0; index < commandosText.length; index++) 
        {
            const commandoText = commandosText[index];
            let injectionMapping = this.getInjectionMappingByCommandoId(commandoText.commandoText);

            if (!injectionMapping)
            {
                injectionMapping = this.getInjectionMappingByCommandoPath(commandoText.commandoPath);

                if (!injectionMapping)
                {
                    Logger.error("Could not find function mapping with commandoPath: " + commandoText.commandoPath);
                    continue;
                }
            }

            await injectionMapping.function(injectionMapping, commandoText);
        }
    }

    public getInjectionMappingByCommandoPath(commandoPath: string[]) : TInjectionMapping | undefined
    {
        for (let iInjectionMapping = 0; iInjectionMapping < this.injectionMappings.length; iInjectionMapping++) 
        {
            const injectionMapping = this.injectionMappings[iInjectionMapping];

            if (injectionMapping.commando.commandoPath.length != commandoPath.length)
            {
                continue;
            }

            let isFound: boolean = true;

            for (let iInjectionMappingPathPart = 0; iInjectionMappingPathPart < injectionMapping.commando.commandoPath.length; iInjectionMappingPathPart++) 
            {
                const injectionMappingPathPart: string = injectionMapping.commando.commandoPath[iInjectionMappingPathPart];
                const commandoPathPart: string = commandoPath[iInjectionMappingPathPart]

                if (injectionMappingPathPart != commandoPathPart)
                {
                    isFound = false;
                    break;
                }
            }
            
            if (isFound)
            {
                return injectionMapping;
            }
        }

        return undefined;
    }

    public getInjectionMappings(): TInjectionMapping[]
    {
        return this.injectionMappings;
    }

    public getInjectionMappingByCommandoId(id: string) : TInjectionMapping | undefined
    {
        for (let index = 0; index < this.injectionMappings.length; index++) 
        {
            const injectionMapping = this.injectionMappings[index];
            
            if (injectionMapping.commando.commandoId == id)
            {
                return injectionMapping;
            }
        }

        return undefined;
    }

    public getCharsCommandoOpen(): string
    {
        return this.charsCommandoOpen;
    }

    public getCharsCommandoClose(): string
    {
        return this.charCommandoClose;
    }
}

export class InjectorFunctions
{
    public replaceCommandoWithString(injectionMapping: TInjectionMapping, commando: TTextCommando)
    {
        injectionMapping.state.text = injectionMapping.state.text.replace(commando.commandoTextFull, injectionMapping.args[0]);
    }
}

export type TTextCommando = 
{
    commandoText: string;
    commandoTextFull: string;
    commandoPath: string[];
}

export type TInjectionMapping = 
{
    commando: TInjectionCommando;
    function: Function;
    state: TInjectorState;
    args: any[];
}

export type TInjectionCommando = 
{
    commandoId: string;
    commandoPath: string[];
    semanticPath: string[];
}

export type TInjectorState = 
{
    text: string;
    docplate: TDocplate;
    isCreatedMappings: boolean;
}