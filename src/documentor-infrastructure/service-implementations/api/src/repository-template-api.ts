import { DtoTemplateCreate, DtoTemplateUpdate, IRepositoryTemplate, Template } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryTemplateApi implements IRepositoryTemplate
{
    private httpService: ApiHttpService;
    private token: string | null;
    private endpoint: string;

    constructor(token: string | null)
    {
        this.httpService = new ApiHttpService('http://localhost:3005');
        this.token = token;
        this.endpoint = "template/";
    }

    async get(id: string): Promise<Template> {
        const result: any = await this.httpService.get(this.endpoint + id, this.token);
        const templateDocResult: Template = new Template(result._id, result._name, result._templateModules);
        return templateDocResult;
    }
    getAll(): Promise<Template[]> {
        throw new Error("Method not implemented.");
    }
    create(templateCreate: DtoTemplateCreate): Promise<Template> {
        throw new Error("Method not implemented.");
    }
    update(templateUpdate: DtoTemplateUpdate): Promise<Template | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

}