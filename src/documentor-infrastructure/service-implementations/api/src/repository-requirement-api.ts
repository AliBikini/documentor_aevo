import { IRepositoryRequirement } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";
import { TRequirement, TRequirementCreate, TRequirementUpdate } from "../../../../documentor-core/documentor-core";

export class RepositoryRequirementApi implements IRepositoryRequirement
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(endPoint: string, token?: string | null)
    {
        this.httpService = new ApiHttpService(endPoint);
        this.token = token;
    }
    
    async getAllFromProject(idProject: string): Promise<TRequirement[]> {
        const result: any[] = await this.httpService.getAll('req/project/' + idProject, this.token);
        const reqsResult: TRequirement[] = [];

        result.forEach(element => {
            const req : TRequirement = { ...element };
            reqsResult.push(req);
        });

        return reqsResult;
    }

    get(id: string): Promise<TRequirement> {
        throw new Error("Method not implemented.");
    }
    getAll(): Promise<TRequirement[]> {
        throw new Error("Method not implemented.");
    }

    create(requirementCreate: TRequirementCreate): Promise<TRequirement> {
        throw new Error("Method not implemented.");
    }

    update(requirementUpdate: TRequirementUpdate): Promise<TRequirement | undefined> {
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