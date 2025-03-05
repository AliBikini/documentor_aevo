import { FileChild, IRunOptions, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";
import { DocplateModule } from "../../../../../documentor-core/documentor-core";
import { GeneratorModuleText } from "./generator.module.text";



export class GeneratorModuleAlinea extends GeneratorModule
{
    override async createFileChildren(): Promise<FileChild[]>
    {
        const docModule: DocplateModule = new DocplateModule(this.docplateModule);

        let alineaTexts : GeneratorModuleText[] = docModule.getValues<GeneratorModuleText>("text");

        let textRuns : TextRun[] = [];

        alineaTexts.forEach(element => {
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