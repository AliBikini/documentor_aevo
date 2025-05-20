import { FileChild } from "docx";
import { TDocplate, TDocplateModule, TDocplateData, TDocplateGenerate } from "../../../../../documentor-core/documentor-core";

export abstract class GeneratorModule
{
    protected docplateModule: TDocplateModule;
    protected docplateGenerate: TDocplateGenerate;
    protected generated: FileChild[];

    constructor(docplateModule: TDocplateModule, docplateDataGenerate: TDocplateGenerate)
    {
        this.docplateModule = docplateModule;
        this.docplateGenerate = docplateDataGenerate;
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