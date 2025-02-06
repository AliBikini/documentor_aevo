import { Module as ModuleNestjs } from "@nestjs/common";
import { DtoModuleCreate, DtoModuleDelete, DtoModuleUpdate, Module } from "../../../../documentor-core/documentor-core";

export interface IModuleService
{
    create(moduleCreate: DtoModuleCreate ): Promise<Module | undefined>
    getAll(): Promise<Module[]>
    get(id: string): Promise<Module | undefined>
    update(moduleUpdate: DtoModuleUpdate) : Promise<Module | undefined>
    delete(moduleDelete: DtoModuleDelete) : Promise<boolean>
}