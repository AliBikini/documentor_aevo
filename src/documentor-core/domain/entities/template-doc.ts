import { Project } from "./project";
import { Template } from "./template"
import { TemplateDocModule } from "./template-doc-module"

export class TemplateDoc
{
    _id: string = "";
    template!: Template;
    name: string = "defaultName";
    docModules: TemplateDocModule[] = [];
    project!: Project;

    constructor(_id : string, project: Project, template: Template, name: string, docModules: TemplateDocModule[] = [])
    {
        this._id = _id;
        this.project = project;
        this.template = template;
        this.name = name;
        this.docModules = docModules;
    }

    setModules(docModules: TemplateDocModule[])
    {
        this.docModules = docModules;
    }
}

export type DtoTemplateDocCreate = {
    project: Project;
    template: Template;
    name: string;
    docModules: TemplateDocModule[];
}

export type DtoTemplateDocUpdate = {
    name: string;
    docModules: TemplateDocModule[];
}