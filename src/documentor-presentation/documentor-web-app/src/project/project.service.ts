import { Injectable } from "@angular/core";
import { IRepositoryProject, Project } from "../../../../documentor-core/documentor-core";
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

    public getAll(): Observable<Project[]>
    {
        return from(this.repo.getAll());
    }

    public get(id: string): Observable<Project | undefined>
    {
        return from(this.repo.get(id));
    }
}