import { TDocplateCreate, TDocplateUpdate, TDocplate, TDocplateCreateBasedOnTemplate } from "../entities/docplate";

export interface IRepositoryDocplate
{
    get(id: string): Promise<TDocplate>
    getAll(): Promise<TDocplate[]>
    create(docplateCreate: TDocplateCreate): Promise<TDocplate>
    createBasedOnTemplate(docplateCreate: TDocplateCreateBasedOnTemplate): Promise<TDocplate>
    update(docplateUpdate: TDocplateUpdate): Promise<TDocplate | undefined>
    delete(id: string): Promise<boolean>
}