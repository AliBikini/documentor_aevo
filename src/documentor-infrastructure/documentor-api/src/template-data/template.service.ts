import { Module as ModuleNestjs } from "@nestjs/common";
import { Template, Module, TemplateModule } from "../../../../documentor-core/documentor-core";
import { ModuleServiceMemory } from "src/module-data/module.service";

export class TemplateServiceMemory
{
    private templates : Template[];

    constructor(private moduleServiceMemory: ModuleServiceMemory)
    {
        this.createMemoryData();
    }

    async createMemoryData()
    {
        this.templates = [
            new Template('0', 'Test Template', [ new TemplateModule(new Module("0", "Test Module", "Description of module (templateservicememory)", '0'), true, true) ])
        ]
    }

    async getAll(): Promise<Template[]>
    {
        return this.templates;
    }

    async get(id: string): Promise<Template>
    {
        this.templates.forEach(element => {
            if (element._id === id)
            {
                return element;
            }
        });

        return null;
    }
}