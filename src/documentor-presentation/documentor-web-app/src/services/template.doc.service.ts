import { Injectable } from "@angular/core";
import { RepositoryTemplateDocApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { IRepositoryTemplateDoc, TemplateDoc } from "../../../../documentor-core/documentor-core";
import { from, Observable } from "rxjs";

@Injectable()
export class TemplateDocService
{
    private repo: IRepositoryTemplateDoc;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryTemplateDocApi(tokenLocalStorage);
    }

    public getAll(): Observable<TemplateDoc[]>
    {
        return from(this.repo.getAll());
    }

    public get(idTemplateDoc: string): Observable<TemplateDoc>
    {
        return from(this.repo.get(idTemplateDoc));
    }
}