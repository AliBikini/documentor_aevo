import { Project } from "./project";
import { Template } from "./template"
import { TemplateDocModule } from "./template-doc-module"
import { TemplateDocRevision } from "./template-doc-revision";

export class TemplateDoc
{
    private _id: string = "";
    private _template!: Template;
    private _project!: Project;
    private _name: string = "defaultName";
    private _docModules: TemplateDocModule[] = [];

    constructor(id : string, project: Project, template: Template, name: string, docModules: TemplateDocModule[] = [])
    {
        this._id = id;
        this._project = project;
        this._template = template;
        this._name = name;
        this._docModules = docModules;
    }
    
    public get id() : string {
        return this._id;
    }

    public get template() : Template {
        return this._template;
    }
    public set template(v : Template) {
        this._template = v;
    }

    public get project() : Project {
        return this._project;
    }
    public set project(v : Project) {
        this._project = v;
    }

    public get name() : string {
        return this._name;
    }
    public set name(v : string) {
        this._name = v;
    }

    public get docModules() : TemplateDocModule[] {
        return this._docModules;
    }
    public set docModules(v : TemplateDocModule[]) {
        this._docModules = v;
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