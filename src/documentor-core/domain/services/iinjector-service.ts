import { TDtoCommandoReq, TDtoInjectionCommando } from "../dtos/injector";

export interface IInjectorService
{
    getCommandoReq(dtoCommandoReq: TDtoCommandoReq): Promise<TDtoInjectionCommando | undefined>;
    getCommandoById(idCommando: string): Promise<TDtoInjectionCommando | undefined>;
}