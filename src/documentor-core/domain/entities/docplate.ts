import { RevisionType } from "./enums";
import { TProject } from "./project";
import { TTemplate } from "./template"
import { TDocplateModule } from "./docplate-module"

export type TDocplate = {
    id: string;
    idProject: string;
    idTemplate: string | undefined;
    name: string;
    revisions: TDocplateRevision[];
    docplateData: TDocplateData;
}

export type TDocplateCreate = {
    idProject: string;
    idTemplate: string | undefined;
    name: string;
    docplateData: TDocplateData;
}

export type TDocplateCreateBasedOnTemplate = {
    idProject: string;
    idTemplate: string;
    name: string;
    metaData: TDocplateMetaData;
}

export type TDocplateUpdate = {
    idDocplate: string;
    name: string;
    docplateModules: TDocplateModule[];
}

export type TDocplateData = {
    metaData: TDocplateMetaData;
    docplateModules: TDocplateModule[];
}

export type TDocplateGenerate = {
    docplate: TDocplate;
    revision?: TDocplateRevision;
}

export type TDocplateMetaData = {
    title: string;
}

export type TDocplateCommando = {
    commandoPath: string[];
    commandoId: string;
}

export type TDocplateRevision = {
    id: string;
    index: number;
    date: Date;
    revisionType: RevisionType;
    isSystemRevision: boolean;
    code: string;
    description: string;
    isIncluded: boolean;
    docplateData: TDocplateData;
}

export interface TDocplateSubRevision extends TDocplateRevision
{
    revisionParent: TDocplateRevision;
}

export type TDocplateRevisionCreate = {
    idDocplate: string;
    code: string;
    description: string;
    revisionType: RevisionType;
    isIncluded: boolean;
}

export type TDocplateRevisionUpdate = {
    idDocplate: string;
    idRevision: string;
    code: string;
    description: string;
    revisionType: RevisionType;
    isIncluded: boolean;
}

export type TDocplateRevisionDelete = {
    idDocplate: string;
    idRevision: string;
}