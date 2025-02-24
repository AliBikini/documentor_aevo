import { Project, DtoProjectCreate, DtoProjectUpdate, IRepositoryTemplateDoc, DtoTemplateDocCreate, DtoTemplateDocUpdate, TemplateDoc, Template, TTemplateDoc } from "../../../../documentor-core/documentor-core";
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

    async get(id: string): Promise<TTemplateDoc> {
        const result: TTemplateDoc = await this.httpService.get<TTemplateDoc>('templateDoc/' + id, this.token);
        return result;
    }
    
    async getAll(): Promise<TTemplateDoc[]> {
        const result: TemplateDoc[] = await this.httpService.getAll<TemplateDoc>('templateDoc/', this.token);
        console.log(result);
        // const templateDocsResult: TemplateDoc[] = [];

        // result.forEach(element => {
        //     const templateDoc : TemplateDoc = new TemplateDoc(element._id, element._idProject, element._template, element._name, element._docModules);
        //     templateDocsResult.push(templateDoc);
        // });

        // return templateDocsResult;

        return result;
    }
    create(templateDocCreate: DtoTemplateDocCreate): Promise<TTemplateDoc> {
        throw new Error("Method not implemented.");
    }
    update(templateDocUpdate: DtoTemplateDocUpdate): Promise<TTemplateDoc | undefined> {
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