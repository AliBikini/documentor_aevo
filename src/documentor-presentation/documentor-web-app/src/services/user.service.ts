import { Injectable } from '@angular/core';
import {
  IRepositoryUser,
  TUser,
  TUserCredentials,
  TUserLogin,
} from '../../../../documentor-core/documentor-core';
import { RepositoryUserApi } from '../../../../documentor-infrastructure/documentor-infrastructure';
import { environment } from '../environments/environment';
import { EMPTY, from, map, Observable, Subject, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable()
export class UserService {
  private repoUser: IRepositoryUser;
  private userLoggedInSubject: Subject<TUser | undefined> = new Subject<
    TUser | undefined
  >();
  public userLoggedIn$: Observable<TUser | undefined> = from(
    this.userLoggedInSubject
  );
  private userLoggedIn: TUser | undefined;

  constructor(private router: Router) {
    const tokenLocalStorage = localStorage.getItem('token');
    this.repoUser = new RepositoryUserApi(
      environment.apiUrl,
      tokenLocalStorage
    );
    this.setUserLoggedIn(tokenLocalStorage);
  }

  public login(login: TUserLogin): Observable<string | undefined> {
    return from(this.repoUser.login(login)).pipe(
      tap((result) => {
        if (result) {
          localStorage.setItem('token', result);
          this.router.navigate(['/project']);
          //location.reload();
          this.setUserLoggedIn(result);
          return true;
        }

        return false;
      })
    );
  }

  public logout() {
    if (localStorage.getItem('token')) {
      localStorage.removeItem('token');
      this.setUserLoggedIn(undefined);
      this.router.navigate(['']);
      //location.reload();
    }
  }

  private async setUserLoggedIn(token: string | undefined | null) {
    if (token == undefined) {
      this.userLoggedIn = undefined;
    } else {
      this.userLoggedIn = await this.repoUser.getByToken(token);
    }

    this.userLoggedInSubject.next(this.userLoggedIn);
  }

  public getUserLoggedIn(): TUser | undefined {
    return this.userLoggedIn;
  }
}
