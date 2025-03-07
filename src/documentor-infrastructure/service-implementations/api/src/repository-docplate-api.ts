import { Project, TProjectCreate, TProjectUpdate, IRepositoryDocplate, TDocplateCreate, TDocplateUpdate,TDocplate } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryDocplateApi implements IRepositoryDocplate
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(token?: string | null)
    {
        this.httpService = new ApiHttpService('http://localhost:3005');
        this.token = token;
    }

    async get(id: string): Promise<TDocplate> {
        const result: TDocplate = await this.httpService.get<TDocplate>('docplate/' + id, this.token);
        return result;
    }
    
    async getAll(): Promise<TDocplate[]> {
        const result: TDocplate[] = await this.httpService.getAll<TDocplate>('docplate/', this.token);
        console.log(result);
        // const templateDocsResult: TemplateDoc[] = [];

        // result.forEach(element => {
        //     const templateDoc : TemplateDoc = new TemplateDoc(element._id, element._idProject, element._template, element._name, element._docModules);
        //     templateDocsResult.push(templateDoc);
        // });

        // return templateDocsResult;

        return result;
    }
    create(templateDocCreate: TDocplateCreate): Promise<TDocplate> {
        throw new Error("Method not implemented.");
    }
    update(templateDocUpdate: TDocplateUpdate): Promise<TDocplate | undefined> {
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