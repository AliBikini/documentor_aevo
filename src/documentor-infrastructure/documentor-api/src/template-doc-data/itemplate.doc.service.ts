import { TemplateDoc, DtoTemplateDocCreate, DtoTemplateDocUpdate, DtoTemplateDocDelete  } from "../../../../documentor-core/documentor-core"

export interface ITemplateDocService
{
    getAll(): Promise<TemplateDoc[]>
    get(id: string): Promise<TemplateDoc | undefined>
    create(templateCreate: DtoTemplateDocCreate): Promise<TemplateDoc | undefined>
    update(templateUpdate: DtoTemplateDocUpdate): Promise<TemplateDoc | undefined>
    delete(templateDelete: DtoTemplateDocDelete): Promise<boolean>;
}