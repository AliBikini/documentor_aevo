import { firstValueFrom } from "rxjs";
import { TRequirement } from "../../../../../../documentor-core/documentor-core";
import { RequirementService } from "../../../services/requirement/requirement.service";
import { TextAreaComponent } from "./text-area.component";

export class TextInjectionHandler
{
    private commandoFunctionMap: { [command: string]: Function } = {};
    private content: string = '';

    constructor (private textAreaComponent: TextAreaComponent, private requirementService: RequirementService)
    {
        textAreaComponent.editorContentUpdated.subscribe((result) => {
            this.content = result.getContent();
            this.getInjectionCommandos();
        });
    }

    private createMappings()
    {
        this.commandoFunctionMap = 
        {
            eisTitel: this.getRequirementTitle
        }
    }

    private getInjectionCommandos()
    {
        const charsCommandoOpen = '!#';
        const charCommandoClose = ' ';

        let isCommando = false;

        let indexStart: number = -1;
        let commandoString = '';

        const commandos: TTextInjectionCommando[] = [];

        for (let index = 0; index < this.content.length; index++) 
        {
            if (index + 1 >= this.content.length)
            {
                break;
            }

            const element = this.content[index];
            
            if (isCommando)
            {
                if (element == charCommandoClose)
                {
                    const commando: TTextInjectionCommando = {
                        commando: commandoString,
                        indexStart: indexStart,
                        indexStop: index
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
                if (element == charsCommandoOpen[0])
                {
                    if (this.content[index + 1] == charsCommandoOpen[1])
                    {
                        isCommando = true;
                        index++;
                        indexStart = index;
                    }
                }
            }
        }

        this.handleCommandos(commandos);
    }

    private async handleCommandos(commandos: TTextInjectionCommando[])
    {

    }

    private async getRequirementTitle(code: string) : Promise<string>
    {
        const reqResult = await this.getRequirement(code);

        if (reqResult)
        {
            return reqResult.title;
        }

        return 'EIS_NIET_GEVONDEN';
    }

    private async getRequirement(code: string): Promise<TRequirement | undefined>
    {
        const result = await firstValueFrom(this.requirementService.getAll());
        return undefined;
    }
}

export type TTextInjectionCommando = 
{
    commando: string;
    indexStart: number;
    indexStop: number;
}