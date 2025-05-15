import { FileChild } from "docx";
import { TDocplate, TDocplateModule } from "../../../../../documentor-core/documentor-core";

export abstract class GeneratorModule
{
    protected docplateModule: TDocplateModule;
    protected docplate: TDocplate
    protected generated: FileChild[];

    constructor(docplateModule: TDocplateModule, docplate: TDocplate)
    {
        this.docplateModule = docplateModule;
        this.docplate = docplate;
    }

    public abstract getOrderInitialize(): number
    public abstract getOrderGenerate(): number
    public abstract initialize(): Promise<void>;
    public abstract generate(): Promise<FileChild[]>

    public getGenerated()
    {
        return this.generated;
    }
}