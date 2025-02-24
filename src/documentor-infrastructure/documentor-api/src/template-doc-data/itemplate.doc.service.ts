import { TemplateDoc, TTemplateDocCreate, TTemplateDocUpdate, TTemplateDoc  } from "../../../../documentor-core/documentor-core"

export interface ITemplateDocService
{
    getAll(): Promise<TTemplateDoc[]>
    get(id: string): Promise<TTemplateDoc | undefined>
    create(templateCreate: TTemplateDocCreate): Promise<TTemplateDoc | undefined>
    update(id: string, templateUpdate: TTemplateDocUpdate): Promise<TTemplateDoc | undefined>
    delete(id: string, ): Promise<boolean>;
}