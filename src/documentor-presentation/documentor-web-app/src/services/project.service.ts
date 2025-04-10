import { Injectable } from "@angular/core";
import { IRepositoryProject, TProject } from "../../../../documentor-core/documentor-core";
import { DependencyMappingService } from "./dependency.mapping.service";
import { RepositoryProjectApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { Observable, from } from "rxjs";

@Injectable()
export class ProjectService
{
    private repoProject: IRepositoryProject;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repoProject = new RepositoryProjectApi(tokenLocalStorage);
    }

    public getAll(): Observable<TProject[]>
    {
        return from(this.repoProject.getAll());
    }

    public get(id: string): Observable<TProject | undefined>
    {
        return from(this.repoProject.get(id));
    }
}