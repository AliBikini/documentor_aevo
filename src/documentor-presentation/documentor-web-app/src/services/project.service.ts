import { Injectable } from "@angular/core";
import { IRepositoryProject, TProject } from "../../../../documentor-core/documentor-core";
import { DependencyMappingService } from "./dependency.mapping.service";
import { RepositoryProjectApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { Observable, from } from "rxjs";
import { environment } from "../environments/environment";

@Injectable()
export class ProjectService
{
    private repoProject: IRepositoryProject;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        console.log('url:');
        console.log(environment.apiUrl);
        console.log('token:');
        console.log(tokenLocalStorage);
        this.repoProject = new RepositoryProjectApi(environment.apiUrl, tokenLocalStorage);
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