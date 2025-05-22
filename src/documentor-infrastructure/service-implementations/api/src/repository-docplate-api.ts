import { TProjectCreate, TProjectUpdate, IRepositoryDocplate, TDocplateCreate, TDocplateUpdate,TDocplate, TDocplateCreateBasedOnTemplate, TDocplateRevisionCreate, TDocplateRevisionUpdate, TDocplateRevisionDelete, TDocplateRevision, TRequirement } from "../../../../documentor-core/documentor-core";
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

    async create(docplateCreate: TDocplateCreate): Promise<TDocplate> {
        return await this.httpService.post('docplate', this.token, docplateCreate);
    }

    async createBasedOnTemplate(docplateCreate: TDocplateCreateBasedOnTemplate): Promise<TDocplate> {
        return await this.httpService.post('docplate/template', this.token, docplateCreate)
    }

    async update(docplateUpdate: TDocplateUpdate): Promise<TDocplate | undefined> {
        const result: TDocplate | undefined = await this.httpService.update<TDocplate>('docplate/' + docplateUpdate.idDocplate, this.token, docplateUpdate);
        return result;
    }

    async delete(id: string): Promise<boolean> {
        return await this.httpService.delete('docplate/' + id, this.token);
    }

    public setToken(token: string)
    {
        this.token = token;
    }

    async createRevision(revisionCreate: TDocplateRevisionCreate): Promise<TDocplateRevision> 
    {
        return await this.httpService.post('docplate/' + revisionCreate.idDocplate + '/revision', this.token, revisionCreate);
    }

    async updateRevision(revisionUpdate: TDocplateRevisionUpdate): Promise<TDocplateRevision> 
    {
        return await this.httpService.put('docplate/' + revisionUpdate.idDocplate + '/revision/' + revisionUpdate.idRevision, this.token, revisionUpdate);
    }

    async deleteRevision(revisionDelete: TDocplateRevisionDelete): Promise<boolean> 
    {
        return await this.httpService.delete('docplate/' + revisionDelete.idDocplate + '/revision/' + revisionDelete.idRevision, this.token);
    }

    async getAllContainingRequirement(req: TRequirement): Promise<TDocplate[]> 
    {
        return await this.httpService.getAll<TDocplate>('docplate/req/' + req.id, this.token);
    }

    async getRequirementsInDocplate(docplate: TDocplate): Promise<TRequirement[]> 
    {
        return await this.httpService.getAll<TRequirement>('docplate/' + docplate.id + '/reqs', this.token);
    }
} 