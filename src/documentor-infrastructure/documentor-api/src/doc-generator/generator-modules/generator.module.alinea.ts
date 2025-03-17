import { FileChild, IRunOptions, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule } from "../../../../../documentor-core/documentor-core";
import { TGeneratorModuleText } from "./generator.module.text";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";
import { Logger } from "@nestjs/common";

export class GeneratorModuleAlinea extends GeneratorModule
{
    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let text : string = docModule.getValue<string>("text");

        const htmlToGeneratorModuleService = new HtmlToGeneratorModuleService();
        const moduleTexts = htmlToGeneratorModuleService.getGeneratorModuleTextsFromHTML(text);

        let textRuns : TextRun[] = [];

        moduleTexts.forEach(element => {
            textRuns.push(new TextRun({
                text : element.text,
                bold : element.isBold,
                italics : element.isItalics,
                break : element.break,
            }));
        });

        let paragraph : Paragraph = new Paragraph({children: [
            ...textRuns,
            new TextRun({
                break: 1
            })
        ]});
        return [paragraph];
    }
}