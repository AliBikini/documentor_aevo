import { Project } from "./project";
import { Template } from "./template"
import { TemplateDocModule } from "./template-doc-module"
import { TemplateDocRevision } from "./template-doc-revision";

export class TemplateDoc
{
    private _id: string = "";
    private _idProject!: string;
    private _template!: Template;
    private _name: string = "defaultName";
    private _docModules: TemplateDocModule[] = [];

    constructor(id : string, idProject: string, template: Template, name: string, docModules: TemplateDocModule[] = [])
    {
        this._id = id;
        this._idProject = idProject;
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

    public get idProject() : string {
        return this._idProject;
    }
    public set idProject(v : string) {
        this._idProject = v;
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