import { Project, TProject } from "./project";

export class Requirement implements TRequirement
{
    private _id: string;
    private _project: Project;
    private _code: string;
    private _title: string;
    private _description: string;
    private _requirementParent: Requirement | undefined;

    constructor(id: string, project: Project, code: string, title: string, description: string, requirementParent?: Requirement)
    {
        this._id = id;
        this._project = project;
        this._code = code;
        this._title = title;
        this._description = description;
        this._requirementParent = requirementParent;
    }
    
    public get id() : string {
        return this._id;
    }

    public get project() : Project {
        return this._project;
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

    public get requirementParent() : Requirement | undefined{
        return this._requirementParent;
    }
    public set requirementParent(requirement : Requirement | undefined) {
        this._requirementParent = requirement;
    }
}

export type TRequirement = 
{
    id: string;
    project: TProject;
    code: string;
    title: string;
    description: string;
    requirementParent: TRequirement | undefined;
}

export type TRequirementCreate =
{
    code: string;
    project: TProject;
    title: string;
    description: string;
    requirementParent: TRequirement | undefined;
}

export type TRequirementUpdate = 
{
    id: string;
    code: string;
    title: string
    description: string;
    requirementParent: TRequirement | undefined;
}