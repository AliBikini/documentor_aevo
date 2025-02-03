import { FileChild } from "docx";
import { TemplateDocModule } from "../../../../../documentor-core/documentor-core";

export abstract class GeneratorModule
{
    protected templateDocModule: TemplateDocModule;

    constructor(templateDocModule: TemplateDocModule)
    {
        this.templateDocModule = templateDocModule;
    }

    async getFileChildren() : Promise<FileChild[]>
    {
        return await this.createFileChildren();
    }

    protected abstract createFileChildren(): Promise<FileChild[]>
}