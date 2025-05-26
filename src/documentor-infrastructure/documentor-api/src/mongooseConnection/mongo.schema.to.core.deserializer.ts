import mongoose from 'mongoose';
import {
  ISchemaDocplate,
  ISchemaDocplateData,
  ISchemaDocplateMetaData,
  ISchemaDocplateModule,
  ISchemaDocplateRevision,
  ISchemaModule,
  ISchemaModuleData,
  ISchemaModuleDataValue,
  ISchemaModuleTemplateData,
  ISchemaTemplate,
} from './schema.interfaces';
import {
  TDocplateModule,
  TModuleDataValue,
  TTemplate,
} from '../../../../documentor-core/documentor-core';
import {
  TDocplate,
  TDocplateData,
  TDocplateMetaData,
  TDocplateRevision,
} from '../../../../documentor-core/domain/entities/docplate';
import {
  TModuleData,
  TModuleTemplateData,
} from '../../../../documentor-core/domain/entities/module-data';
import { MongooseConnection } from './mongooseConnection';
import { Logger } from '@nestjs/common';

export class MongoSchemaToCoreDeserializer {
  constructor(private conn: MongooseConnection) {}

  public getModuleData(schema: ISchemaModuleData): TModuleData {
    if (schema == null) {
      return null;
    }

    const moduleDataValues: TModuleDataValue[] = [];

    if (schema.values != null) {
      schema.values.forEach((element) => {
        moduleDataValues.push(this.getModuleDataValue(element));
      });
    }

    return { values: moduleDataValues };
  }

  public getModuleTemplateData(
    schema: ISchemaModuleTemplateData,
  ): TModuleTemplateData {
    return {
      bindId: schema.bindId,
      isEditable: schema.isEditable,
      isDeletable: schema.isDeletable,
      isMovable: schema.isMovable,
    };
  }

  public getModuleDataValue(
    document: ISchemaModuleDataValue,
  ): TModuleDataValue {
    return { key: document.key, value: document.value };
  }

  public getDocplateMetaData(
    schema: ISchemaDocplateMetaData,
  ): TDocplateMetaData {
    return { title: schema.title };
  }

  public getDocplateModule(schema: ISchemaDocplateModule): TDocplateModule {
    let moduleTemplateData: TModuleTemplateData | undefined = undefined;

    if (schema.moduleTemplateData) {
      moduleTemplateData = this.getModuleTemplateData(
        schema.moduleTemplateData,
      );
    }

    return {
      uid: schema.uid,
      uidParent: schema.uidParent,
      uidModule: schema.uidModule,
      position: schema.position,
      moduleData: this.getModuleData(schema.moduleData),
      moduleTemplateData: moduleTemplateData,
    };
  }

  public getDocplateData(schema: ISchemaDocplateData): TDocplateData {
    const docplateModules: TDocplateModule[] = [];

    schema.docplateModules.forEach((element) => {
      docplateModules.push(this.getDocplateModule(element));
    });

    return {
      docplateModules: docplateModules,
      metaData: this.getDocplateMetaData(schema.metaData),
    };
  }

  public getDocplateRevision(
    schema: ISchemaDocplateRevision,
  ): TDocplateRevision {
    return {
      code: schema.code,
      description: schema.description,
      id: schema.id.toString(),
      revisionType: schema.revisionType,
      docplateData: this.getDocplateData(schema.docplateData),
      date: schema.date,
      index: schema.index,
      isSystemRevision: schema.isSystemRevision,
      isIncluded: schema.isIncluded,
    };
  }

  public getDocplate(schema: ISchemaDocplate): TDocplate {
    const revisions: TDocplateRevision[] = [];

    schema.revisions.forEach((element) => {
      revisions.push(this.getDocplateRevision(element));
    });

    let idTemplate: string | undefined = undefined;

    if (schema.idTemplate != undefined) {
      idTemplate = schema.idTemplate.toString();
    }

    return {
      id: schema.id.toString(),
      idProject: schema.idProject,
      idTemplate: idTemplate,
      name: schema.name,
      revisions: revisions,
      docplateData: this.getDocplateData(schema.docplateData),
    };
  }

  public getTemplate(schema: ISchemaTemplate): TTemplate {
    const docplateModules: TDocplateModule[] = [];

    schema.docplateModules.forEach((element) => {
      docplateModules.push(this.getDocplateModule(element));
    });

    return {
      id: schema.id.toString(),
      name: schema.name,
      docplateModules: docplateModules,
    };
  }
}
