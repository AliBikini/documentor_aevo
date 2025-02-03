import { Template } from "./template"
import { TemplateDocModule } from "./template-doc-module"

export class TemplateDoc
{
    _id: string = "";
    template!: Template ;
    name: string = "defaultName";
    modules: TemplateDocModule[] = [];

    constructor(_id : string, template: Template, name: string, modules: TemplateDocModule[] = [])
    {
        this._id = _id;
        this.template = template;
        this.name = name;
        this.modules = modules;
    }

    setModules(modules: TemplateDocModule[])
    {
        this.modules = modules;
    }
}