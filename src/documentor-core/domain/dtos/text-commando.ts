export type TDtoTextCommando = 
{
    commandoPath: string[];
    commandoPathString: string;
    commandoPathStringFull: string;
}

export type TDtoCommandoReq =
{
    idReq: string;
    idDocplate?: string;
    field: 'code' | 'title' | 'description';
}