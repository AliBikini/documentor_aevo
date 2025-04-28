import { Injectable } from "@angular/core";
import { RepositoryModuleApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { IRepositoryModule, TModule } from "../../../../documentor-core/documentor-core";
import { from, Observable } from "rxjs";
import { environment } from "../environments/environment";

@Injectable({providedIn: 'root'})
export class ModuleService
{
    private repo: IRepositoryModule;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryModuleApi(environment.apiUrl, tokenLocalStorage);
    }

    public getAll(): Observable<TModule[]>
    {
        return from(this.repo.getAll());
    }

    public get(idModule: string): Observable<TModule | undefined>
    {
        return from(this.repo.get(idModule));
    }
}