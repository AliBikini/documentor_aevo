import { Bookmark, FileChild, IRunOptions, Paragraph, ParagraphChild, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateData, TDocplateGenerate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { TextPreparerService, TTextSlice } from "../text-preparer/text.preparer.service";
import { TextCommandoService } from "src/text-commando/text.commando.service";
import { Logger } from "@nestjs/common";

export class GeneratorModuleAlinea extends GeneratorModule
{
    private 
    private text: string;
    private textSlices: TTextSlice[];

    constructor(docplateModule: TDocplateModule, docplateGenerate: TDocplateGenerate, private textPreparerService: TextPreparerService)
    {
        super(docplateModule, docplateGenerate);
    }

    public getOrderInitialize(): number {
        return 0;
    }

    public getOrderGenerate(): number {
        return 0;
    }

    public async initialize(): Promise<void> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);
        const text : string = docModule.getValue<string>("text");
        this.textSlices = await this.textPreparerService.sliceAndPrepareText(text, true);
    }

    public async generate(): Promise<FileChild[]> 
    {
        Logger.debug("gen alinea");
        const childs: ParagraphChild[] = await this.textPreparerService.textSlicesToParagraphChilds(this.textSlices);
        Logger.debug("gen alinea done");

        let paragraph : Paragraph = new Paragraph({children: [
            ...childs,
            new TextRun({
                break: 1
            })
        ]});

        this.generated = [paragraph];
        return this.generated;
    }
}