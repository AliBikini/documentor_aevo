import { TDocplateCreate, TDocplateUpdate, TDocplate } from "../entities/docplate";

export interface IRepositoryTemplateDoc
{
    get(id: string): Promise<TDocplate>
    getAll(): Promise<TDocplate[]>
    create(templateDocCreate: TDocplateCreate): Promise<TDocplate>
    update(templateDocUpdate: TDocplateUpdate): Promise<TDocplate | undefined>
    delete(id: string): Promise<boolean>
}