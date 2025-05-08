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

export type TDocplateMetaData = {
    title: string;
}

export type TDocplateRevision = {
    id: string;
    code: string;
    description: string;
    revisionType: RevisionType;
    docplateData: TDocplateData;
}

export type TDocplateRevisionCreate = {
    idDocplate: string;
    code: string;
    description: string;
    revisionType: RevisionType;
}

export type TDocplateRevisionUpdate = {
    code: string;
    description: string;
    revisionType: RevisionType;
}