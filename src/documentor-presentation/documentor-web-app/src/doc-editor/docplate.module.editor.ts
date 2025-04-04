import { TDocplateModule, TModule } from "../../../../documentor-core/documentor-core";
import { DocModuleComponentBase, DocModuleComponentDataValue } from "./doc-modules/doc-module-component-base";

export class DocplateModuleEditor
{
    public docplateModule: TDocplateModule;
    public docplateModuleEditorParent: DocplateModuleEditor | undefined;
    public module: TModule;

    private _isMarkedDeleted : boolean;
    private _docModuleComponent : DocModuleComponentBase | undefined;

    constructor(docplateModule: TDocplateModule, docplateModuleEditorParent: DocplateModuleEditor | undefined, module: TModule)
    {
        this.docplateModule = docplateModule;
        this.docplateModuleEditorParent = docplateModuleEditorParent;
        this.module = module;
        this._isMarkedDeleted = false;
    }
    
    public get isNewlyAdded() : boolean 
    {
        if (this.docplateModule.moduleData?.values.length == 0)
        {
            return true;
        }

        return false;
    }

    public get docModuleComponent() : DocModuleComponentBase | undefined {
        return this._docModuleComponent;
    }
    public set docModuleComponent(v : DocModuleComponentBase | undefined) {
        this._docModuleComponent = v;
    }
    
    public get isMarkedDeleted() : boolean {
        return this._isMarkedDeleted;
    }
    public set isMarkedDeleted(v : boolean) {
        this._isMarkedDeleted = v;
    }
}