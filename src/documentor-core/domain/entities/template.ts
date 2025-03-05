import { TDocplateModule } from "./docplate-module";

export type TTemplate = 
{
    id: string;
    name: string;
    docplateModules: TDocplateModule[];
}

export type TTemplateCreate = {
    name: string;
    docplateModules: TDocplateModule[];
}

export type TTemplateUpdate = {
    name: string;
    docplateModules: TDocplateModule[];
}