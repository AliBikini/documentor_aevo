import { TemplateModule } from "./template-module";

export class Template
{
    _id: string = "";
    name: string = "defaultName";
    templateModules: TemplateModule[] = [];

    constructor(_id : string, name : string, templateModules : TemplateModule[])
    {
        this._id = _id;
        this.name = name;
        this.templateModules = templateModules;
    }
}

export type DtoTemplateCreate = {
    name: string;
    templateModules: TemplateModule[];
}

export type DtoTemplateUpdate = {
    name: string;
    templateModules: TemplateModule[];
}