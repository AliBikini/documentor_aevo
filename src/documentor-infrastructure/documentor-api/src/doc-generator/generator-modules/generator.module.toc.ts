import { FileChild, Paragraph, TableOfContents } from "docx";
import { GeneratorModule } from "./generator.module";

export class GeneratorModuleTOC extends GeneratorModule
{
    public getOrderInitialize(): number 
    {
        return 0;
    }

    public getOrderGenerate(): number 
    {
        return 1;
    }
    
    public async initialize(): Promise<void> 
    {
        
    }

    public async generate(): Promise<FileChild[]> 
    {
        let paragraph1 : Paragraph = new Paragraph({
            heading: "Heading1",
            text: "Inhoudsopgave",
            pageBreakBefore: true
        })

        let toc : TableOfContents = new TableOfContents("Inhoudsopgave", {
            hyperlink: true,
            headingStyleRange: "1-5",
            captionLabel: "Test"
        })

        let paragraph2 : Paragraph = new Paragraph({
            pageBreakBefore: true
        })

        this.generated = [paragraph1, toc, paragraph2];
        return this.generated;
    }
}