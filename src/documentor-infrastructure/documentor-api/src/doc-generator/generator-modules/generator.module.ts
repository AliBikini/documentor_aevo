import { FileChild } from "docx";
import { TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";
import { HtmlToGeneratorModuleService } from "../html.to.generator.module.service";

export abstract class GeneratorModule
{
    protected docplateModule: TDocplateModule;
    protected docplate: TDocplate

    constructor(docplateModule: TDocplateModule, docplate: TDocplate)
    {
        this.docplateModule = docplateModule;
        this.docplate = docplate;
    }

    async getFileChildren() : Promise<FileChild[]>
    {
        return await this.createFileChildren();
    }

    protected abstract createFileChildren(): Promise<FileChild[]>
}