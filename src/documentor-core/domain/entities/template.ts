import { TemplateModule } from "./template-module";

export class Template
{
    _id: string = "";
    name: string = "defaultName";
    modules: TemplateModule[] = [];

    constructor(_id : string, name : string, modules : TemplateModule[])
    {
        this._id = _id;
        this.name = name;
        this.modules = modules;
    }
}

export type DtoTemplateCreate = {
    name: string;
    modules: TemplateModule[];
}

export type DtoTemplateUpdate = {
    name: string;
    modules: TemplateModule[];
}

export type DtoTemplateDelete = {
    idTemplate: string;
}