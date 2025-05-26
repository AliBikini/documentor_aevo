import {
  ITextCommandoService,
  TDtoCommandoReq,
  TDtoInjectionCommando,
} from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class TextCommandoServiceApi implements ITextCommandoService {
  private token: string | null;
  private httpService: ApiHttpService;

  constructor(endPoint: string, token: string | null) {
    this.token = token;
    this.httpService = new ApiHttpService(endPoint);
  }

  async getCommandoReq(
    dtoCommandoReq: TDtoCommandoReq
  ): Promise<TDtoInjectionCommando | undefined> {
    return await this.httpService.post(
      "textCommando/req",
      this.token,
      dtoCommandoReq
    );
  }
}
