import { TTemplateDocRevision, TTemplateDocRevisionCreate, TTemplateDocRevisionUpdate  } from "../../../../documentor-core/documentor-core"

export interface ITemplateDocRevisionService
{
    getAll(): Promise<TTemplateDocRevision[]>
    get(id: string): Promise<TTemplateDocRevision | undefined>
    create(revisionCreate: TTemplateDocRevisionCreate): Promise<TTemplateDocRevision | undefined>
    update(id: string, revisionUpdate: TTemplateDocRevisionUpdate): Promise<TTemplateDocRevision | undefined>
    delete(id: string, ): Promise<boolean>;
}