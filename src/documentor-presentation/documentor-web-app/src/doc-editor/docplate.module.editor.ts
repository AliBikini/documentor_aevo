import { Observable, Subject } from "rxjs";
import { TDocplateModule } from "../../../../documentor-core/documentor-core";
import { DocModuleComponentBase, DocModuleComponentDataValue } from "./doc-modules/doc-module-component-base";

export class DocplateModuleEditor
{
    public docplateModule: TDocplateModule;
    public docplateModuleEditorParent: DocplateModuleEditor | undefined;

    private _isSetToDelete : boolean;
    private _isNewlyAdded : boolean;
    private _docModuleComponent : DocModuleComponentBase | undefined;
    private _positionOriginal : number;

    private _isEditable: boolean = false;
    private _isDeletable: boolean = false;
    private _isMovable: boolean = false;
    
    private docModuleComponentSetSubject: Subject<DocModuleComponentBase | undefined> = new Subject<DocModuleComponentBase | undefined>();
    public docModuleComponentSet$: Observable<DocModuleComponentBase | undefined> = this.docModuleComponentSetSubject.asObservable();

    constructor(docplateModule: TDocplateModule, docplateModuleEditorParent: DocplateModuleEditor | undefined)
    {
        this.docplateModule = docplateModule;
        this.docplateModuleEditorParent = docplateModuleEditorParent;
        this._isSetToDelete = false;
        this._isNewlyAdded = false;

        // if (this.docplateModule.moduleData?.values.length == 0)
        // {
        //     this._isNewlyAdded = true;
        // }

        this._positionOriginal = docplateModule.position;
        
        if (docplateModule.moduleTemplateData != undefined)
        {
            this._isEditable = docplateModule.moduleTemplateData!.isEditable;
            this._isDeletable = docplateModule.moduleTemplateData!.isDeletable;
            this._isMovable = docplateModule.moduleTemplateData!.isMovable;
        }
        else
        {
            this._isEditable = true;
            this._isDeletable = true;
            this._isMovable = true;
        }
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

    public get isEditable() : boolean
    {
        return this._isEditable;
    }

    public get isDeletable() : boolean
    {
        return this._isDeletable;
    }

    public get isMovable() : boolean
    {
        return this._isDeletable;
    }

    public get docModuleComponent() : DocModuleComponentBase | undefined {
        return this._docModuleComponent;
    }
    public set docModuleComponent(v : DocModuleComponentBase | undefined) {
        this._docModuleComponent = v;
        this.docModuleComponentSetSubject.next(v);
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