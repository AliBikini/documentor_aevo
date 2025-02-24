import { FileChild } from "docx";
import { TemplateDoc, TemplateDocModule, TTemplateDoc, TTemplateDocModule } from "../../../../../documentor-core/documentor-core";

export abstract class GeneratorModule
{
    protected templateDocModule: TTemplateDocModule;
    protected templateDoc: TTemplateDoc

    constructor(templateDocModule: TTemplateDocModule, templateDoc: TTemplateDoc)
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