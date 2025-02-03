import { FileChild, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { GeneratorModuleText } from "./generator.module.text";
import { TemplateDocModule } from "../../../../../documentor-core/documentor-core";

export class GeneratorModuleParagraph extends GeneratorModule
{
    constructor(templateDocModule: TemplateDocModule)
    {
        super(templateDocModule);
    }

    override async createFileChildren(): Promise<FileChild[]>
    {
        let text : string | undefined = this.templateDocModule.getValue("text");
        let headingNumber : number | undefined = this.templateDocModule.getValue("heading");
        let isPageBreak : boolean | undefined = this.templateDocModule.getValue("isPageBreak");
        let headingCorrected : any = "Heading1";

        if (headingNumber != undefined)
        {
            headingCorrected = "Heading" + headingNumber;
        }

        let paragraph : Paragraph = new Paragraph({
            heading: headingCorrected,
            text: text,
            numbering: {
                reference: "generator-numbering",
                level: headingNumber - 1,
            },
            pageBreakBefore: isPageBreak,
            children: [

            ]
        });

        return [paragraph];
    }
}