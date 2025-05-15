import { FileChild, PageBreak, Paragraph, TextRun } from "docx";
import { GeneratorModule } from "./generator.module";

export class GeneratorModuleCover extends GeneratorModule
{
    public getOrderInitialize(): number {
        return 0;
    }
    
    public getOrderGenerate(): number {
        return 0;
    }

    public async initialize(): Promise<void> {
        
    }
    public async generate(): Promise<FileChild[]> 
    {
        let paragraph: Paragraph = new Paragraph({
            text : "Temporary Title",
            heading: "Title",
            children: [
                new PageBreak()
            ]
        })

        this.generated = [paragraph];
        return this.generated;
    }
}