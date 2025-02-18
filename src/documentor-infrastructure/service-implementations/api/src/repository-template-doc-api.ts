import { Project, DtoProjectCreate, DtoProjectUpdate, IRepositoryTemplateDoc, DtoTemplateDocCreate, DtoTemplateDocUpdate, TemplateDoc } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryTemplateDocApi implements IRepositoryTemplateDoc
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(token?: string | null)
    {
        this.httpService = new ApiHttpService('http://localhost:3005');
        this.token = token;
    }

    async get(id: string): Promise<TemplateDoc> {
        const result: any = await this.httpService.get('templateDoc/' + id, this.token);
        const templateDocResult: TemplateDoc = new TemplateDoc(result._id, result._project, result._template, result.name, result.docModules);
        return templateDocResult;
    }
    
    async getAll(): Promise<TemplateDoc[]> {
        const result: any[] = await this.httpService.getAll('templateDoc/', this.token);
        const templateDocsResult: TemplateDoc[] = [];

        result.forEach(element => {
            const templateDoc : TemplateDoc = new TemplateDoc(element._id, element._idProject, element._template, element._name, element._docModules);
            templateDocsResult.push(templateDoc);
        });

        return templateDocsResult;
    }
    create(templateDocCreate: DtoTemplateDocCreate): Promise<TemplateDoc> {
        throw new Error("Method not implemented.");
    }
    update(templateDocUpdate: DtoTemplateDocUpdate): Promise<TemplateDoc | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    public setToken(token: string)
    {
        this.token = token;
    }

} 