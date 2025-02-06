import { Template, DtoTemplateCreate, DtoTemplateUpdate  } from "../../../../documentor-core/documentor-core"

export interface ITemplateService
{
    getAll(): Promise<Template[]>
    get(id: string): Promise<Template | undefined>
    create(templateCreate: DtoTemplateCreate): Promise<Template | undefined>
    update(id: string, templateUpdate: DtoTemplateUpdate): Promise<Template | undefined>
    delete(id: string): Promise<boolean>;
}