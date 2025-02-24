import { TTemplateDocCreate, TTemplateDocUpdate, TemplateDoc, TTemplateDoc } from "../entities/template-doc";

export interface IRepositoryTemplateDoc
{
    get(id: string): Promise<TTemplateDoc>
    getAll(): Promise<TTemplateDoc[]>
    create(templateDocCreate: TTemplateDocCreate): Promise<TTemplateDoc>
    update(templateDocUpdate: TTemplateDocUpdate): Promise<TTemplateDoc | undefined>
    delete(id: string): Promise<boolean>
}