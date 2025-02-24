import { Requirement, TRequirement } from "./requirement";

export class Project implements TProject
{
    private _id: string;
    private _name: string;
    private _employer: string;
    private _requirements: Requirement[];

    constructor(id: string, name: string, employer: string, requirements: Requirement[])
    {
        this._id = id;
        this._name = name;
        this._employer = employer;
        this._requirements = requirements;
    }

    public get id() : string 
    {
        return this._id;
    }

    
    public get name() : string {
        return this._name;
    }
    public set name(name : string) {
        this._name = name;
    }
    
    public get employer() : string {
        return this._employer;
    }
    public set employer(employer : string) {
        this._employer = employer;
    }

    public get requirements() : Requirement[] {
        return this._requirements;
    }
    public set requirements(requirements : Requirement[]) {
        this._requirements = requirements;
    }
}

export type TProject = 
{
    id: string;
    name: string;
    employer: string;
    requirements: TRequirement[];
}

export type TProjectCreate = 
{
    name: string;
    employer: string;
    requirements: TRequirement;
}

export type TProjectUpdate = 
{
    name: string;
    employer: string;
    requirements: TRequirement;
}