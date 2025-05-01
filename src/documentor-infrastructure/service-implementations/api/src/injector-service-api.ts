import { IInjectorService, TDtoCommandoReq , TDtoInjectionCommando } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class InjectorServiceApi implements IInjectorService
{
    private token: string | null;
    private httpService: ApiHttpService;
    
    constructor(endPoint: string, token: string | null)
    {
        this.token = token;
        this.httpService = new ApiHttpService(endPoint);
    }

    async getCommandoReq(dtoCommandoReq: TDtoCommandoReq): Promise<TDtoInjectionCommando | undefined> {
        return await this.httpService.post('injector/commando/req', this.token, dtoCommandoReq);
    }
    async getCommandoById(idCommando: string): Promise<TDtoInjectionCommando | undefined> {
        return await this.httpService.get('injector/commando/' + idCommando, this.token);
    }
}