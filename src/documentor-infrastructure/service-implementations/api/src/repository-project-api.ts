import { TProject, TProjectCreate, TProjectUpdate } from "../../../../documentor-core/documentor-core";
import { IRepositoryProject } from "../../../../documentor-core/domain/services/irepository-project";
import { ApiHttpService } from "./api.http.service";
import { RepositoryRequirementApi } from "./repository-requirement-api";

export class RepositoryProjectApi implements IRepositoryProject
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(endPoint: string, token?: string | null)
    {
        this.httpService = new ApiHttpService(endPoint);
        this.token = token;
    }

    public setToken(token: string)
    {
        this.token = token;
    }

    async get(id: string): Promise<TProject> {
        const result: any = await this.httpService.get('project/' + id, this.token);
        const projectResult: TProject = { ...result };
        return projectResult;
    }

    async getAll(): Promise<TProject[]> {
        const result: any[] = await this.httpService.getAll('project', this.token);

        const projectsResult: TProject[] = [];

        result.forEach(element => {
            const project : TProject = { ...element };
            projectsResult.push(project);
        });

        return projectsResult;
    }

    create(projectCreate: TProjectCreate): Promise<TProject> {
        throw new Error("Method not implemented.");
    }

    update(projectUpdate: TProjectUpdate): Promise<TProject | undefined> {
        throw new Error("Method not implemented.");
    }

    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
} 