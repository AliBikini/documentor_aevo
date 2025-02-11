import { DtoTemplateDocCreate, DtoTemplateDocUpdate, TemplateDoc } from "../entities/template-doc";

export interface IRepositoryTemplateDoc
{
    get(id: string): Promise<TemplateDoc>
    getAll(): Promise<TemplateDoc[]>
    create(templateDocCreate: DtoTemplateDocCreate): Promise<TemplateDoc>
    update(templateDocUpdate: DtoTemplateDocUpdate): Promise<TemplateDoc | undefined>
    delete(id: string): Promise<boolean>
}