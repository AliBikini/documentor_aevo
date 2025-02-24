import { TemplateDoc, DtoTemplateDocCreate, DtoTemplateDocUpdate, TTemplateDoc  } from "../../../../documentor-core/documentor-core"

export interface ITemplateDocService
{
    getAll(): Promise<TTemplateDoc[]>
    get(id: string): Promise<TTemplateDoc | undefined>
    create(templateCreate: DtoTemplateDocCreate): Promise<TTemplateDoc | undefined>
    update(id: string, templateUpdate: DtoTemplateDocUpdate): Promise<TTemplateDoc | undefined>
    delete(id: string, ): Promise<boolean>;
}