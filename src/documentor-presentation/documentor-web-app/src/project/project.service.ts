import { Injectable } from "@angular/core";
import { IRepositoryProject } from "../../../../documentor-core/documentor-core";
import { DependencyMappingService } from "../services/dependency.mapping.service";
import { RepositoryProjectApi } from "../../../../documentor-infrastructure/documentor-infrastructure";

@Injectable()
export class ProjectService
{
    private repo: IRepositoryProject;

    constructor()
    {
        this.repo = new RepositoryProjectApi();
    }

    public async test()
    {
        console.log(this.repo);
        console.log(await this.repo.get("0"));
    }
}