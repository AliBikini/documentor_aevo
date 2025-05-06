import { FileChild, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule, TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { Logger } from "@nestjs/common";
import { InjectorService } from "src/injector/injector.service";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";

export class GeneratorModuleParagraph extends GeneratorModule
{
    constructor(docplateModule: TDocplateModule, docplate: TDocplate, private injectorService: InjectorService)
    {
        super(docplateModule, docplate);
    }

    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let text : string | undefined = docModule.getValue("text");
        let headingNumber : number | undefined = docModule.getValue("heading", 1);
        let isPageBreak : boolean | undefined = docModule.getValue("isPageBreak", false);
        let headingCorrected : any = "Heading1";

        if (headingNumber != undefined)
        {
            headingCorrected = "Heading" + headingNumber;
        }

        text = await this.injectorService.processText(text, this.docplate);

        Logger.log(text);

        let paragraph : Paragraph = new Paragraph({
            heading: headingCorrected,
            text: text,
            numbering: {
                reference: "general-numbering",
                level: headingNumber - 1,
            },
            pageBreakBefore: isPageBreak,
            children: [
                
            ]
        });

        return [paragraph];
    }
}