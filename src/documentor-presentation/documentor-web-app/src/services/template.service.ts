import { Injectable } from "@angular/core";
import { IRepositoryTemplate, TTemplate } from "../../../../documentor-core/documentor-core";
import { RepositoryTemplateApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { from, Observable } from "rxjs";
import { environment } from "../environments/environment";

@Injectable({ providedIn: 'root' })
export class TemplateService
{
    private repo: IRepositoryTemplate;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryTemplateApi(environment.apiUrl, tokenLocalStorage);
    }

    public get(id: string): Observable<TTemplate>
    {
        return from(this.repo.get(id));
    }

    public getAll(): Observable<TTemplate[]>
    {
        return from(this.repo.getAll());
    }
}