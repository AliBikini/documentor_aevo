import { TProjectCreate, TProjectUpdate, IRepositoryDocplate, TDocplateCreate, TDocplateUpdate,TDocplate } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryDocplateApi implements IRepositoryDocplate
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(endPoint: string, token?: string | null)
    {
        this.httpService = new ApiHttpService(endPoint);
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
    create(docplateCreate: TDocplateCreate): Promise<TDocplate> {
        throw new Error("Method not implemented.");
    }

    async update(docplateUpdate: TDocplateUpdate): Promise<TDocplate | undefined> {
        const result: TDocplate | undefined = await this.httpService.update<TDocplate>('docplate/' + docplateUpdate.idDocplate, this.token, docplateUpdate);
        return result;
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    public setToken(token: string)
    {
        this.token = token;
    }

} 