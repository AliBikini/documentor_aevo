import { FileChild } from "docx";
import { TDocplate, TDocplateModule, TDocplateData, TDocplateGenerate, TDocplateCommando } from "../../../../../documentor-core/documentor-core";
import { TCommando, TCommandoText, TextCommandoService } from "src/text-commando/text.commando.service";
import { Logger } from "@nestjs/common";

export abstract class GeneratorModule
{
    protected docplateModule: TDocplateModule;
    protected docplateGenerate: TDocplateGenerate;
    protected textCommandoService: TextCommandoService;

    protected generated: FileChild[];
    private commandosInModules: TDocplateCommando[];

    constructor(docplateModule: TDocplateModule, docplateDataGenerate: TDocplateGenerate, textCommandoService: TextCommandoService)
    {
        this.docplateModule = docplateModule;
        this.docplateGenerate = docplateDataGenerate;
        this.textCommandoService = textCommandoService;

        this.commandosInModules = [];
    }

    public abstract getOrderInitialize(): number
    public abstract getOrderGenerate(): number
    public abstract initialize(): Promise<void>;
    public abstract generate(): Promise<FileChild[]>

    public getGenerated()
    {
        return this.generated;
    }

    public getCommandosInModule()
    {
        return this.commandosInModules;
    }

    protected async createCommandosInModule(text: string)
    {
        const commandosInText = await this.textCommandoService.getCommandosInText(text);
        Logger.log('create commandos in module:');
        Logger.log(commandosInText);

        for (let iCommandosInText = 0; iCommandosInText < commandosInText.length; iCommandosInText++) 
        {
            const element = commandosInText[iCommandosInText];
            
            this.commandosInModules.push({
                commandoId: element.commandoText,
                commandoPath: element.commandoPath
            })
        }
    }
}