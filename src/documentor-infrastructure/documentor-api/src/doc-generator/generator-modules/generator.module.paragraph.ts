import { FileChild, Paragraph } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule } from "../../../../../documentor-core/documentor-core";

export class GeneratorModuleParagraph extends GeneratorModule
{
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