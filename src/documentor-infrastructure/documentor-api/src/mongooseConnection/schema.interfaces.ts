import { Module, Project, Template, TemplateDoc, TemplateDocModule, TemplateModule } from "../../../../documentor-core/documentor-core";

export interface ISchemaTemplateDocRevision
{
    id: string;
    code: string;
    templateDoc: TemplateDoc;
    description: string;
    revisionType: number;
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
    module: Module;
    isEssential: boolean;
    isEditable: boolean;
}

export interface ISchemaTemplate
{
    id: string;
    name: string;
    templateModules: TemplateModule[];
}

export interface ISchemaTemplateDoc
{
    id: string;
    idProject: string;
    template: Template;
    name: string;
    docModules: TemplateDocModule[];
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
    module: Module;
    values: ISchemaDocModuleValue[];
}