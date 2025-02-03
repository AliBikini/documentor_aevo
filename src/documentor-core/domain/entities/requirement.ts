export class Requirement
{
    private _id: string;
    private _idProject: string;
    private _code: string;
    private _title: string;
    private _description: string;
    private _idParent: string | undefined;

    constructor(id: string, idProject: string, code: string, title: string, description: string, idParent?: string)
    {
        this._id = id;
        this._idProject = idProject;
        this._code = code;
        this._title = title;
        this._description = description;
        this._idParent = idParent;
    }
    
    public get id() : string {
        return this._id;
    }

    public get idProject() : string {
        return this._idProject;
    }

    public get code() : string {
        return this._code;
    }
    public set code(code : string) {
        this._code = code;
    }
    
    public get title() : string {
        return this._title;
    }
    public set title(title : string) {
        this._title = title;
    }

    public get description() : string {
        return this._description;
    }
    public set description(description : string) {
        this._description = description;
    }

    public get idParent() : string | undefined{
        return this._idParent;
    }
    public set idParent(idParent : string | undefined) {
        this._idParent = idParent;
    }
}

export type DtoRequirementCreate =
{
    code: string;
    idProject: string;
    title: string;
    description: string;
    idParent: string | undefined;
}

export type DtoRequirementUpdate = 
{
    id: string;
    code: string;
    title: string
    description: string;
    idParent: string | undefined;
}

export type DtoRequirementDelete = 
{
    id: string;
}