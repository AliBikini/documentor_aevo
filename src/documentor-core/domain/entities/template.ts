import { TemplateModule, TTemplateModule } from "./template-module";

export class Template implements TTemplate
{
    private _id: string = "";
    private _name: string = "defaultName";
    private _templateModules: TemplateModule[] = [];

    constructor(id : string, name : string, templateModules : TemplateModule[])
    {
        this._id = id;
        this._name = name;
        this._templateModules = templateModules;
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

    public get templateModules() : TemplateModule[] {
        return this._templateModules;
    }
    public set templateModules(v : TemplateModule[]) {
        this._templateModules = v;
    }
}

export type TTemplate = 
{
    id: string;
    name: string;
    templateModules: TTemplateModule[];
}

export type TTemplateCreate = {
    name: string;
    templateModules: TTemplateModule[];
}

export type TTemplateUpdate = {
    name: string;
    templateModules: TTemplateModule[];
}