import mongoose from "mongoose";
import { ISchemaDocplate, ISchemaDocplateData, ISchemaDocplateMetaData, ISchemaDocplateModule, ISchemaDocplateRevision, ISchemaModule, ISchemaModuleData, ISchemaModuleDataValue, ISchemaModuleTemplateData, ISchemaTemplate } from "./schema.interfaces";
import { TDocplateModule, TModule, TModuleDataValue, TTemplate } from "../../../../documentor-core/documentor-core";
import { TDocplate, TDocplateData, TDocplateMetaData, TDocplateRevision } from "../../../../documentor-core/domain/entities/docplate";
import { TModuleData, TModuleTemplateData } from "../../../../documentor-core/domain/entities/module-data";

export class MongoSchemaToCoreDeserializer
{
    public getModule(schema: ISchemaModule): TModule
    {
        return { id: schema.id.toString(), description: schema.description, name: schema.name, uid: schema.uid };
    }

    public getModuleData(schema: ISchemaModuleData): TModuleData
    {
        if (schema == null)
        {
            return null;
        }

        const moduleDataValues: TModuleDataValue[] = [];

        if (schema.values != null)
        {
            schema.values.forEach(element => {
                moduleDataValues.push(this.getModuleDataValue(element));
            });
        }

        return { values: moduleDataValues };
    }

    public getModuleTemplateData(schema: ISchemaModuleTemplateData): TModuleTemplateData
    {
        return { bindId: schema.bindId, isEditable: schema.isEditable, isEssential: schema.isEssential };
    }

    public getModuleDataValue(document: ISchemaModuleDataValue): TModuleDataValue
    {
        return { key: document.key, value: document.value };
    }

    public getDocplateMetaData(schema: ISchemaDocplateMetaData): TDocplateMetaData
    {
        return { title: schema.title };
    }

    public getDocplateModule(schema: ISchemaDocplateModule): TDocplateModule
    {
        const docplateModuleChildren: TDocplateModule[] = [];

        for (const docplateModule of schema.children)
        {
            docplateModuleChildren.push(this.getDocplateModule(docplateModule));
        }

        let moduleTemplateData: TModuleTemplateData | undefined = undefined;

        if (schema.moduleTemplateData)
        {
            moduleTemplateData = this.getModuleTemplateData(schema.moduleTemplateData) 
        }

        return { idModule: schema.idModule.toString(), children: docplateModuleChildren, indexPosition: schema.indexPosition, moduleData: this.getModuleData(schema.moduleData), moduleTemplateData: moduleTemplateData };
    }

    public getDocplateData(schema: ISchemaDocplateData) : TDocplateData
    {
        const docplateModules: TDocplateModule[] = [];

        schema.docplateModules.forEach(element => {
            docplateModules.push(this.getDocplateModule(element));
        });

        return { docplateModules: docplateModules, metaData: this.getDocplateMetaData(schema.metaData) };
    }

    public getDocplateRevision(schema: ISchemaDocplateRevision): TDocplateRevision
    {
        return { code: schema.code, description: schema.description, id: schema.id.toString(), revisionType: schema.revisionType, docplateData: this.getDocplateData(schema.docplateData) };
    }

    public getDocplate(schema: ISchemaDocplate): TDocplate
    {
        const revisions: TDocplateRevision[] = [];

        schema.revisions.forEach(element => {
            revisions.push(this.getDocplateRevision(element));
        });

        return { id: schema.id.toString(), idProject: schema.idProject, idTemplate: schema.idTemplate.toString(), name: schema.name, revisions: revisions, docplateData: this.getDocplateData(schema.docplateData) };
    }

    public getTemplate(schema: ISchemaTemplate): TTemplate
    {
        const docplateModules: TDocplateModule[] = [];

        schema.docplateModules.forEach(element => {
            docplateModules.push(this.getDocplateModule(element));
        });

        return { id: schema.id.toString(), name: schema.name, docplateModules: docplateModules }
    }
}