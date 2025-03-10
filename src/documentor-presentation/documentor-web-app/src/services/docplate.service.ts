import { Injectable } from "@angular/core";
import { RepositoryDocplateApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { IRepositoryDocplate, TDocplate, TDocplateUpdate } from "../../../../documentor-core/documentor-core";
import { from, Observable } from "rxjs";

@Injectable()
export class DocplateService
{
    private repo: IRepositoryDocplate;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryDocplateApi(tokenLocalStorage);
    }

    public getAll(): Observable<TDocplate[]>
    {
        return from(this.repo.getAll());
    }

    public get(idTemplateDoc: string): Observable<TDocplate>
    {
        return from(this.repo.get(idTemplateDoc));
    }

    public update(docplate: TDocplateUpdate): Observable<TDocplate | undefined>
    {
        return from(this.repo.update(docplate));
    }
}