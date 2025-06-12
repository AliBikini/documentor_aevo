export type TCommandoText = {
  commandoText: string;
  commandoTextFull: string;
  commandoPath: string[];
  indexStart: number;
  indexEnd: number;
};

export type TCommandoMapping = {
  commando: TCommando;
  functions: TCommandoMappingFunction[];
};

export type TCommandoMappingFunction = {
  function: Function;
  args: any[];
};

export type TCommando = {
  commandoId: string;
  commandoType: string;
  commandoPath: string[];
};
