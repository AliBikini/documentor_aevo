import { FileChild, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateData, TDocplateGenerate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { Logger } from "@nestjs/common";
import { TextCommandoService } from "src/text-commando/text.commando.service";
import { TextPreparerService, TTextSlice } from "../text-preparer/text.preparer.service";

export class GeneratorModuleParagraph extends GeneratorModule
{
    private text: string;
    private headingNumber: number;
    private isPageBreak: boolean;
    private isNumbered: boolean;

    constructor(docplateModule: TDocplateModule, docplateGenerate: TDocplateGenerate, textCommandoService: TextCommandoService, private textPreparerService: TextPreparerService)
    {
        super(docplateModule, docplateGenerate, textCommandoService);
    }

    public getOrderInitialize(): number 
    {
        return 0;
    }

    public getOrderGenerate(): number 
    {
        return 0;
    }
    
    public async initialize(): Promise<void> 
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        const textValue: string = docModule.getValue("text");
        this.text = await this.textPreparerService.getPreparedText(textValue);

        this.headingNumber = docModule.getValue("heading", 1);
        this.isPageBreak = docModule.getValue("isPageBreak", false);
        this.isNumbered = docModule.getValue("isNumbered", true);

        await this.createCommandosInModule(textValue);
    }

    public async generate(): Promise<FileChild[]> 
    {
        let headingCorrected : any = "Heading1";

        if (this.headingNumber != undefined)
        {
            headingCorrected = "Heading" + this.headingNumber;
        }

        let paragraph: Paragraph;

        if (this.isNumbered)
        {
            paragraph = new Paragraph({
                heading: headingCorrected,
                text: this.text,
                numbering: {
                    reference: "general-numbering",
                    level: this.headingNumber - 1,
                },
                pageBreakBefore: this.isPageBreak,
                children: [
                ]
            });
        }
        else
        {
            paragraph = new Paragraph({
                heading: headingCorrected,
                text: this.text,
                pageBreakBefore: this.isPageBreak,
                children: [
                ]
            });
        }

        this.generated = [paragraph];
        return this.generated;
    }
}