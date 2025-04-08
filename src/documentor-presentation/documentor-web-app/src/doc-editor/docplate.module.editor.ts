import { TDocplateModule, TModule } from "../../../../documentor-core/documentor-core";
import { DocModuleComponentBase, DocModuleComponentDataValue } from "./doc-modules/doc-module-component-base";

export class DocplateModuleEditor
{
    public docplateModule: TDocplateModule;
    public docplateModuleEditorParent: DocplateModuleEditor | undefined;
    public module: TModule;

    private _isSetToDelete : boolean;
    private _isNewlyAdded : boolean;
    private _docModuleComponent : DocModuleComponentBase | undefined;
    private _positionOriginal : number;

    constructor(docplateModule: TDocplateModule, docplateModuleEditorParent: DocplateModuleEditor | undefined, module: TModule)
    {
        this.docplateModule = docplateModule;
        this.docplateModuleEditorParent = docplateModuleEditorParent;
        this.module = module;
        this._isSetToDelete = false;
        this._isNewlyAdded = false;

        if (this.docplateModule.moduleData?.values.length == 0)
        {
            this._isNewlyAdded = true;
        }

        this._positionOriginal = docplateModule.position;
    }
    
    public get isNewlyAdded() : boolean 
    {
        return this._isNewlyAdded;
    }

    public set isNewlyAdded(v: boolean)
    {
        this._isNewlyAdded = v;
    }

    public get isEdited() : boolean 
    {
        if (!this._docModuleComponent)
        {
            return false;
        }

        return this._docModuleComponent!.isEdited;
    }

    public get docModuleComponent() : DocModuleComponentBase | undefined {
        return this._docModuleComponent;
    }
    public set docModuleComponent(v : DocModuleComponentBase | undefined) {
        this._docModuleComponent = v;
    }
    
    public get isSetToDelete() : boolean {
        return this._isSetToDelete;
    }
    public set isSetToDelete(v : boolean) {
        this._isSetToDelete = v;
    }

    public get positionOriginal() : number {
        return this._positionOriginal;
    }

    public get positionCurrent() : number {
        return this.docplateModule.position;
    }

    public get isPositionChanged(): boolean
    {
        if (this.positionOriginal != this.positionCurrent)
        {
            return true;
        }

        return false;
    }
}