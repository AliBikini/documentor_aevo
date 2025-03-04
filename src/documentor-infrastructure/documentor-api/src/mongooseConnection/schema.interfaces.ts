import { ObjectId } from "mongodb";
import { Module, Project, TDocModuleValue, Template, TemplateDoc, TemplateDocModule, TemplateModule, TModule, TTemplate, TTemplateDoc, TTemplateDocModule, TTemplateModule } from "../../../../documentor-core/documentor-core";
import { RevisionType } from "../../../../documentor-core/domain/entities/enums";

export interface ISchemaTemplateDocRevision
{
    id: string;
    idTemplateDoc: ObjectId;
    code: string;
    description: string;
    revisionType: RevisionType;
}

export interface ISchemaModule
{
    id: string;
    name: string;
    description: string;
    uid: string;
}

export interface ISchemaTemplateModule
{
    id: string;
    idModule: ObjectId;
    isEssential: boolean;
    isEditable: boolean;
    children: TTemplateModule[];
}

export interface ISchemaTemplate
{
    id: string;
    name: string;
    templateModules: TTemplateModule[];
}

export interface ISchemaTemplateDoc
{
    id: string;
    idProject: string;
    idTemplate: ObjectId;
    name: string;
    docModules: TTemplateDocModule[];
}

export interface ISchemaDocModuleValue
{
    id: string;
    key: string;
    value: any;
}

export interface ISchemaTemplateDocModule
{
    id: string;
    idModule: ObjectId;
    values: TDocModuleValue[];
    children: TTemplateDocModule[];
}