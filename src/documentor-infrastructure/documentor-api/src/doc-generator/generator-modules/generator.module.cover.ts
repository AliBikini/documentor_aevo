import { FileChild, PageBreak, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";

export class GeneratorModuleCover extends GeneratorModule
{
    protected override async createFileChildren(): Promise<FileChild[]> {
        let paragraph: Paragraph = new Paragraph({
            text : this.templateDocModule.templateDoc.name,
            heading: "Title",
            children: [
                new PageBreak()
            ]
        })

        return [paragraph];
    }

}