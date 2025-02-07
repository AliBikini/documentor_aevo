import { FileChild } from "docx";
import { TemplateDoc, TemplateDocModule } from "../../../../../documentor-core/documentor-core";

export abstract class GeneratorModule
{
    protected templateDocModule: TemplateDocModule;
    protected templateDoc: TemplateDoc

    constructor(templateDocModule: TemplateDocModule, templateDoc: TemplateDoc)
    {
        this.templateDocModule = templateDocModule;
        this.templateDoc = templateDoc;
    }

    async getFileChildren() : Promise<FileChild[]>
    {
        return await this.createFileChildren();
    }

    protected abstract createFileChildren(): Promise<FileChild[]>
}