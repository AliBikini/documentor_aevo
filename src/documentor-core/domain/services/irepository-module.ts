import { TModuleCreate, TModuleUpdate, Module } from "../entities/module"

export interface IRepositoryModule
{
    get(id: string): Promise<Module>
    getAll(): Promise<Module[]>
    create(moduleCreate: TModuleCreate): Promise<Module>
    update(moduleUpdate: TModuleUpdate): Promise<Module | undefined>
    delete(id: string): Promise<boolean>
}