import { Injectable } from "@angular/core";
import { IRepositoryTemplate, Template } from "../../../../documentor-core/documentor-core";
import { RepositoryTemplateApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { from, Observable } from "rxjs";

@Injectable()
export class TemplateService
{
    private repo: IRepositoryTemplate;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryTemplateApi(tokenLocalStorage);
    }

    public get(id: string): Observable<Template>
    {
        return from(this.repo.get(id));
    }
}