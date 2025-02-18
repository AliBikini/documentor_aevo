import { Project, DtoProjectCreate, DtoProjectUpdate } from "../../../../documentor-core/documentor-core";
import { IRepositoryProject } from "../../../../documentor-core/domain/services/irepository-project";
import { ApiHttpService } from "./api.http.service";

export class RepositoryProjectApi implements IRepositoryProject
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(token?: string | null)
    {
        this.httpService = new ApiHttpService('http://localhost:3005');
        this.token = token;
    }

    public setToken(token: string)
    {
        this.token = token;
    }

    async get(id: string): Promise<Project> {
        const result: any = await this.httpService.get('project/' + id, this.token);
        const projectResult: Project = new Project(result._id, result._name, result._employer, result._requirements);
        return projectResult;
    }

    async getAll(): Promise<Project[]> {
        const result: any[] = await this.httpService.getAll('project', this.token);

        const projectsResult: Project[] = [];

        result.forEach(element => {
            const project : Project = new Project(element._id, element._name, element._employer, element._requirements);
            projectsResult.push(project);
        });

        return projectsResult;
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