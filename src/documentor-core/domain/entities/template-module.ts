import { Module, TModule } from "./module"

export class TemplateModule implements TTemplateModule
{
    private _idModule!: string;
    private _isEssential: boolean = true;
    private _isEditable: boolean = true;
    private _children: TTemplateModule[];

    constructor (_idModule: string, isEssential: boolean, isEditable: boolean, children: TTemplateModule[])
    {
        this._idModule = _idModule;
        this._isEssential = isEssential;
        this._isEditable = isEditable;
        this._children = children;
    }
    
    public get idModule() : string {
        return this._idModule;
    }
    public set idModule(v : string) {
        this._idModule = v;
    }

    public get isEssential() : boolean {
        return this._isEssential;
    }
    public set isEssential(v : boolean) {
        this._isEssential = v;
    }

    public get isEditable() : boolean {
        return this._isEditable;
    }
    public set isEditable(v : boolean) {
        this._isEditable = v;
    }

    public get children() : TTemplateModule[] {
        return this._children;
    }
    public set children(v : TTemplateModule[]) {
        this._children = v;
    }
}

export type TTemplateModule = {
    idModule: string;
    isEssential: boolean;
    isEditable: boolean;
    children: TTemplateModule[];
}