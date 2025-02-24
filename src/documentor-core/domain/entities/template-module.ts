import { Module, TModule } from "./module"

export class TemplateModule implements TTemplateModule
{
    private _module!: Module;
    private _isEssential: boolean = true;
    private _isEditable: boolean = true;

    constructor (module: Module, isEssential: boolean, isEditable: boolean)
    {
        this._module = module;
        this._isEssential = isEssential;
        this._isEditable = isEditable;
    }
    
    public get module() : Module {
        return this._module;
    }
    public set module(v : Module) {
        this._module = v;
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
}

export type TTemplateModule = {
    module: TModule;
    isEssential: boolean;
    isEditable: boolean;
}