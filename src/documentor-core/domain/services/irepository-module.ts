import { DtoModuleCreate, DtoModuleUpdate, Module } from "../entities/module"

export interface IRepositoryModule
{
    get(id: string): Promise<Module>
    getAll(): Promise<Module[]>
    create(moduleCreate: DtoModuleCreate): Promise<Module>
    update(moduleUpdate: DtoModuleUpdate): Promise<Module | undefined>
    delete(id: string): Promise<boolean>
}