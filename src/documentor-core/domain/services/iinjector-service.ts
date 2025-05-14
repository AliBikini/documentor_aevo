import { TDtoCommandoReq, TDtoTextCommando } from "../dtos/injector";

export interface IInjectorService
{
    getCommandoReq(dtoCommandoReq: TDtoCommandoReq): Promise<TDtoTextCommando | undefined>;
    getCommandoById(idCommando: string): Promise<TDtoTextCommando | undefined>;
}