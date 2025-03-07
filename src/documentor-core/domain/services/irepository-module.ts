import { TModule, TModuleCreate, TModuleUpdate } from "../entities/module"

export interface IRepositoryModule
{
    get(id: string): Promise<TModule | undefined>
    getAll(): Promise<TModule[]>
    create(moduleCreate: TModuleCreate): Promise<TModule>
    update(moduleUpdate: TModuleUpdate): Promise<TModule | undefined>
    delete(id: string): Promise<boolean>
}