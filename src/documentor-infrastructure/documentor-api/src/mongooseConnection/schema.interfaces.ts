import { ObjectId } from "mongodb";
import { TModuleDataValue, TDocplateModule, TDocplateRevision } from "../../../../documentor-core/documentor-core";
import { RevisionType } from "../../../../documentor-core/domain/entities/enums";
import { TDocplateData, TDocplateMetaData } from "../../../../documentor-core/domain/entities/docplate";
import { TModuleData, TModuleTemplateData } from "../../../../documentor-core/domain/entities/module-data";
import { Schema } from "mongoose";

export interface ISchemaModule
{
    id: ObjectId;
    name: string;
    description: string;
    uid: string;
}

export interface ISchemaModuleData
{
    values: ISchemaModuleDataValue[];
}

export interface ISchemaModuleTemplateData
{
    bindId: string;
    isDeletable: boolean;
    isEditable: boolean;
    isMovable: boolean;
}

export interface ISchemaDocplateModule
{
    uid: number;
    uidParent: number | undefined;
    uidModule: string;
    position: number;
    moduleData: ISchemaModuleData | undefined;
    moduleTemplateData: ISchemaModuleTemplateData | undefined;
}

export interface ISchemaTemplate
{
    id: ObjectId;
    name: string;
    docplateModules: ISchemaDocplateModule[];
}

export interface ISchemaDocplate
{
    id: ObjectId;
    idProject: string;
    idTemplate: ObjectId | undefined;
    name: string;
    revisions: ISchemaDocplateRevision[];
    docplateData: ISchemaDocplateData;
}

export interface ISchemaDocplateRevision
{
    id: ObjectId;
    code: string;
    description: string;
    revisionType: RevisionType;
    docplateData: ISchemaDocplateData;
    date: Date;
    index: number;
    isSystemRevision: boolean;
    isIncluded: boolean;
}

export interface ISchemaDocplateData
{
    metaData: ISchemaDocplateMetaData;
    docplateModules: ISchemaDocplateModule[];
}

export interface ISchemaDocplateMetaData
{
    title: string;
}

export interface ISchemaModuleDataValue
{
    key: string;
    value: any;
}