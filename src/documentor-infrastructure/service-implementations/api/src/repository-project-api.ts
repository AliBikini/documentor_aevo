import { Project, DtoProjectCreate, DtoProjectUpdate } from "../../../../documentor-core/domain/entities/project";
import { IRepositoryProject } from "../../../../documentor-core/domain/services/irepository-project";
import { ApiHttpService } from "./api.http.service";

export class RepositoryProjectApi implements IRepositoryProject
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(token?: string | null)
    {
        this.httpService = new ApiHttpService("project");
        this.token = token;
    }

    public setToken(token: string)
    {
        this.token = token;
    }

    async get(id: string): Promise<Project> {
        throw new Error("Method not implemented.");
    }

    async getAll(): Promise<Project[]> {
        return await this.httpService.getAll(this.token);
    }

    create(projectCreate: DtoProjectCreate): Promise<Project> {
        throw new Error("Method not implemented.");
    }

    update(projectUpdate: DtoProjectUpdate): Promise<Project | undefined> {
        throw new Error("Method not implemented.");
    }

    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
} 