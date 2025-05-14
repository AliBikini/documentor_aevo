import { Bookmark, FileChild, IRunOptions, Paragraph, ParagraphChild, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { TextPreparerService, TTextSlice } from "../text-preparer/text.preparer.service";
import { TextCommandoService } from "src/text-commando/text.commando.service";
import { Logger } from "@nestjs/common";

export class GeneratorModuleAlinea extends GeneratorModule
{
    private text: string;
    private textSlices: TTextSlice[];

    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private textPreparerService: TextPreparerService)
    {
        super(docplateModule, docplate);
    }

    public getOrderInitialize(): number {
        return 0;
    }

    public async initialize(): Promise<void> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);
        const text : string = docModule.getValue<string>("text");
        this.textSlices = await this.textPreparerService.sliceAndPrepareText(text, true);
        Logger.debug('Text: ' + text);
        Logger.debug('textSlices: ');
        Logger.debug(this.textSlices);
    }

    public async generate(): Promise<FileChild[]> 
    {
        const childs: ParagraphChild[] = await this.textPreparerService.textSlicesToParagraphChilds(this.textSlices);

        let paragraph : Paragraph = new Paragraph({children: [
            ...childs,
            new TextRun({
                break: 1
            })
        ]});

        return [paragraph];
    }
}