import { Module as ModuleNestjs } from "@nestjs/common";
import { TModuleCreate, TModuleUpdate, TModule } from "../../../../documentor-core/documentor-core";

export interface IModuleService
{
    create(moduleCreate: TModuleCreate ): Promise<TModule | undefined>
    getAll(): Promise<TModule[]>
    get(id: string): Promise<TModule | undefined>
    update(moduleUpdate: TModuleUpdate) : Promise<TModule | undefined>
    delete(id: string) : Promise<boolean>
}