import { Injectable } from "@angular/core";
import { IInjectorService } from "../../../../documentor-core/documentor-core";
import { InjectorServiceApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { environment } from "../environments/environment";
import { from, Observable } from "rxjs";
import { TDtoCommandoReq, TDtoInjectionCommando } from "../../../../documentor-core/domain/dtos/injector";

@Injectable({ providedIn: 'root' })
export class InjectorService
{
    private injectorService: IInjectorService;

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.injectorService = new InjectorServiceApi(environment.apiUrl, tokenLocalStorage);
    }

    public getCommandoReq(dtoCommandoReq: TDtoCommandoReq) : Observable<TDtoInjectionCommando | undefined>
    {
        return from(this.injectorService.getCommandoReq(dtoCommandoReq));
    }

    public getCommandoByIdCommando(idCommando: string) : Observable<TDtoInjectionCommando | undefined>
    {
        return from(this.injectorService.getCommandoById(idCommando));
    }
}