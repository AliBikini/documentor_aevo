import { FileChild, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { GeneratorModuleText } from "./generator.module.text";
import { TemplateDoc, TemplateDocModule } from "../../../../../documentor-core/documentor-core";
import { Logger } from "@nestjs/common";

export class GeneratorModuleParagraph extends GeneratorModule
{
    constructor(templateDocModule: TemplateDocModule, templateDoc: TemplateDoc)
    {
        super(templateDocModule, templateDoc);
    }

    override async createFileChildren(): Promise<FileChild[]>
    {
        Logger.debug(typeof(this.templateDocModule));
        let text : string | undefined = this.templateDocModule.getValue("text");
        let headingNumber : number | undefined = this.templateDocModule.getValue("heading", 1);
        let isPageBreak : boolean | undefined = this.templateDocModule.getValue("isPageBreak", false);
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