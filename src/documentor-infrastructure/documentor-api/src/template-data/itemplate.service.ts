import { Template, DtoTemplateCreate, DtoTemplateDelete, DtoTemplateUpdate  } from "../../../../documentor-core/documentor-core"

export interface ITemplateService
{
    getAll(): Promise<Template[]>
    get(id: string): Promise<Template | undefined>
    getByEmail(email: string): Promise<Template | undefined>
    create(templateCreate: DtoTemplateCreate): Promise<Template | undefined>
    update(templateUpdate: DtoTemplateUpdate): Promise<Template | undefined>
    delete(templateDelete: DtoTemplateDelete): Promise<boolean>;
}