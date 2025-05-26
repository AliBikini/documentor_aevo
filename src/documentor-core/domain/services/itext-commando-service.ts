import { TDtoCommandoReq, TDtoTextCommando } from "../dtos/text-commando";

export interface ITextCommandoService {
  getCommandoReq(
    dtoCommandoReq: TDtoCommandoReq
  ): Promise<TDtoTextCommando | undefined>;
}
