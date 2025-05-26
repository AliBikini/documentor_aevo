import { FileChild, PageBreak, Paragraph } from "docx";
import { GeneratorModule } from "./generator.module";

export class GeneratorModulePageBreak extends GeneratorModule
{
    public getOrderInitialize(): number {
        return 0;
    }
    public getOrderGenerate(): number {
        return 0;
    }
    public async initialize(): Promise<void> {
        
    }
    public async generate(): Promise<FileChild[]> {
        this.generated = [new Paragraph({pageBreakBefore: true})];
        return this.generated;
    }
}