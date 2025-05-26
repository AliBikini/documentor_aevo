import { Injectable } from '@angular/core';
import { ITextCommandoService } from '../../../../documentor-core/documentor-core';
import { TextCommandoServiceApi } from '../../../../documentor-infrastructure/documentor-infrastructure';
import { environment } from '../environments/environment';
import { from, Observable } from 'rxjs';
import {
  TDtoCommandoReq,
  TDtoTextCommando,
} from '../../../../documentor-core/domain/dtos/text-commando';

@Injectable({ providedIn: 'root' })
export class TextCommandoService {
  private textCommandoService: ITextCommandoService;

  constructor() {
    const tokenLocalStorage = localStorage.getItem('token');
    this.textCommandoService = new TextCommandoServiceApi(
      environment.apiUrl,
      tokenLocalStorage
    );
  }

  public getCommandoReq(
    dtoCommandoReq: TDtoCommandoReq
  ): Observable<TDtoTextCommando | undefined> {
    return from(this.textCommandoService.getCommandoReq(dtoCommandoReq));
  }
}
