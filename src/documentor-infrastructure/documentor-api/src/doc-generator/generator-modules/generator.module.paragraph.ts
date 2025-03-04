import { FileChild, ImageRun, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { GeneratorModuleText } from "./generator.module.text";
import { TemplateDoc, TemplateDocModule } from "../../../../../documentor-core/documentor-core";
import { Logger } from "@nestjs/common";

export class GeneratorModuleParagraph extends GeneratorModule
{
    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: TemplateDocModule = new TemplateDocModule(this.templateDocModule);

        let text : string | undefined = docModule.getValue("text");
        let headingNumber : number | undefined = docModule.getValue("heading", 1);
        let isPageBreak : boolean | undefined = docModule.getValue("isPageBreak", false);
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
                new Paragraph({
                    
                })
            ]
        });

        return [paragraph];
    }
}