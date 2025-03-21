import { TDocplateModule, TModule } from "../../../../documentor-core/documentor-core";

export class DocplateModuleEditor
{
    public docplateModule: TDocplateModule;
    public docplateModuleEditorParent: DocplateModuleEditor | undefined;
    public module: TModule;

    constructor(docplateModule: TDocplateModule, docplateModuleEditorParent: DocplateModuleEditor | undefined, module: TModule)
    {
        this.docplateModule = docplateModule;
        this.docplateModuleEditorParent = docplateModuleEditorParent;
        this.module = module;
    }
}