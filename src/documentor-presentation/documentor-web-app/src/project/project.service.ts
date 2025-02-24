import { Injectable } from "@angular/core";
import { IRepositoryProject, TProject } from "../../../../documentor-core/documentor-core";
import { DependencyMappingService } from "../services/dependency.mapping.service";
import { RepositoryProjectApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { Observable, from } from "rxjs";

@Injectable()
export class ProjectService
{
    private repo: IRepositoryProject;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryProjectApi(tokenLocalStorage);
    }

    public getAll(): Observable<TProject[]>
    {
        return from(this.repo.getAll());
    }

    public get(id: string): Observable<TProject | undefined>
    {
        return from(this.repo.get(id));
    }
}