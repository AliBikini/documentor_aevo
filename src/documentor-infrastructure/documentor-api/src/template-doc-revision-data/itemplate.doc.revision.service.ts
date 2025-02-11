import { TemplateDocRevision, DtoTemplateDocRevisionCreate, DtoTemplateDocRevisionUpdate  } from "../../../../documentor-core/documentor-core"

export interface ITemplateDocRevisionService
{
    getAll(): Promise<TemplateDocRevision[]>
    get(id: string): Promise<TemplateDocRevision | undefined>
    create(revisionCreate: DtoTemplateDocRevisionCreate): Promise<TemplateDocRevision | undefined>
    update(id: string, revisionUpdate: DtoTemplateDocRevisionUpdate): Promise<TemplateDocRevision | undefined>
    delete(id: string, ): Promise<boolean>;
}