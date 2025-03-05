export type TModule = {
    id: string;
    name: string;
    description: string;
    uid: string;
}

export type TModuleCreate = {
    name: string;
    description: string;
    uid: string;
}

export type TModuleUpdate = {
    idModule: string;
    name: string;
    description: string;
    uid: string;
}