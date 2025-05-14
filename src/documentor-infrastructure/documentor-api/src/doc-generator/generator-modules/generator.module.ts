import { FileChild } from "docx";
import { TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";

export abstract class GeneratorModule
{
    protected docplateModule: TDocplateModule;
    protected docplate: TDocplate

    constructor(docplateModule: TDocplateModule, docplate: TDocplate)
    {
        this.docplateModule = docplateModule;
        this.docplate = docplate;
    }

    public abstract getOrderInitialize(): number
    public abstract initialize(): Promise<void>;
    public abstract generate(): Promise<FileChild[]>
}