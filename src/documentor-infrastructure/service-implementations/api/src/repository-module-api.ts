import { Project, TProjectCreate, TProjectUpdate, IRepositoryDocplate, TDocplateCreate, TDocplateUpdate,TDocplate, IRepositoryModule, TModule, TModuleCreate, TModuleUpdate } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryModuleApi implements IRepositoryModule
{
    private httpService: ApiHttpService;
    private token: string | undefined | null;

    constructor(token?: string | null)
    {
        this.httpService = new ApiHttpService('http://localhost:3005');
        this.token = token;
    }

    async get(id: string): Promise<TModule> {
        const result: TModule = await this.httpService.get<TModule>('module/' + id, this.token);
        return result;
    }
    
    async getAll(): Promise<TModule[]> {
        const result: TModule[] = await this.httpService.getAll<TModule>('module/', this.token);
        return result;
    }

    create(moduleCreate: TModuleCreate): Promise<TModule> {
        throw new Error("Method not implemented.");
    }
    update(moduleUpdate: TModuleUpdate): Promise<TModule | undefined> {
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