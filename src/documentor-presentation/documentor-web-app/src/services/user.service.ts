import { Injectable } from "@angular/core";
import { IRepositoryUser, TUserCredentials, TUserLogin } from "../../../../documentor-core/documentor-core";
import { RepositoryUserApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { environment } from "../environments/environment";
import { from, map, Observable, tap } from "rxjs";
import { Router } from "@angular/router";

@Injectable()
export class UserService
{
    private repo: IRepositoryUser;

    constructor(private router: Router)
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryUserApi(environment.apiUrl, tokenLocalStorage);
    }

    public login(login: TUserLogin) : Observable<string | undefined>
    {
        return from(this.repo.login(login)).pipe(tap(result => {
            if (result)
            {
                localStorage.setItem('token', result);
                this.router.navigate(['']);
                location.reload();
                return true;
            }

            return false;
        }));
    }

    public logout()
    {
        if (localStorage.getItem('token'))
        {
            localStorage.removeItem('token');
            this.router.navigate(['']);
            location.reload();
        }
    }
}