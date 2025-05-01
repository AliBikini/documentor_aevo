export type TDtoInjectionCommando = 
{
    commandoId: string;
    commandoIdFull: string;
    commandoPath: string[];
    semanticPath: string[];
}

export type TDtoCommandoReq =
{
    idReq: string;
    field: 'code' | 'title' | 'description';
}