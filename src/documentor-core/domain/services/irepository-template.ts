import { DtoTemplateCreate, DtoTemplateUpdate, Template } from "../entities/template";

export interface IRepositoryTemplate
{
    get(id: string): Promise<Template>
    getAll(): Promise<Template[]>
    create(templateCreate: DtoTemplateCreate): Promise<Template>
    update(templateUpdate: DtoTemplateUpdate): Promise<Template | undefined>
    delete(id: string): Promise<boolean>
}