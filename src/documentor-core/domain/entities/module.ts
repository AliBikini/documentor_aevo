export class Module implements TModule
{
    private _id : string = "";
    private _name : string = "defaultName";
    private _description : string = "defaultDescription";
    private _uid: string;

    constructor(_id: string, name: string, description: string, uid: string)
    {
        this._id = _id;
        this._name = name;
        this._description = description;
        this._uid = uid;
    }

    public get id() : string {
        return this._id;
    }

    public get name() : string {
        return this._name;
    }
    public set name(v : string) {
        this._name = v;
    }

    public get description() : string {
        return this._description;
    }
    public set description(v : string) {
        this._description = v;
    }

    public get uid() : string {
        return this._uid;
    }
    public set uid(v : string) {
        this._uid = v;
    }
}

export type TModule = {
    id: string;
    name: string;
    description: string;
    uid: string;
}

export type TModuleCreate = {
    name: string;
    description: string;
    uid: string;
}

export type TModuleUpdate = {
    idModule: string;
    name: string;
    description: string;
    uid: string;
}