import { Module as ModuleNestjs } from "@nestjs/common";
import { Module } from "../../../../documentor-core/documentor-core";

export class ModuleServiceMemory
{
    private modules : Module[];

    constructor()
    {
        this.modules = [
            new Module('0', 'Test Module', 'Test description of module.', '0')
        ]
    }

    async getAll(): Promise<Module[]>
    {
        return this.modules;
    }

    async get(id: string): Promise<Module>
    {
        this.modules.forEach(element => {
            if (element._id === id)
            {
                return element;
            }
        });
        
        return null;
    }
}