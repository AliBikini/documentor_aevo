import { TTemplateCreate, TTemplateUpdate, IRepositoryTemplate, TTemplate } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryTemplateApi implements IRepositoryTemplate
{
    private httpService: ApiHttpService;
    private token: string | null;
    private endpoint: string;

    constructor(endPoint: string, token: string | null)
    {
        this.httpService = new ApiHttpService(endPoint);
        this.token = token;
        this.endpoint = "template/";
    }

    async get(id: string): Promise<TTemplate> {
        const result: any = await this.httpService.get(this.endpoint + id, this.token);
        const templateResult: TTemplate = { ...result };
        return templateResult;
    }
    async getAll(): Promise<TTemplate[]> {
        return await this.httpService.getAll<TTemplate>('template', this.token);
    }
    create(templateCreate: TTemplateCreate): Promise<TTemplate> {
        throw new Error("Method not implemented.");
    }
    update(templateUpdate: TTemplateUpdate): Promise<TTemplate | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

}