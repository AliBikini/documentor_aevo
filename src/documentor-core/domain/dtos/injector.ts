export type TDtoTextCommando = 
{
    commandoId: string;
    commandoIdFull: string;
    commandoPath: string[];
}

export type TDtoCommandoReq =
{
    idReq: string;
    idDocplate?: string;
    field: 'code' | 'title' | 'description';
}