import { FileChild, Paragraph, TableOfContents } from "docx";
import { GeneratorModule } from "./generator.module";

export class GeneratorModuleTOC extends GeneratorModule
{
    protected override async createFileChildren(): Promise<FileChild[]> {
        let paragraph1 : Paragraph = new Paragraph({
            heading: "Heading1",
            text: "Inhoudsopgave",
            pageBreakBefore: true
        })

        let toc : TableOfContents = new TableOfContents("Inhoudsopgave", {
            hyperlink: true,
            headingStyleRange: "1-5",
            captionLabel: "Test",
        })

        let paragraph2 : Paragraph = new Paragraph({
            pageBreakBefore: true
        })

        return [paragraph1, toc, paragraph2];
    }
}