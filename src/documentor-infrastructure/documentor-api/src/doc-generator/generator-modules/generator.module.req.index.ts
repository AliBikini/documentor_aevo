import { FileChild } from "docx";
import { GeneratorModule } from "./generator.module";

export class GeneratorModuleReqIndex extends GeneratorModule
{
    
    protected createFileChildren(): Promise<FileChild[]> 
    {
        return undefined;
    }
    
}