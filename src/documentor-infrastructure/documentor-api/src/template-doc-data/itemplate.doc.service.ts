import { TemplateDoc, DtoTemplateDocCreate, DtoTemplateDocUpdate  } from "../../../../documentor-core/documentor-core"

export interface ITemplateDocService
{
    getAll(): Promise<TemplateDoc[]>
    get(id: string): Promise<TemplateDoc | undefined>
    create(templateCreate: DtoTemplateDocCreate): Promise<TemplateDoc | undefined>
    update(id: string, templateUpdate: DtoTemplateDocUpdate): Promise<TemplateDoc | undefined>
    delete(id: string, ): Promise<boolean>;
}